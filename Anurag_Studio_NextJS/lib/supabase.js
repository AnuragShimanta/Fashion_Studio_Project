// Shared Supabase client — initialized once per serverless cold start
const log = require('./logger');

let supabase = null;

function getSupabase() {
    if (supabase) return supabase;

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;

    if (!url || url.includes('your-project-id') || !key || key.includes('your-service-role')) {
        log.warn('Supabase not configured — sessions will not be saved');
        return null;
    }

    try {
        const { createClient } = require('@supabase/supabase-js');
        supabase = createClient(url, key, { auth: { persistSession: false } });
        log.info('Supabase connected', { project: url.split('.')[0].split('//')[1] });
        return supabase;
    } catch (err) {
        log.error('Supabase init failed', { error: err.message });
        return null;
    }
}

async function logError(errorType, errorMessage, endpoint, requestBody, ip) {
    log.error(`${errorType} on ${endpoint}`, { message: errorMessage, ip });
    const db = getSupabase();
    if (!db) return;
    try {
        await db.from('error_logs').insert({
            error_type: errorType,
            error_message: errorMessage,
            endpoint,
            request_body: requestBody || null,
            ip_address: ip || null
        });
    } catch (e) {
        log.error('Supabase error log insert failed', { error: e.message });
    }
}

module.exports = { getSupabase, logError };
