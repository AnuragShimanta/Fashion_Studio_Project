// Backend Server for Anurag's Design Studio
// Handles Gemini API calls securely + Supabase session logging

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || 'gemini-pro' });

// ---------- Supabase Setup ----------
let supabase = null;

function initSupabase() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;

    if (!url || url.includes('your-project-id') || !key || key.includes('your-service-role')) {
        console.warn('[Supabase] Not configured — sessions will not be saved. See SUPABASE_SETUP.md');
        return null;
    }

    try {
        const { createClient } = require('@supabase/supabase-js');
        const client = createClient(url, key, {
            auth: { persistSession: false }
        });
        console.log('[Supabase] Connected successfully');
        return client;
    } catch (err) {
        console.error('[Supabase] Failed to initialize:', err.message);
        return null;
    }
}

supabase = initSupabase();

// ---------- Helper: Log Error to Supabase ----------
async function logError(errorType, errorMessage, endpoint, requestBody, ip) {
    if (!supabase) return;
    try {
        await supabase.from('error_logs').insert({
            error_type: errorType,
            error_message: errorMessage,
            endpoint: endpoint,
            request_body: requestBody || null,
            ip_address: ip || null
        });
    } catch (e) {
        console.error('[Supabase] Failed to log error:', e.message);
    }
}

// ---------- Helper: Get client IP ----------
function getClientIp(req) {
    return (
        req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
        req.headers['x-real-ip'] ||
        req.connection?.remoteAddress ||
        req.socket?.remoteAddress ||
        'unknown'
    );
}

// ---------- Rate Limiting ----------
const RATE_LIMIT_EMAIL_PER_DAY = 5;
const RATE_LIMIT_IP_PER_HOUR = 10;

async function checkRateLimit(email, ip) {
    if (!supabase) return { allowed: true };

    const now = new Date();
    const dayAgo = new Date(now - 24 * 60 * 60 * 1000).toISOString();
    const hourAgo = new Date(now - 60 * 60 * 1000).toISOString();

    // Check email limit (5 per day)
    const { count: emailCount, error: e1 } = await supabase
        .from('user_sessions')
        .select('id', { count: 'exact', head: true })
        .eq('email', email.toLowerCase())
        .gte('created_at', dayAgo);

    if (!e1 && emailCount >= RATE_LIMIT_EMAIL_PER_DAY) {
        return {
            allowed: false,
            reason: `This email has exceeded ${RATE_LIMIT_EMAIL_PER_DAY} PDF exports today. Please try again tomorrow.`
        };
    }

    // Check IP limit (10 per hour)
    const { count: ipCount, error: e2 } = await supabase
        .from('user_sessions')
        .select('id', { count: 'exact', head: true })
        .eq('ip_address', ip)
        .gte('created_at', hourAgo);

    if (!e2 && ipCount >= RATE_LIMIT_IP_PER_HOUR) {
        return {
            allowed: false,
            reason: `Too many exports from this connection. Please wait an hour before trying again.`
        };
    }

    return { allowed: true };
}

// ---------- Validate user info ----------
function validateUserInfo(name, email, phone) {
    const errors = [];

    if (!name || name.trim().length < 2) {
        errors.push('Name must be at least 2 characters.');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
        errors.push('A valid email address is required.');
    }

    if (!phone || phone.trim().length < 7) {
        errors.push('Phone number must be at least 7 digits.');
    }

    const phoneDigits = phone ? phone.replace(/\D/g, '') : '';
    if (phone && phoneDigits.length < 7) {
        errors.push('Phone number appears invalid.');
    }

    return errors;
}

// ============================================================
// API: Save session before PDF download
// ============================================================
app.post('/api/save-session', async (req, res) => {
    const ip = getClientIp(req);

    try {
        const { name, email, phone, keywords, themeName, collection } = req.body;

        // Validate inputs
        const validationErrors = validateUserInfo(name, email, phone);
        if (validationErrors.length > 0) {
            return res.status(400).json({
                error: 'Validation failed',
                messages: validationErrors
            });
        }

        // Rate limit check (only if Supabase is configured)
        const rateCheck = await checkRateLimit(email, ip);
        if (!rateCheck.allowed) {
            return res.status(429).json({
                error: 'Rate limit exceeded',
                message: rateCheck.reason
            });
        }

        // Save to Supabase
        if (supabase) {
            const { error: insertError } = await supabase.from('user_sessions').insert({
                name: name.trim(),
                email: email.trim().toLowerCase(),
                phone: phone.trim(),
                keywords: keywords || '',
                theme_name: themeName || '',
                collection: collection || null,
                pdf_exported: true,
                ip_address: ip,
                user_agent: req.headers['user-agent'] || null
            });

            if (insertError) {
                console.error('[Supabase] Insert error:', insertError);
                await logError('INSERT_FAILED', insertError.message, '/api/save-session', { email, themeName }, ip);
                // Don't block the user — still allow the download
            }
        }

        res.json({ success: true, message: 'Session saved. Your PDF is ready.' });

    } catch (error) {
        console.error('[save-session] Error:', error);
        await logError('SAVE_SESSION_ERROR', error.message, '/api/save-session', req.body, ip);
        // Still return success so user can get their PDF
        res.json({ success: true, message: 'PDF ready.' });
    }
});

// ============================================================
// API: Generate narrative
// ============================================================
app.post('/api/generate-narrative', async (req, res) => {
    const ip = getClientIp(req);

    try {
        const { keywords } = req.body;

        if (!keywords) {
            return res.status(400).json({ error: 'Keywords are required' });
        }

        const prompt = `You are a professional fashion designer and creative director. Generate a compelling fashion collection narrative based on these keywords: "${keywords}"

Create a narrative with THREE sections (each 150-200 words):

1. ATMOSPHERE: Describe the visual and emotional atmosphere of this collection. Use vivid, sensory language. Be conversational and natural - avoid AI-sounding phrases like "liminal space," "transcend," "navigate multiple realities." Write like a real person talking about fashion they're passionate about.

2. PROTAGONIST: Describe who this collection is for. Be specific about their lifestyle, values, and needs. Use concrete examples of real people and situations. Keep it natural and relatable.

3. PHILOSOPHY: Explain the design philosophy - how silhouettes, materials, colors, and construction serve the concept. Be specific about technical details but keep the tone conversational.

IMPORTANT STYLE RULES:
- Write in a natural, conversational tone
- Use contractions (it's, they're, don't)
- Keep sentences varied in length - mix short punchy ones with longer flowing ones
- Avoid corporate/AI language
- Be specific and concrete, not abstract
- Sound like a real designer talking, not a marketing document

Return ONLY a JSON object with this exact structure:
{
  "atmosphere": "your atmosphere text here",
  "protagonist": "your protagonist text here",
  "philosophy": "your philosophy text here"
}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        let narrative;
        try {
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                narrative = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('No JSON found in response');
            }
        } catch (parseError) {
            console.error('JSON parse error:', parseError);
            await logError('PARSE_ERROR', parseError.message, '/api/generate-narrative', { keywords }, ip);
            narrative = {
                atmosphere: text.substring(0, text.length / 3),
                protagonist: text.substring(text.length / 3, 2 * text.length / 3),
                philosophy: text.substring(2 * text.length / 3)
            };
        }

        res.json(narrative);

    } catch (error) {
        console.error('Error generating narrative:', error);
        await logError('GEMINI_ERROR', error.message, '/api/generate-narrative', { keywords: req.body?.keywords }, ip);
        res.status(500).json({
            error: 'Failed to generate narrative',
            message: error.message
        });
    }
});

// ============================================================
// API: Generate outfits
// ============================================================
app.post('/api/generate-outfits', async (req, res) => {
    const ip = getClientIp(req);

    try {
        const { keywords, themeName, count = 6 } = req.body;

        if (!keywords) {
            return res.status(400).json({ error: 'Keywords are required' });
        }

        const prompt = `You are a professional fashion designer. Generate ${count} unique outfit designs for a collection called "${themeName}" based on these keywords: "${keywords}"

For each outfit, create:
1. DRESS NAME: A poetic, evocative name (e.g., "The Mourning Veil", "The Eclipse Mantle")
2. COLOR: Main color with Pantone code (e.g., "Midnight Black / 19-0303 TCX")
3. SILHOUETTE: Detailed silhouette description (e.g., "Asymmetric draped column with structured shoulders")
4. FABRIC: Primary fabric with texture (e.g., "Silk charmeuse with matte crepe underlayer")
5. HARDWARE: Specific hardware details (e.g., "Oxidized silver closures with hand-carved details")

IMPORTANT:
- Make each outfit unique and different from the others
- Match the aesthetic of the keywords
- Be specific and technical
- Use real fashion terminology
- Include actual Pantone TCX codes

Return ONLY a JSON array:
[
  {
    "name": "dress name",
    "color": {
      "name": "color name",
      "hex": "#HEX-CODE",
      "tcx": "PANTONE-CODE TCX"
    },
    "silhouette": "silhouette description",
    "fabric": "fabric description",
    "hardware": "hardware description"
  }
]`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        let outfits;
        try {
            const jsonMatch = text.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                outfits = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('No JSON array found in response');
            }
        } catch (parseError) {
            console.error('JSON parse error:', parseError);
            await logError('PARSE_ERROR', parseError.message, '/api/generate-outfits', { keywords, themeName }, ip);
            return res.status(500).json({
                error: 'Failed to parse outfit data',
                message: parseError.message
            });
        }

        res.json(outfits);

    } catch (error) {
        console.error('Error generating outfits:', error);
        await logError('GEMINI_ERROR', error.message, '/api/generate-outfits', { keywords: req.body?.keywords }, ip);
        res.status(500).json({
            error: 'Failed to generate outfits',
            message: error.message
        });
    }
});

// ============================================================
// API: Health check
// ============================================================
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        apiConfigured: !!process.env.GOOGLE_API_KEY,
        supabaseConnected: !!supabase
    });
});

// ============================================================
// Start server
// ============================================================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Gemini API: ${process.env.GOOGLE_API_KEY ? 'Configured' : 'NOT configured'}`);
    console.log(`Supabase: ${supabase ? 'Connected' : 'Not configured (see SUPABASE_SETUP.md)'}`);
});
