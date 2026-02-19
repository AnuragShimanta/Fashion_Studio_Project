import { getSupabase } from '../../lib/supabase';

export default function handler(req, res) {
    const supabase = getSupabase();
    res.json({
        status: 'ok',
        apiConfigured: !!process.env.GOOGLE_API_KEY,
        supabaseConnected: !!supabase,
        timestamp: new Date().toISOString()
    });
}
