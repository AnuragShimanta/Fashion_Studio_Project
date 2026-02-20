// In-memory IP rate limiter for AI generation endpoints.
// Per-instance only — resets on cold start, which is acceptable for a personal tool.
// Prevents burst abuse of the Gemini API key within a single server instance.

const store = new Map();

// Clean up expired entries every 15 minutes to prevent unbounded memory growth
setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of store.entries()) {
        if (now > entry.resetAt) store.delete(key);
    }
}, 15 * 60 * 1000);

/**
 * Check whether an IP is within the allowed rate limit.
 * @param {string} ip
 * @param {object} options
 * @param {number} options.limit      - Max requests allowed in the window (default: 30)
 * @param {number} options.windowMs   - Window size in milliseconds (default: 1 hour)
 * @returns {{ allowed: boolean, remaining?: number, resetAt?: number }}
 */
export function checkRateLimit(ip, { limit = 30, windowMs = 60 * 60 * 1000 } = {}) {
    const now = Date.now();
    const entry = store.get(ip);

    if (!entry || now > entry.resetAt) {
        store.set(ip, { count: 1, resetAt: now + windowMs });
        return { allowed: true, remaining: limit - 1 };
    }

    if (entry.count >= limit) {
        return { allowed: false, resetAt: entry.resetAt };
    }

    entry.count++;
    return { allowed: true, remaining: limit - entry.count };
}
