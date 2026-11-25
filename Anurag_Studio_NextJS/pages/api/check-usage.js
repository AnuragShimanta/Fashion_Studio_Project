import { requireUser } from '../../lib/auth';
import { getUsage } from '../../lib/usage';
import log from '../../lib/logger';

// Read-only quota status for the signed-in user (used to drive the studio UI).
// Identity comes from the verified Supabase access token, never the request body.
// Usage is counted server-side by /api/generate-narrative, not here.
export default async function handler(req, res) {
    if (req.method !== 'POST' && req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const user = await requireUser(req, res);
    if (!user) return;

    try {
        const usage = await getUsage(user);
        return res.status(200).json(usage);
    } catch (error) {
        log.error('check-usage failed', { error: error.message });
        return res.status(503).json({ error: 'usage_unavailable', message: 'Could not check your usage. Please try again.' });
    }
}
