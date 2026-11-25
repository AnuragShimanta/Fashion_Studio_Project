// Rate limiter for AI endpoints.
// Primary: Supabase hit_rate_limit() — shared across all Vercel instances and cold starts
// (supabase/migrations/001_core_tables_and_security.sql).
// Fallback: per-instance in-memory counter, used only if Supabase is unavailable.

import { getSupabase } from './supabase';
import log from './logger';

const memory = new Map();

function checkInMemory(key, limit, windowMs) {
    const now = Date.now();
    const entry = memory.get(key);
    if (!entry || now > entry.resetAt) {
        memory.set(key, { count: 1, resetAt: now + windowMs });
        return true;
    }
    entry.count++;
    return entry.count <= limit;
}

// Clean up expired in-memory entries every 15 minutes
setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of memory.entries()) {
        if (now > entry.resetAt) memory.delete(key);
    }
}, 15 * 60 * 1000).unref?.();

/**
 * Count one request for `key` and report whether it is within the limit.
 * @returns {Promise<{ allowed: boolean }>}
 */
export async function checkRateLimit(key, { limit = 30, windowMs = 60 * 60 * 1000 } = {}) {
    const db = getSupabase();
    if (db) {
        const { data, error } = await db.rpc('hit_rate_limit', {
            p_key: key,
            p_limit: limit,
            p_window_seconds: Math.round(windowMs / 1000),
        });
        if (!error && typeof data === 'boolean') return { allowed: data };
        log.warn('hit_rate_limit unavailable, using in-memory limiter', { error: error?.message });
    }
    return { allowed: checkInMemory(key, limit, windowMs) };
}
