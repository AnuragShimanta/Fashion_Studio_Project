import { generateText } from '../../lib/gemini';
import { requireUser, isStudioUser } from '../../lib/auth';
import { logError } from '../../lib/supabase';
import log from '../../lib/logger';
import { checkRateLimit } from '../../lib/rateLimit';

// Fields on a single outfit card, and fields on the collection itself.
const OUTFIT_FIELDS = ['name', 'color', 'silhouette', 'fabric', 'weight', 'hardware'];
const COLLECTION_FIELDS = ['themeName', 'atmosphere', 'protagonist', 'philosophy'];
const VALID_FIELDS = [...OUTFIT_FIELDS, ...COLLECTION_FIELDS];

// Keys each field must come back with (all non-empty strings).
const EXPECTED_KEYS = {
    name: ['name'],
    color: ['name', 'hex', 'tcx'],
    silhouette: ['silhouette'],
    fabric: ['fabric', 'weight'],
    weight: ['weight'],
    hardware: ['hardware'],
    themeName: ['themeName'],
    atmosphere: ['atmosphere'],
    protagonist: ['protagonist'],
    philosophy: ['philosophy'],
};

const MAX_INPUT = 2000; // cap any client-supplied text that goes into a prompt

function clip(value) {
    return typeof value === 'string' ? value.slice(0, MAX_INPUT) : '';
}

function getClientIp(req) {
    return (
        req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
        req.headers['x-real-ip'] ||
        'unknown'
    );
}

const WEIGHT_RULES = `For weight — use the correct industry unit:
- oz (ounces per square yard) for denim, canvas, raw selvedge
- GSM for all other fabrics`;

const NARRATIVE_STYLE = `Write 150-200 words in a natural, conversational tone. Use contractions. Vary sentence length.
Be specific and concrete. Avoid corporate or AI-sounding phrases like "liminal space", "transcend", "navigate".
Sound like a real designer talking about work they care about.`;

function buildOutfitPrompt(field, { keywords, themeName, outfit }) {
    const ctx = `Collection: "${themeName}" | Keywords: "${keywords}"
Current garment: "${outfit.name}" | Color: ${outfit.colorName} | Fabric: ${outfit.fabric} (${outfit.weight}) | Silhouette: ${outfit.silhouette} | Hardware: ${outfit.hardware}`;

    switch (field) {
        case 'name':
            return `You are a professional fashion designer.
${ctx}

Generate ONE new poetic dress name for this garment. It must be different from "${outfit.name}".
Use an evocative format like "The [Word] [Word]" (e.g. "The Mourning Veil", "The Eclipse Mantle", "The Void Drape").
Match the mood of the keywords and collection theme.

Return ONLY: { "name": "dress name here" }`;

        case 'color':
            return `You are a professional fashion designer.
${ctx}

Generate ONE new color for this garment. It must be different from the current color "${outfit.colorName}".
The color must fit the aesthetic of "${keywords}" and suit the fabric.
Use a real Pantone TCX code and an accurate 6-digit hex value.

Return ONLY: { "name": "color name", "hex": "#RRGGBB", "tcx": "00-0000 TCX" }`;

        case 'silhouette':
            return `You are a professional fashion designer.
${ctx}

Generate ONE new silhouette description for this garment. It must be different from: "${outfit.silhouette}"
Be specific and technical. Use real fashion terminology (e.g. bias cut, cowl drape, dropped shoulder, boning, placket).
Match the aesthetic of "${keywords}".

Return ONLY: { "silhouette": "silhouette description here" }`;

        case 'fabric':
            return `You are a professional fashion designer.
${ctx}

Suggest ONE alternative fabric for this garment. It must be different from: "${outfit.fabric}"
Match the aesthetic of "${keywords}" and suit the silhouette.

${WEIGHT_RULES}

Return ONLY: { "fabric": "fabric description", "weight": "000 GSM or 00 oz" }`;

        case 'weight':
            return `You are a professional fashion designer and textile technologist.
${ctx}

Keep the fabric "${outfit.fabric}". Suggest ONE alternative fabric weight for it that is realistic for this fabric
and suits the silhouette. It must be different from the current weight "${outfit.weight}".

${WEIGHT_RULES}

Return ONLY: { "weight": "000 GSM or 00 oz" }`;

        case 'hardware':
            return `You are a professional fashion designer.
${ctx}

Suggest ONE alternative hardware and closures option for this garment. It must be different from: "${outfit.hardware}"
Be specific — name the actual hardware type, material, and finish (e.g. "Oxidized brass press studs with leather pull tabs").
Match the aesthetic of "${keywords}".

Return ONLY: { "hardware": "hardware description here" }`;
    }
}

function buildCollectionPrompt(field, { keywords, themeName, narrative }) {
    const ctx = `Collection: "${themeName}" | Keywords: "${keywords}"
Current atmosphere: ${narrative.atmosphere}
Current protagonist: ${narrative.protagonist}
Current design philosophy: ${narrative.philosophy}`;

    switch (field) {
        case 'themeName':
            return `You are a fashion creative director.
${ctx}

Generate ONE new collection title. It must be different from "${themeName}".
2-4 words. Poetic and specific to this collection, like a real fashion collection title.
Avoid clichés like "Elegance", "Luxe", "Chic".

Return ONLY: { "themeName": "collection title here" }`;

        case 'atmosphere':
            return `You are a fashion creative director.
${ctx}

Rewrite THE ATMOSPHERE section: the visual and emotional setting of this collection, in vivid sensory language.
Take a fresh angle — do not reuse the current text. Keep it consistent with the other two sections.
${NARRATIVE_STYLE}

Return ONLY: { "atmosphere": "text here" }`;

        case 'protagonist':
            return `You are a fashion creative director.
${ctx}

Rewrite THE PROTAGONIST section: who this collection is for — their lifestyle, values and needs, with concrete examples.
Take a fresh angle — do not reuse the current text. Keep it consistent with the other two sections.
${NARRATIVE_STYLE}

Return ONLY: { "protagonist": "text here" }`;

        case 'philosophy':
            return `You are a fashion creative director.
${ctx}

Rewrite THE DESIGN PHILOSOPHY section: how silhouettes, materials, colors and construction serve the concept.
Be technically specific. Take a fresh angle — do not reuse the current text. Keep it consistent with the other two sections.
${NARRATIVE_STYLE}

Return ONLY: { "philosophy": "text here" }`;
    }
}

// Pull the expected keys out of Gemini's reply; throw if anything is missing or malformed.
function extractResult(field, text) {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found in Gemini response');

    const raw = JSON.parse(jsonMatch[0]);
    const result = {};
    for (const key of EXPECTED_KEYS[field]) {
        const value = typeof raw[key] === 'string' ? raw[key].trim() : '';
        if (!value) throw new Error(`Gemini response missing "${key}"`);
        result[key] = value;
    }

    if (field === 'color') {
        const hex = result.hex.startsWith('#') ? result.hex : `#${result.hex}`;
        if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Invalid hex color "${result.hex}"`);
        result.hex = hex.toUpperCase();
    }
    return result;
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const user = await requireUser(req, res);
    if (!user) return;

    const ip = getClientIp(req);

    const rateCheck = await checkRateLimit(`regenerate-field:${user.id}`, { limit: isStudioUser(user) ? 60 : 30, windowMs: 60 * 60 * 1000 });
    if (!rateCheck.allowed) {
        log.warn('regenerate-field rate limited', { ip });
        return res.status(429).json({ error: 'Too many requests. Please wait before regenerating again.' });
    }

    const { field, currentOutfit, narrative } = req.body || {};
    const keywords = clip(req.body?.keywords);
    const themeName = clip(req.body?.themeName);

    if (!VALID_FIELDS.includes(field)) {
        return res.status(400).json({ error: `Invalid field. Must be one of: ${VALID_FIELDS.join(', ')}` });
    }
    if (!keywords) {
        return res.status(400).json({ error: 'keywords are required' });
    }

    let prompt;
    if (OUTFIT_FIELDS.includes(field)) {
        if (!currentOutfit || typeof currentOutfit !== 'object') {
            return res.status(400).json({ error: 'currentOutfit is required for outfit fields' });
        }
        prompt = buildOutfitPrompt(field, {
            keywords,
            themeName,
            outfit: {
                name: clip(currentOutfit.name),
                colorName: clip(currentOutfit.color?.name),
                fabric: clip(currentOutfit.fabric),
                weight: clip(currentOutfit.weight || currentOutfit.gsm),
                silhouette: clip(currentOutfit.silhouette),
                hardware: clip(currentOutfit.hardware),
            },
        });
    } else {
        prompt = buildCollectionPrompt(field, {
            keywords,
            themeName,
            narrative: {
                atmosphere: clip(narrative?.atmosphere),
                protagonist: clip(narrative?.protagonist),
                philosophy: clip(narrative?.philosophy),
            },
        });
    }

    log.info('regenerate-field', { field, ip });

    try {
        const text = await generateText(prompt);
        const data = extractResult(field, text);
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
