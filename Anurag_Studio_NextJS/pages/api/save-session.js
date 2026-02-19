import { getSupabase, logError } from '../../lib/supabase';
import log from '../../lib/logger';

const RATE_LIMIT_EMAIL_PER_DAY = 5;
const RATE_LIMIT_IP_PER_HOUR = 10;

function getClientIp(req) {
    return (
        req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
        req.headers['x-real-ip'] ||
        'unknown'
    );
}

function validateUserInfo(name, email, phone) {
    const errors = [];
    if (!name || name.trim().length < 2) errors.push('Name must be at least 2 characters.');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) errors.push('A valid email address is required.');
    const phoneDigits = phone ? phone.replace(/\D/g, '') : '';
    if (phoneDigits.length < 7) errors.push('Phone number must be at least 7 digits.');
    return errors;
}

async function checkRateLimit(supabase, email, ip) {
    if (!supabase) return { allowed: true };
    const now = new Date();
    const dayAgo = new Date(now - 24 * 60 * 60 * 1000).toISOString();
    const hourAgo = new Date(now - 60 * 60 * 1000).toISOString();

    const { count: emailCount, error: e1 } = await supabase
        .from('user_sessions')
        .select('id', { count: 'exact', head: true })
        .eq('email', email.toLowerCase())
        .gte('created_at', dayAgo);

    if (!e1 && emailCount >= RATE_LIMIT_EMAIL_PER_DAY) {
        return { allowed: false, reason: `This email has exceeded ${RATE_LIMIT_EMAIL_PER_DAY} PDF exports today. Try again tomorrow.` };
    }

    const { count: ipCount, error: e2 } = await supabase
        .from('user_sessions')
        .select('id', { count: 'exact', head: true })
        .eq('ip_address', ip)
        .gte('created_at', hourAgo);

    if (!e2 && ipCount >= RATE_LIMIT_IP_PER_HOUR) {
        return { allowed: false, reason: 'Too many exports from this connection. Please wait an hour.' };
    }

    return { allowed: true };
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const ip = getClientIp(req);
    const { name, email, phone, keywords, themeName, collection } = req.body;

    // Validate
    const validationErrors = validateUserInfo(name, email, phone);
    if (validationErrors.length > 0) {
        return res.status(400).json({ error: 'Validation failed', messages: validationErrors });
    }

    log.info('save-session', { email: email?.substring(0, 10) + '...', ip });

    try {
        const supabase = getSupabase();

        // Rate limit check
        const rateCheck = await checkRateLimit(supabase, email, ip);
        if (!rateCheck.allowed) {
            return res.status(429).json({ error: 'Rate limit exceeded', message: rateCheck.reason });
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
                await logError('INSERT_FAILED', insertError.message, '/api/save-session', { email, themeName }, ip);
                // Don't block the user — still allow the PDF download
            }
        }

        log.info('save-session success', { ip });
        res.json({ success: true, message: 'Session saved. Your PDF is ready.' });

    } catch (error) {
        await logError('SAVE_SESSION_ERROR', error.message, '/api/save-session', req.body, ip);
        // Still return success so user gets their PDF
        res.json({ success: true, message: 'PDF ready.' });
    }
}

export const config = {
    api: { bodyParser: { sizeLimit: '5mb' } } // collection JSON can be large
};
