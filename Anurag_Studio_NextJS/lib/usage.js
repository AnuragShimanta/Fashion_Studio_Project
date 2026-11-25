// Free-tier generation quota, enforced on the server.
// One "generation" = one call to /api/generate-narrative (the first step of
// every Generate Collection click). Studio-tier users are unlimited.
// Requires supabase/migrations/001_core_tables_and_security.sql.

import { getSupabase } from './supabase';
import { isStudioUser } from './auth';

export const FREE_TIER_LIMIT = 1; // generations per calendar month (UTC)

function currentMonthStart() {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
}

/**
 * Read-only status: { tier, allowed, used, remaining, limit }.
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

    const { data, error } = await db
        .from('generation_usage')
        .select('count')
        .eq('user_id', user.id)
        .eq('month_start', currentMonthStart())
        .maybeSingle();
    if (error) throw new Error(`generation_usage read failed: ${error.message}`);

    const used = data?.count || 0;
    const remaining = Math.max(0, FREE_TIER_LIMIT - used);
    return { tier: 'free', allowed: remaining > 0, used, remaining, limit: FREE_TIER_LIMIT };
}

/**
 * Atomically claim one generation before calling Gemini.
 * Returns true if claimed (or the user is studio tier), false if the monthly limit is reached.
 * Throws if the database call fails (callers should fail closed).
 */
export async function claimGeneration(user) {
    if (isStudioUser(user)) return true;
    const db = getSupabase();
    if (!db) return true;

    const { data, error } = await db.rpc('claim_generation', {
        p_user_id: user.id,
        p_month_start: currentMonthStart(),
        p_limit: FREE_TIER_LIMIT,
    });
    if (error) throw new Error(`claim_generation failed: ${error.message}`);
    return data !== null;
}

/** Give a claimed generation back, e.g. when Gemini fails. Never throws. */
export async function releaseGeneration(user) {
    if (isStudioUser(user)) return;
    const db = getSupabase();
    if (!db) return;
    await db.rpc('release_generation', { p_user_id: user.id, p_month_start: currentMonthStart() })
        .then(({ error }) => error && console.error('release_generation failed:', error.message))
        .catch(err => console.error('release_generation failed:', err.message));
}
