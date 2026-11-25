// Free-tier generation quota, enforced on the server.
// One "generation" = one call to /api/generate-narrative (the first step of
// every Generate Collection click). Studio-tier users are unlimited.

import { getSupabase } from './supabase';
import { isStudioUser } from './auth';

export const FREE_TIER_LIMIT = 1; // generations per calendar month (UTC)

function currentMonthStart() {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
}

async function readCount(db, userId, monthStart) {
    const { data, error } = await db
        .from('generation_usage')
        .select('count')
        .eq('user_id', userId)
        .gte('month_start', monthStart)
        .limit(1)
        .maybeSingle();
    if (error) throw new Error(`generation_usage read failed: ${error.message}`);
    return data?.count || 0;
}

/**
 * Returns { tier, allowed, used, remaining, limit } for a verified user.
 * Throws if the usage table cannot be read (callers should fail closed).
 */
export async function getUsage(user) {
    if (isStudioUser(user)) {
        return { tier: 'studio', allowed: true, used: 0, remaining: null, limit: null };
    }

    const db = getSupabase();
    if (!db) {
        // Supabase not configured (local dev only — auth would also be unavailable in production)
        return { tier: 'free', allowed: true, used: 0, remaining: FREE_TIER_LIMIT, limit: FREE_TIER_LIMIT };
    }

    const used = await readCount(db, user.id, currentMonthStart());
    const remaining = Math.max(0, FREE_TIER_LIMIT - used);
    return { tier: 'free', allowed: remaining > 0, used, remaining, limit: FREE_TIER_LIMIT };
}

/** Count one generation against a free-tier user. No-op for studio users. */
export async function recordGeneration(user) {
    if (isStudioUser(user)) return;
    const db = getSupabase();
    if (!db) return;

    const monthStart = currentMonthStart();
    const used = await readCount(db, user.id, monthStart);

    const { error } = used === 0
        ? await db.from('generation_usage').insert({ user_id: user.id, month_start: monthStart, count: 1 })
        : await db.from('generation_usage')
            .update({ count: used + 1 })
            .eq('user_id', user.id)
            .gte('month_start', monthStart);

    if (error) throw new Error(`generation_usage write failed: ${error.message}`);
}
