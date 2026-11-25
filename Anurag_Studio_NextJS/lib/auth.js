// Server-side identity for API routes.
//
// The browser sends its Supabase access token as `Authorization: Bearer <token>`.
// We verify it with Supabase and take the user's id and email from the verified
// token only. Anything the client puts in the request body about who it is
// (user_id, user_email, tier) is never trusted.

import { getSupabase } from './supabase';

const STUDIO_EMAILS = (process.env.STUDIO_EMAILS || process.env.STUDIO_EMAIL || '')
    .toLowerCase()
    .split(',')
    .map(e => e.trim())
    .filter(Boolean);

export async function getAuthedUser(req) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (!token) return null;

    const db = getSupabase();
    if (!db) return null;

    const { data, error } = await db.auth.getUser(token);
    if (error || !data?.user) return null;

    return { id: data.user.id, email: (data.user.email || '').toLowerCase() };
}

/** Returns the verified user, or sends 401 and returns null. */
export async function requireUser(req, res) {
    const user = await getAuthedUser(req);
    if (!user) {
        res.status(401).json({ error: 'unauthorized', message: 'Please sign in to use the studio.' });
        return null;
    }
    return user;
}

export function isStudioUser(user) {
    return !!user?.email && STUDIO_EMAILS.includes(user.email);
}
