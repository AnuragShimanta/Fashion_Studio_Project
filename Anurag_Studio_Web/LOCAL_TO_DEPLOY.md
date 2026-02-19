# From Local to GitHub to Vercel — Deployment Guide

## Overview

```
Your Machine  →  GitHub (code storage)  →  Vercel (live website)
```

Every time you push code to GitHub, Vercel automatically redeploys your site.
No manual steps needed after the first setup.

---

## Part 1 — GitHub Setup

### Step 1 — Create a GitHub Account

If you don't have one: [github.com/signup](https://github.com/signup)

---

### Step 2 — Create a New Repository

1. Go to [github.com/new](https://github.com/new)
2. Fill in:
   - **Repository name:** `anurag-design-studio`
   - **Visibility:** Private (recommended — your API keys structure is here)
   - **Do NOT** tick "Add a README" or "Add .gitignore" — you already have them
3. Click **Create repository**
4. GitHub shows you a page with commands — keep it open

---

### Step 3 — Initialize Git in Your Project

Open a terminal in `Anurag_Studio_Web/` and run these one by one:

```bash
git init
```

```bash
git add .
```

```bash
git status
```

> Look at the output of `git status`. You should NOT see `.env` or `node_modules` listed.
> If you do see them, stop — your `.gitignore` is not working. Fix it before continuing.

```bash
git commit -m "Initial commit — Anurag's Design Studio"
```

---

### Step 4 — Connect to GitHub and Push

Copy the two commands from the GitHub page you kept open. They look like this:

```bash
git remote add origin https://github.com/YOUR_USERNAME/anurag-design-studio.git
git branch -M main
git push -u origin main
```

After pushing, refresh your GitHub repo page — all your files should appear there.

---

### Step 5 — Verify .env Was Not Pushed

On GitHub, click through your files. You should see:
- `index.html` — yes
- `app.js` — yes
- `server.js` — yes
- `.env.example` — yes
- `.env` — **NO. This must not be here.**
- `node_modules/` — **NO. This must not be here.**

If `.env` is on GitHub, your secrets are public. Delete the repo and start again, rotating your API keys first.

---

## Part 2 — Vercel Deployment

### Step 1 — Create a Vercel Account

Go to [vercel.com](https://vercel.com) and sign up with your **GitHub account**.
This links them together automatically.

---

### Step 2 — Import Your Project

1. On the Vercel dashboard, click **Add New → Project**
2. Find `anurag-design-studio` in the list and click **Import**
3. Vercel detects it as a Node.js project automatically

---

### Step 3 — Add Environment Variables

Before clicking Deploy, expand **Environment Variables** and add each one:

| Name | Value |
|---|---|
| `GOOGLE_API_KEY` | Your Gemini API key |
| `GEMINI_MODEL` | `gemini-2.5-flash` |
| `ACTIVE_API` | `gemini` |
| `SUPABASE_URL` | `https://poejnfdpkgeyleawecm.supabase.co` |
| `SUPABASE_SERVICE_KEY` | Your Supabase service role key |

Click **Add** after each one. Do not leave any blank.

---

### Step 4 — Deploy

Click **Deploy**.

Vercel builds and deploys in about 30 seconds.

You get a live URL like:
```
https://anurag-design-studio.vercel.app
```

Share this link — the studio is now live on the internet.

---

## Part 3 — Updating Your Site

Every time you make a change to your code:

**1. Save your files**

**2. Run these three commands:**

```bash
git add .
git commit -m "Brief description of what you changed"
git push
```

**3. Vercel auto-deploys** within 30 seconds. No manual action needed.

---

## Part 4 — Custom Domain (Optional)

If you want `studio.yourname.com` instead of `anurag-design-studio.vercel.app`:

1. Buy a domain from [Namecheap](https://namecheap.com) or [Cloudflare](https://cloudflare.com)
2. In Vercel → Your Project → **Settings → Domains**
3. Click **Add Domain** and type your domain name
4. Vercel shows you DNS records to add
5. Go to your domain registrar and add those DNS records
6. Wait up to 48 hours for DNS to propagate (usually under 1 hour)

---

## Troubleshooting Vercel Deployments

### Build fails immediately
Check the **Build Logs** in Vercel. Most common cause: a typo in `package.json` or a missing dependency.

### App loads but API calls fail (generation not working)
Your environment variables are missing or wrong. Go to:
Vercel → Project → **Settings → Environment Variables** and verify all 5 are set correctly.

After updating env vars, you must **Redeploy**:
Vercel → Project → **Deployments** → click the three dots → **Redeploy**

### Supabase not saving sessions
Check that `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` are set in Vercel env vars — not just in your local `.env`.

### `404 Not Found` on page refresh
This is handled by `vercel.json` already. If it happens, check that `vercel.json` was committed and pushed to GitHub.

### `Function timeout` errors
Vercel free tier has a 10-second function timeout. The Gemini API sometimes takes longer. If this happens consistently, add this to `vercel.json`:

```json
{
  "functions": {
    "server.js": {
      "maxDuration": 30
    }
  }
}
```

---

## Reference — All Commands

```bash
# First time only
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git branch -M main
git push -u origin main

# Every update after that
git add .
git commit -m "What I changed"
git push

# Check what will be committed (always run before committing)
git status

# See commit history
git log --oneline -10
```

---

## Security Checklist Before Going Public

- `.env` is in `.gitignore` and was never committed
- `node_modules/` is in `.gitignore`
- All API keys are in Vercel Environment Variables, not hardcoded in any `.js` file
- Your GitHub repo is set to **Private**
- Supabase RLS is enabled on both tables
