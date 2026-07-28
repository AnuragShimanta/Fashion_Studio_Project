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
        log.warn('generate-outfits rate limited', { ip });
        return res.status(429).json({ error: 'Too many requests. Please wait before generating again.' });
    }

    const { keywords, themeName, count = 6 } = req.body;

    if (!keywords) {
        return res.status(400).json({ error: 'Keywords are required' });
    }

    log.info('generate-outfits', { keywords: keywords.substring(0, 50), ip });

    try {
        const prompt = `You are a professional fashion designer. Generate ${count} unique outfit designs for a collection called "${themeName}" based on these keywords: "${keywords}"

For each outfit, create:
1. DRESS NAME: A poetic, evocative name (e.g., "The Mourning Veil", "The Eclipse Mantle")
2. COLOR: Main color with Pantone code (e.g., "Midnight Black / 19-0303 TCX")
3. SILHOUETTE: Detailed silhouette description (e.g., "Asymmetric draped column with structured shoulders")
4. FABRIC: Primary fabric with texture (e.g., "Silk charmeuse with matte crepe underlayer")
5. WEIGHT: Fabric weight using the correct unit for the fabric type:
   - Use oz (ounces per square yard) for denim, canvas, and raw selvedge (e.g., "12 oz", "14.5 oz")
   - Use GSM for all other fabrics (e.g., "180 GSM" for silk, "320 GSM" for structured wovens, "420 GSM" for heavy velvet)
6. HARDWARE: Specific hardware details (e.g., "Oxidized silver closures with hand-carved details")

IMPORTANT:
- Make each outfit unique and different from the others
- Match the aesthetic of the keywords
- Be specific and technical
- Use real fashion terminology
- Include actual Pantone TCX codes
- Fabric weight unit must follow industry standards (oz for denim/canvas, GSM for everything else)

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
    "weight": "000 GSM or 00 oz",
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
            await logError('PARSE_ERROR', parseError.message, '/api/generate-outfits', { keywords, themeName }, ip);
            return res.status(500).json({ error: 'Failed to parse outfit data', message: parseError.message });
        }

        log.info('generate-outfits success', { count: outfits.length, ip });
        res.json(outfits);

    } catch (error) {
        await logError('GEMINI_ERROR', error.message, '/api/generate-outfits', { keywords }, ip);
        res.status(500).json({ error: 'Failed to generate outfits', message: error.message });
    }
}

export const config = {
    api: { bodyParser: { sizeLimit: '1mb' } }
};
