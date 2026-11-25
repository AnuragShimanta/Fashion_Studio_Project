import { generateText } from '../../lib/gemini';
import { requireUser } from '../../lib/auth';
import { getUsage, recordGeneration } from '../../lib/usage';
import { logError } from '../../lib/supabase';
import log from '../../lib/logger';
import { checkRateLimit } from '../../lib/rateLimit';


function getClientIp(req) {
    return (
        req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
        req.headers['x-real-ip'] ||
        'unknown'
    );
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const user = await requireUser(req, res);
    if (!user) return;

    const ip = getClientIp(req);

    const rateCheck = checkRateLimit(`user:${user.id}`, { limit: 30, windowMs: 60 * 60 * 1000 });
    if (!rateCheck.allowed) {
        log.warn('generate-narrative rate limited', { ip });
        return res.status(429).json({ error: 'Too many requests. Please wait before generating again.' });
    }

    const { keywords } = req.body;

    if (!keywords) {
        return res.status(400).json({ error: 'Keywords are required' });
    }

    // Free-tier quota — enforced here, not in the browser. Fail closed if usage can't be read.
    let usage;
    try {
        usage = await getUsage(user);
    } catch (err) {
        log.error('generate-narrative usage check failed', { error: err.message });
        return res.status(503).json({ error: 'usage_unavailable', message: 'Could not check your usage. Please try again.' });
    }
    if (!usage.allowed) {
        return res.status(403).json({ error: 'limit_reached', message: 'You have used your free generation for this month.', ...usage });
    }

    log.info('generate-narrative', { keywords: keywords.substring(0, 50), ip });

    try {
        const prompt = `You are a professional fashion designer and creative director. Generate a fashion collection theme name and narrative based on these keywords: "${keywords}"

THEME NAME RULES:
- 2-4 words maximum
- Poetic and evocative, not generic
- Must feel like a real fashion collection title (e.g. "Gothic Monsoon", "Arctic Decay", "Ricky Goth", "Desert Bloom", "Cyberpunk Heritage")
- Avoid clichés like "Elegance", "Luxe", "Chic", or anything that could apply to any collection
- Should capture the specific tension or mood of the keywords

NARRATIVE — THREE sections (each 150-200 words):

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
  "themeName": "collection theme name here",
  "atmosphere": "your atmosphere text here",
  "protagonist": "your protagonist text here",
  "philosophy": "your philosophy text here"
}`;

        const text = await generateText(prompt);

        let narrative;
        try {
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                narrative = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('No JSON found in response');
            }
        } catch (parseError) {
            await logError('PARSE_ERROR', parseError.message, '/api/generate-narrative', { keywords }, ip);
            narrative = {
                themeName: null,
                atmosphere: text.substring(0, text.length / 3),
                protagonist: text.substring(text.length / 3, 2 * text.length / 3),
                philosophy: text.substring(2 * text.length / 3)
            };
        }

        try {
            await recordGeneration(user);
        } catch (err) {
            log.error('generate-narrative usage record failed', { error: err.message, user: user.id });
        }

        log.info('generate-narrative success', { ip });
        res.json(narrative);

    } catch (error) {
        await logError('GEMINI_ERROR', error.message, '/api/generate-narrative', { keywords }, ip);
        res.status(500).json({ error: 'Failed to generate narrative', message: error.message });
    }
}

export const config = {
    api: { bodyParser: { sizeLimit: '1mb' } }
};
