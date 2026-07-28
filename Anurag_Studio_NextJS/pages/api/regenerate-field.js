import { GoogleGenerativeAI } from '@google/generative-ai';
import { logError } from '../../lib/supabase';
import log from '../../lib/logger';
import { checkRateLimit } from '../../lib/rateLimit';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || 'gemini-2.0-flash' });

const VALID_FIELDS = ['name', 'color', 'silhouette', 'fabric', 'hardware'];

function getClientIp(req) {
    return (
        req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
        req.headers['x-real-ip'] ||
        'unknown'
    );
}

function buildPrompt(field, { keywords, themeName, currentOutfit }) {
    const ctx = `Collection: "${themeName}" | Keywords: "${keywords}"
Current garment: "${currentOutfit.name}" | Color: ${currentOutfit.color?.name} | Fabric: ${currentOutfit.fabric} | Silhouette: ${currentOutfit.silhouette}`;

    switch (field) {
        case 'name':
            return `You are a professional fashion designer.
${ctx}

Generate ONE new poetic dress name for this garment. It must be different from "${currentOutfit.name}".
Use an evocative format like "The [Word] [Word]" (e.g. "The Mourning Veil", "The Eclipse Mantle", "The Void Drape").
Match the mood of the keywords and collection theme.

Return ONLY: { "name": "dress name here" }`;

        case 'color':
            return `You are a professional fashion designer.
${ctx}

Generate ONE new color for this garment. It must be different from the current color "${currentOutfit.color?.name}".
The color must fit the aesthetic of "${keywords}".
Use a real Pantone TCX code.

Return ONLY: { "name": "color name", "hex": "#HEXCODE", "tcx": "00-0000 TCX" }`;

        case 'silhouette':
            return `You are a professional fashion designer.
${ctx}

Generate ONE new silhouette description for this garment. It must be different from: "${currentOutfit.silhouette}"
Be specific and technical. Use real fashion terminology (e.g. bias cut, cowl drape, dropped shoulder, boning, placket).
Match the aesthetic of "${keywords}".

Return ONLY: { "silhouette": "silhouette description here" }`;

        case 'fabric':
            return `You are a professional fashion designer.
${ctx}

Suggest ONE alternative fabric for this garment. It must be different from: "${currentOutfit.fabric}"
Match the aesthetic of "${keywords}".

For weight — use the correct industry unit:
- oz (ounces per square yard) for denim, canvas, raw selvedge
- GSM for all other fabrics

Return ONLY: { "fabric": "fabric description", "weight": "000 GSM or 00 oz" }`;

        case 'hardware':
            return `You are a professional fashion designer.
${ctx}

Suggest ONE alternative hardware and closures option for this garment. It must be different from: "${currentOutfit.hardware}"
Be specific — name the actual hardware type, material, and finish (e.g. "Oxidized brass press studs with leather pull tabs").
Match the aesthetic of "${keywords}".

Return ONLY: { "hardware": "hardware description here" }`;
    }
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const ip = getClientIp(req);

    const rateCheck = checkRateLimit(ip, { limit: 60, windowMs: 60 * 60 * 1000 });
    if (!rateCheck.allowed) {
        log.warn('regenerate-field rate limited', { ip });
        return res.status(429).json({ error: 'Too many requests. Please wait before regenerating again.' });
    }

    const { field, keywords, themeName, currentOutfit } = req.body;

    if (!VALID_FIELDS.includes(field)) {
        return res.status(400).json({ error: `Invalid field. Must be one of: ${VALID_FIELDS.join(', ')}` });
    }
    if (!keywords || !currentOutfit) {
        return res.status(400).json({ error: 'keywords and currentOutfit are required' });
    }

    log.info('regenerate-field', { field, ip });

    try {
        const prompt = buildPrompt(field, { keywords, themeName, currentOutfit });
        const result = await model.generateContent(prompt);
        const text = result.response.text();

        const jsonMatch = text.match(/\{[\s\S]*?\}/);
        if (!jsonMatch) {
            throw new Error('No JSON found in Gemini response');
        }

        const data = JSON.parse(jsonMatch[0]);
        log.info('regenerate-field success', { field, ip });
        return res.json(data);

    } catch (error) {
        await logError('REGEN_ERROR', error.message, '/api/regenerate-field', { field, keywords }, ip);
        return res.status(500).json({ error: 'Failed to regenerate field', message: error.message });
    }
}

export const config = {
    api: { bodyParser: { sizeLimit: '1mb' } }
};
