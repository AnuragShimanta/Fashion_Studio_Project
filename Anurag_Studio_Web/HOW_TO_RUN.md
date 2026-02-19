# Running Anurag's Design Studio Locally

## Prerequisites

Before you start, make sure you have these installed:

| Tool | Minimum Version | Check |
|---|---|---|
| Node.js | 18.x or higher | `node --version` |
| npm | 9.x or higher | `npm --version` |
| Git | Any recent version | `git --version` |

Download Node.js from [nodejs.org](https://nodejs.org) if you don't have it.

---

## First-Time Setup

Do this once when you first clone or download the project.

**1. Install dependencies**

```bash
cd Anurag_Studio_Web
npm install
```

**2. Set up your environment file**

Copy the example env file and fill in your keys:

```bash
copy .env.example .env
```

Then open `.env` and make sure these values are set:

```env
GOOGLE_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-2.5-flash
ACTIVE_API=gemini

SUPABASE_URL=https://poejnfdpkgeyleawecm.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
```

**3. Set up the Supabase database**

Run the SQL in `SUPABASE_SETUP.md` inside your Supabase SQL Editor.
Only needs to be done once.

---

## Running the App

Every time you want to start the studio:

```bash
npm start
```

Then open your browser and go to:

```
http://localhost:3000
```

You should see the studio load. The terminal will show:

```
Server running on http://localhost:3000
Gemini API: Configured
Supabase: Connected
```

---

## Development Mode (Auto-Restart)

If you are editing code and want the server to restart automatically on file changes:

```bash
npm run dev
```

This uses `nodemon` — the server restarts every time you save a file.

---

## Stopping the Server

Press `Ctrl + C` in the terminal.

---

## Checking Everything Works

| Check | What to look for |
|---|---|
| App loads | `http://localhost:3000` shows the studio UI |
| API works | Type keywords and click Magic Generate — cards appear |
| Supabase works | Export a PDF, fill the form, check Supabase Table Editor for a new row |
| PDF downloads | File named `ThemeName_Techpack.pdf` downloads to your Downloads folder |

---

## Common Errors

### `Error: GOOGLE_API_KEY is not set`
Your `.env` file is missing or the key is wrong. Open `.env` and check `GOOGLE_API_KEY`.

### `Cannot find module 'express'`
You haven't installed dependencies. Run `npm install`.

### `Port 3000 is already in use`
Something else is using port 3000. Either:
- Stop the other process, or
- Change `PORT=3001` in your `.env` and visit `http://localhost:3001`

### `Supabase: Not configured`
Your `SUPABASE_URL` or `SUPABASE_SERVICE_KEY` in `.env` still has the placeholder values. Update them with your real keys from the Supabase dashboard.

### `Generation failed — using sample data`
Your Gemini API key has expired, hit a rate limit, or is invalid. Check `GOOGLE_API_KEY` in `.env`.

---

## Project Structure

```
Anurag_Studio_Web/
├── index.html          — Main app UI
├── app.js              — All frontend logic (generation, PDF, modals)
├── style.css           — All styling
├── server.js           — Express backend (API calls, Supabase saving)
├── package.json        — Dependencies and scripts
├── vercel.json         — Vercel deployment config
├── .env                — Your secret keys (never commit this)
├── .env.example        — Template for .env (safe to commit)
├── .gitignore          — Files excluded from Git
├── SUPABASE_SETUP.md   — Supabase SQL and setup instructions
├── LOCAL_TO_DEPLOY.md  — Git and Vercel deployment guide
└── node_modules/       — Installed packages (never commit this)
```
