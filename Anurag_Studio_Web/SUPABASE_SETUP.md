# Supabase Integration — Anurag's Design Studio

## What Gets Saved

| Data | Table | When |
|---|---|---|
| User info (name, email, phone) | `user_sessions` | On PDF export |
| Full generated collection (JSON) | `user_sessions` | On PDF export |
| Keywords used | `user_sessions` | On PDF export |
| API errors from server | `error_logs` | On any server error |

---

## Step 1 — Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in
2. Click **New Project**
3. Name it: `anurag-design-studio`
4. Choose a region close to your users (e.g. South Asia → Singapore)
5. Set a strong database password and save it
6. Wait for it to provision (~1 min)

---

## Step 2 — Create Tables

Go to **SQL Editor** in your Supabase dashboard and run the following:

### Table 1: `user_sessions`

```sql
CREATE TABLE user_sessions (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT,
  keywords      TEXT,
  theme_name    TEXT,
  collection    JSONB,
  pdf_exported  BOOLEAN DEFAULT TRUE,
  ip_address    TEXT,
  user_agent    TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Index for quick email lookups (rate limiting)
CREATE INDEX idx_user_sessions_email ON user_sessions(email);
CREATE INDEX idx_user_sessions_ip ON user_sessions(ip_address);
CREATE INDEX idx_user_sessions_created ON user_sessions(created_at);
```

### Table 2: `error_logs`

```sql
CREATE TABLE error_logs (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  error_type   TEXT,
  error_message TEXT,
  endpoint     TEXT,
  request_body JSONB,
  ip_address   TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Step 3 — Row Level Security (RLS)

Since this is a server-side only integration (your Node backend writes to Supabase using the service role key), you should:

1. **Enable RLS** on both tables (Supabase does this by default)
2. **Add a policy** that allows the service role to do everything (it bypasses RLS anyway, but good practice)

```sql
-- user_sessions: server can insert, no public reads
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;

-- error_logs: server can insert, no public reads
ALTER TABLE error_logs ENABLE ROW LEVEL SECURITY;
```

No public policies needed — only the service role key (used by your Node backend) can access these tables.

---

## Step 4 — Get Your Keys

In Supabase dashboard go to **Settings → API**:

| Key | Where to find it | Use |
|---|---|---|
| `Project URL` | Settings → API → Project URL | `SUPABASE_URL` |
| `anon / public` key | Settings → API → Project API Keys | Not needed (server only) |
| `service_role` key | Settings → API → Project API Keys | `SUPABASE_SERVICE_KEY` ⚠️ Keep secret! |

---

## Step 5 — Update Your `.env` File

Add these lines to `Anurag_Studio_Web/.env`:

```env
# Supabase
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...your-service-key
```

---

## Step 6 — Install Supabase SDK

In the `Anurag_Studio_Web` directory, run:

```bash
npm install @supabase/supabase-js
```

Then restart the server:

```bash
npm start
```

---

## Step 7 — Verify It Works

1. Open your app and generate a collection
2. Click **Export to PDF**
3. Fill in your name, email, phone and click **Download PDF**
4. Go to Supabase dashboard → **Table Editor → user_sessions**
5. You should see your session row with the full collection JSON

---

## Rate Limiting Rules (Built-in)

The backend enforces:
- **Max 5 PDF exports per email per day**
- **Max 10 PDF exports per IP per hour**

If exceeded, the user sees an error and no PDF is generated.

---

## Viewing Data in Supabase

### See all exports today:
```sql
SELECT name, email, phone, keywords, theme_name, created_at
FROM user_sessions
WHERE created_at > NOW() - INTERVAL '24 hours'
ORDER BY created_at DESC;
```

### See all errors:
```sql
SELECT error_type, error_message, endpoint, created_at
FROM error_logs
ORDER BY created_at DESC
LIMIT 50;
```

### Usage by email:
```sql
SELECT email, COUNT(*) as exports
FROM user_sessions
GROUP BY email
ORDER BY exports DESC;
```

---

## Security Notes

- The `SUPABASE_SERVICE_KEY` is **never exposed to the browser** — it lives only in your `.env` and is used server-side
- All writes go through your Express backend which validates inputs first
- IP addresses are logged for abuse detection
- The `collection` column stores the full generated design as JSON for future analytics
