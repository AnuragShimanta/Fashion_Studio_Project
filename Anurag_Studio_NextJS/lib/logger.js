// Shared logger — used by all API routes
const ENV = process.env.NODE_ENV || 'development';

const log = {
    _fmt(level, msg, meta = {}) {
        const ts = new Date().toISOString();
        const metaStr = Object.keys(meta).length ? ' ' + JSON.stringify(meta) : '';
        return `[${ts}] [${level.padEnd(5)}] ${msg}${metaStr}`;
    },
    info(msg, meta = {}) { console.log(log._fmt('INFO', msg, meta)); },
    warn(msg, meta = {}) { console.warn(log._fmt('WARN', msg, meta)); },
    error(msg, meta = {}) { console.error(log._fmt('ERROR', msg, meta)); },
    debug(msg, meta = {}) { if (ENV !== 'production') console.log(log._fmt('DEBUG', msg, meta)); }
};

module.exports = log;
