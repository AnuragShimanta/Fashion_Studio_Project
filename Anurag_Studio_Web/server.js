// Backend Server for Anurag's Design Studio
// Handles Gemini API calls securely + Supabase session logging

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';

// ============================================================
// Structured Logger
// ============================================================
const log = {
    _fmt(level, msg, meta = {}) {
        const ts = new Date().toISOString();
        const metaStr = Object.keys(meta).length
            ? ' ' + JSON.stringify(meta)
            : '';
        return `[${ts}] [${level.padEnd(5)}] ${msg}${metaStr}`;
    },
    info(msg, meta) { console.log(log._fmt('INFO', msg, meta)); },
    warn(msg, meta) { console.warn(log._fmt('WARN', msg, meta)); },
    error(msg, meta) { console.error(log._fmt('ERROR', msg, meta)); },
    debug(msg, meta) { if (ENV === 'development') console.log(log._fmt('DEBUG', msg, meta)); }
};

// ============================================================
// Middleware
// ============================================================
app.use(cors());
app.use(express.json());

// Smart static file serving — works on both localhost and Vercel
// On Vercel, includeFiles puts them in a subdirectory; locally they're next to server.js
const staticDir = fs.existsSync(path.join(__dirname, 'index.html'))
    ? __dirname
    : path.join(__dirname, 'Anurag_Studio_Web');
app.use(express.static(staticDir));

// Request logger
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const ms = Date.now() - start;
        const level = res.statusCode >= 500 ? 'error'
            : res.statusCode >= 400 ? 'warn'
                : 'info';
        log[level](`${req.method} ${req.path}`, {
            status: res.statusCode,
            ms,
            ip: req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress
        });
    });
    next();
});

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || 'gemini-pro' });

// ---------- Supabase Setup ----------
let supabase = null;

function initSupabase() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;

    if (!url || url.includes('your-project-id') || !key || key.includes('your-service-role')) {
        log.warn('Supabase not configured — sessions will not be saved. See SUPABASE_SETUP.md');
        return null;
    }

    try {
        const { createClient } = require('@supabase/supabase-js');
        const client = createClient(url, key, { auth: { persistSession: false } });
        log.info('Supabase connected', { project: url.split('.')[0].split('//')[1] });
        return client;
    } catch (err) {
        log.error('Supabase failed to initialize', { error: err.message });
        return null;
    }
}

supabase = initSupabase();

// ---------- Helper: Log Error to Supabase ----------
async function logError(errorType, errorMessage, endpoint, requestBody, ip) {
    log.error(`${errorType} on ${endpoint}`, { message: errorMessage, ip });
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
        log.error('Supabase error log insert failed', { error: e.message });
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
// API: Generate moodboard overview + prompt
// ============================================================
app.post('/api/generate-moodboard', async (req, res) => {
    const ip = getClientIp(req);

    try {
        const { keywords, themeName } = req.body;

        if (!keywords) {
            return res.status(400).json({ error: 'Keywords are required' });
        }

        const prompt = `You are a professional fashion creative director. Generate a detailed moodboard overview for a fashion collection.

Collection Theme: "${themeName || keywords}"
Keywords: "${keywords}"

Return ONLY a JSON object with this exact structure:
{
  "mood": "3-4 evocative adjectives describing the emotional tone (e.g., 'Brooding, Romantic, Ethereal')",
  "season": "Season and year (e.g., 'Autumn/Winter 2025')",
  "market": "Target market description (e.g., 'Contemporary Luxury, 25-40')",
  "styleDirection": "One concise style direction sentence (e.g., 'Gothic romanticism meets modern minimalism')",
  "colorStory": [
    { "name": "color name", "hex": "#hexcode", "role": "Primary/Secondary/Accent/Neutral/Highlight" }
  ],
  "visualReferences": ["reference 1", "reference 2", "reference 3", "reference 4", "reference 5"],
  "midjourneyPrompt": "A detailed Midjourney prompt starting with '/imagine prompt:' to generate a fashion moodboard image. Include: mood, lighting, textures, color palette, fashion photography style, specific details. End with '--ar 3:2 --style raw --v 6'"
}

IMPORTANT:
- colorStory must have exactly 5 colors that work together as a palette
- visualReferences should be specific: films, artists, architects, locations, art movements
- midjourneyPrompt should be richly detailed (100+ words) and produce a stunning moodboard`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        let moodboard;
        try {
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                moodboard = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('No JSON found in response');
            }
        } catch (parseError) {
            await logError('PARSE_ERROR', parseError.message, '/api/generate-moodboard', { keywords }, ip);
            return res.status(500).json({ error: 'Failed to parse moodboard data' });
        }

        res.json(moodboard);

    } catch (error) {
        await logError('GEMINI_ERROR', error.message, '/api/generate-moodboard', { keywords: req.body?.keywords }, ip);
        res.status(500).json({
            error: 'Failed to generate moodboard',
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
// Catch-all: serve index.html for any unmatched route
// (keeps the app working on direct URL visits)
// ============================================================
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ============================================================
// Global error handler
// ============================================================
app.use((err, req, res, next) => {
    log.error('Unhandled server error', { error: err.message, path: req.path });
    res.status(500).json({ error: 'Internal server error', message: err.message });
});

// ============================================================
// Local development server
// Vercel does NOT use app.listen() — it uses the exported app.
// ============================================================
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        log.info('Server started (local)', { port: PORT, url: `http://localhost:${PORT}` });
        log.info('Gemini API', { status: process.env.GOOGLE_API_KEY ? 'configured' : 'NOT configured' });
        log.info('Supabase', { status: supabase ? 'connected' : 'not configured' });
    });
}

// Export for Vercel serverless runtime
module.exports = app;
