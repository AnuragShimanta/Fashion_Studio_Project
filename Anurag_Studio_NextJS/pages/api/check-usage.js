import { createClient } from '@supabase/supabase-js';

// Studio tier — unlimited access (configured via environment variable)
const STUDIO_EMAILS = (process.env.STUDIO_EMAILS || process.env.STUDIO_EMAIL || '')
    .toLowerCase()
    .split(',')
    .map(e => e.trim())
    .filter(Boolean);
const FREE_TIER_LIMIT = 1; // generations per month

function getServiceSupabase() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;
    if (!url || !key) return null;
    return createClient(url, key, { auth: { persistSession: false } });
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { user_id, user_email, action } = req.body || {};
        // action = 'check' | 'increment'

        if (!user_id || !user_email) {
            return res.status(400).json({ error: 'user_id and user_email are required' });
        }

        // Studio tier — unlimited
        if (STUDIO_EMAILS.includes(user_email.toLowerCase())) {
            return res.status(200).json({ allowed: true, tier: 'studio', remaining: Infinity });
        }

        const db = getServiceSupabase();
        if (!db) {
            // If DB not configured, allow (fail open so the app still works)
            return res.status(200).json({ allowed: true, tier: 'free', remaining: FREE_TIER_LIMIT });
        }

        // Get current month's usage
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

        const { data: usageRows, error: fetchErr } = await db
            .from('generation_usage')
            .select('count')
            .eq('user_id', user_id)
            .gte('month_start', monthStart)
            .limit(1)
            .maybeSingle();

        if (fetchErr) {
            console.error('generation_usage check error:', fetchErr.message);
            // Fail open on DB error so users are not blocked from generating
            return res.status(200).json({ allowed: true, tier: 'free', used: 0, remaining: FREE_TIER_LIMIT, limit: FREE_TIER_LIMIT });
        }

        const currentCount = usageRows?.count || 0;
        const remaining = FREE_TIER_LIMIT - currentCount;
        const allowed = remaining > 0;

        if (action === 'increment' && allowed) {
            try {
                if (currentCount === 0) {
                    // Create new row for this month
                    await db.from('generation_usage').insert({
                        user_id,
                        month_start: monthStart,
                        count: 1
                    });
                } else {
                    // Increment existing row
                    await db.from('generation_usage')
                        .update({ count: currentCount + 1 })
                        .eq('user_id', user_id)
                        .gte('month_start', monthStart);
                }
            } catch (incErr) {
                console.error('generation_usage increment error:', incErr);
            }
        }

        return res.status(200).json({
            allowed,
            tier: 'free',
            used: currentCount,
            remaining: Math.max(0, remaining),
            limit: FREE_TIER_LIMIT
        });
    } catch (error) {
        console.error('Unhandled check-usage error:', error);
        // Fail open on unhandled error
        return res.status(200).json({
            allowed: true,
            tier: 'free',
            used: 0,
            remaining: FREE_TIER_LIMIT,
            limit: FREE_TIER_LIMIT
        });
    }
}

