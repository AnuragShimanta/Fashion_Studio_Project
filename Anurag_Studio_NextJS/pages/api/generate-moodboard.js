import { GoogleGenerativeAI } from '@google/generative-ai';
import { logError } from '../../lib/supabase';
import log from '../../lib/logger';
import { checkRateLimit } from '../../lib/rateLimit';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || 'gemini-2.0-flash' });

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

    const ip = getClientIp(req);

    const rateCheck = checkRateLimit(ip, { limit: 30, windowMs: 60 * 60 * 1000 });
    if (!rateCheck.allowed) {
        log.warn('generate-moodboard rate limited', { ip });
        return res.status(429).json({ error: 'Too many requests. Please wait before generating again.' });
    }

    const { keywords, themeName } = req.body;

    if (!keywords) {
        return res.status(400).json({ error: 'Keywords are required' });
    }

    log.info('generate-moodboard', { keywords: keywords.substring(0, 50), ip });

    try {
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

        log.info('generate-moodboard success', { ip });
        res.json(moodboard);

    } catch (error) {
        await logError('GEMINI_ERROR', error.message, '/api/generate-moodboard', { keywords }, ip);
        res.status(500).json({ error: 'Failed to generate moodboard', message: error.message });
    }
}

export const config = {
    api: { bodyParser: { sizeLimit: '1mb' } }
};
