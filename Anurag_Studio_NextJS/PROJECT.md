# Anurag's Design Studio — Project Documentation

---

## Vision

This is a personal design instrument, not a consumer product. The purpose is to eliminate the repetitive, time-consuming documentation work that sits between an idea and an actual design session — so the creative mind can stay in the ideas.

A designer types a keyword or mood. In seconds the tool returns a complete **collection brief**: a theme, a deep narrative, six technical outfit cards with Pantone codes and fabric specs, and three AI image prompts per outfit (croquis, flat, pattern map). Everything is editable. The whole thing exports as a formatted PDF techpack.

**The intended feeling** is closer to a high-end studio tool than a consumer AI toy — precise, minimal, editorial. Black, white, yellow. No emoji. No "magic". Language a fashion director or technical designer would actually use.

**Long-term direction:** The brief generation and techpack documentation is the foundation. The natural next layer is image generation integration (pipe the sketch prompts directly to Midjourney or DALL-E), followed by collection history and team sharing. Eventually this could be a proper studio workflow platform — but only after the core tool is as tight as it can be.

---

## What Is Currently Available

### Core Generation Flow

1. **Enter a keyword or mood** — any aesthetic, occasion, season, culture, or mood. Examples: `Gothic Monsoon`, `Cyberpunk Heritage`, `Mughal Solarpunk`, `Arctic Decay`, `Eid Luminance`.

2. **Generate Collection** — calls Gemini to produce, in a single session:
   - A **collection theme name** (2–4 words, poetic, not generic)
   - A **400-word deep story** across three sections:
     - *The Atmosphere* — sensory, visual setting of the collection
     - *The Protagonist* — who this collection is for, with specificity
     - *The Design Philosophy* — how silhouette, material, and construction serve the concept
   - **6 technical outfit cards** (see below)

3. **Results are fully editable** before export. Every field — theme name, narrative sections, dress names, colors, fabric specs — can be typed over directly.

4. **Export to PDF** — gated behind a name/email/phone form. Produces a formatted techpack PDF via jsPDF.

### Outfit Cards (×6)

Each card contains:

| Field | Detail |
|---|---|
| **Dress Name** | Poetic, evocative (e.g. "The Mourning Veil") |
| **Pantone TCX Color** | Name, hex code, Pantone TCX code, live color swatch |
| **Silhouette** | Technical description using real fashion terminology |
| **Fabric** | Material with texture description |
| **Weight** | GSM for most fabrics; oz for denim, canvas, selvedge |
| **Hardware & Closures** | Specific material, finish, and type |

Every field has a `↻` button that calls Gemini to redraft that single field in context — matching the collection aesthetic and current outfit data.

### Sketch Prompts (3 per outfit)

Accessed via the **Sketch Prompts** button on each card. Three prompt types:

| Prompt | Purpose |
|---|---|
| **Color Flat (Croquis)** | Full-color fashion illustration on a figure, head to toe |
| **B&W Technical Flat** | Clean line drawing, front + back, no figure, all construction details |
| **2D Pattern Map** | All pattern pieces with correct shapes, grain lines, notches, fold lines |

The Pattern Map prompt includes specific geometric shape descriptions per piece (sleeve cap = tall convex dome, front bodice = inward neckline curve + concave armhole, etc.) so AI image generators can produce recognizable technical patterns.

All three prompts can be copied individually or all at once.

### Loading & Error States

- Loading overlay with four editorial step labels: *Defining Theme*, *Drafting Narrative*, *Designing Outfits*, *Composing Cards*
- Inline keyword validation (no alert dialogs)
- Inline amber generation error banner (dismissable) if AI fails
- Silent fallback to hardcoded collection data if all APIs fail
- AbortController cancels in-flight requests if user generates again

### Rate Limiting

All AI endpoints are rate limited by IP (in-memory, resets on server restart):

| Endpoint | Limit |
|---|---|
| `POST /api/generate-narrative` | 30 requests / IP / hour |
| `POST /api/generate-outfits` | 30 requests / IP / hour |
| `POST /api/regenerate-field` | 60 requests / IP / hour |
| `POST /api/save-session` | 5 exports / email / day, 10 / IP / hour |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (Pages Router) |
| Styling | Tailwind CSS v3 (npm, not CDN) + custom `style.css` |
| Client Logic | Vanilla JS (`public/app.js`) |
| AI | Google Gemini via `@google/generative-ai` |
| Database | Supabase (PostgreSQL) — user sessions + error logs |
| PDF | jsPDF 2.5.1 (CDN via `_document.js`) |
| Fonts | Google Fonts — Inter + JetBrains Mono |
| Hosting | Vercel |

**Architecture note:** React is used as a static HTML shell only. All interactive logic lives in `public/app.js` (vanilla JS). `reactStrictMode` is disabled in `next.config.js` to prevent the vanilla script from double-running. This is a deliberate trade-off — see IMPROVE-07 for the long-term path.

---

## Project Structure

```
Anurag_Studio_NextJS/
│
├── pages/
│   ├── _document.js          # Global HTML shell — fonts, jsPDF CDN, custom stylesheet
│   ├── _app.js               # Imports styles/globals.css for Tailwind
│   ├── index.js              # Single-page React shell (static HTML, loads app.js)
│   └── api/
│       ├── health.js         # GET  — status check
│       ├── generate-narrative.js   # POST — Gemini: theme name + 3-section story
│       ├── generate-outfits.js     # POST — Gemini: 6 outfit objects
│       ├── regenerate-field.js     # POST — Gemini: single field redraft
│       └── save-session.js   # POST — validates, rate limits, saves to Supabase
│
├── lib/
│   ├── supabase.js           # Supabase client + logError() helper
│   ├── logger.js             # Structured logger (info / warn / error / debug)
│   └── rateLimit.js          # In-memory IP rate limiter
│
├── styles/
│   └── globals.css           # @tailwind base/components/utilities
│
├── public/
│   ├── app.js                # All client-side logic (~1500 lines)
│   └── style.css             # Design system on top of Tailwind
│
├── tailwind.config.js        # Content paths include public/app.js
├── postcss.config.js
├── next.config.js
├── package.json
└── .env                      # Local environment variables (not committed)
```

---

## API Reference

### `GET /api/health`
```json
{ "status": "ok", "apiConfigured": true, "supabaseConnected": true }
```

### `POST /api/generate-narrative`
**Request:** `{ "keywords": "Gothic Monsoon" }`
**Response:** `{ "themeName": "...", "atmosphere": "...", "protagonist": "...", "philosophy": "..." }`

### `POST /api/generate-outfits`
**Request:** `{ "keywords": "Gothic Monsoon", "themeName": "Gothic Renaissance", "count": 6 }`
**Response:** Array of 6 outfit objects with `name`, `color { name, hex, tcx }`, `silhouette`, `fabric`, `weight`, `hardware`

### `POST /api/regenerate-field`
**Request:** `{ "field": "color", "keywords": "...", "themeName": "...", "currentOutfit": { ... } }`
**Valid fields:** `name` · `color` · `silhouette` · `fabric` · `hardware`
**Response:** Field-specific object. For `color`: `{ name, hex, tcx }`. For `fabric`: `{ fabric, weight }`. Others: single-key object.

### `POST /api/save-session`
**Request:** `{ "name", "email", "phone", "keywords", "themeName", "collection" }`
**Response (success):** `{ "success": true, "message": "Session saved. Your PDF is ready." }`
**Response (rate limited):** `{ "error": "Rate limit exceeded", "message": "..." }`

---

## Environment Variables

```env
# Google Gemini AI
GOOGLE_API_KEY=your_google_ai_api_key
GEMINI_MODEL=gemini-3.6-flash            # optional, tried first
GEMINI_FALLBACK_MODEL=gemini-3.5-flash   # optional, tried second
# lib/gemini.js then falls back to its built-in defaults (gemini-3.6-flash, gemini-3.5-flash).
# 503/429/500 retries the same model once; 404 (retired model) skips to the next one.

# Supabase
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=your_service_role_key
```

**Supabase schema:**

```sql
CREATE TABLE user_sessions (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text,
  email       text,
  phone       text,
  keywords    text,
  theme_name  text,
  collection  jsonb,
  pdf_exported boolean DEFAULT false,
  ip_address  text,
  user_agent  text,
  created_at  timestamptz DEFAULT now()
);

CREATE TABLE error_logs (
  id            uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  error_type    text,
  error_message text,
  endpoint      text,
  request_body  jsonb,
  ip_address    text,
  created_at    timestamptz DEFAULT now()
);
```

---

## Local Development

```bash
npm install
npm run dev         # → http://localhost:3000
npm run build       # Production build
```

---

## Session Changelog

### Session 0 — Initial Next.js Migration

The project was migrated from a vanilla Express + static HTML app to Next.js 14. Basic architecture established: Pages Router, `public/app.js` for all client logic loaded via `<Script strategy="afterInteractive">`, three API routes for Gemini and Supabase, `_document.js` as the HTML shell. Deployed to Vercel.

---

### Session 1 — Bug Fixes + Core Improvements

**BUG-01 — Hardcoded localhost URLs (Critical)**
`public/app.js` was calling `http://localhost:3000/api/generate-narrative` and `http://localhost:3000/api/generate-outfits`. In production on Vercel, these hit a non-existent localhost, silently failed, and fell back to hardcoded content — meaning Gemini never ran in production. Fixed to relative paths `/api/generate-narrative` and `/api/generate-outfits`.

**BUG-02 — Duplicate event listeners on outfit cards**
The `.generate-prompt-btn` click listener was registered twice inside `renderOutfits()`. Every card click fired `generateSketchPrompt()` twice. Removed the duplicate block.

**BUG-03 — Stacking listeners on re-generation**
The theme name and narrative `input` listeners were registered inside the `magicBtn` click handler. After 3 generates, each keystroke fired the handler 3× — after 10, 10×. Moved all four listeners to top-level, registered once on page load.

**BUG-04 — Fabric weight hardcoded to `'350 GSM'` for all AI outfits**
The outfit transform in `app.js` discarded Gemini's fabric weight and replaced it with a constant `'350 GSM'`. Denim industry weight is measured in oz, not GSM. Fixed the Gemini prompt in `generate-outfits.js` to request a `weight` field with explicit rules (oz for denim/canvas/selvedge, GSM for all other fabrics). Updated `app.js` to use `outfit.weight || outfit.gsm || '350 GSM'`.

**BUG-05 — False alarm**
`logger.js` was initially flagged as misplaced. Investigation confirmed it was always correctly in `lib/`. No change needed.

**BUG-06 — No rate limiting on AI endpoints**
`/api/generate-narrative` and `/api/generate-outfits` had no protection — anyone could loop-call them and exhaust the Google API quota. Created `lib/rateLimit.js` (in-memory Map-based limiter with 15-minute cleanup interval). Applied to all three AI endpoints.

**IMPROVE-01 — Regen buttons call Gemini**
All five `↻` regen buttons (`name`, `color`, `silhouette`, `fabric`, `hardware`) previously picked from hardcoded local arrays. Created `/api/regenerate-field` with a `buildPrompt(field, context)` function that writes focused, field-specific prompts with full collection context. Added shared `callRegenAPI()` helper with `—` loading state and button disable/re-enable. All five regen functions are now async and call Gemini first, with local fallback on failure.

**IMPROVE-02 — Theme name AI-generated**
The theme name was previously generated client-side by a 100+ line keyword `if/else` matcher. For novel inputs like `"Mughal Cyberpunk"` or `"Ricky Goth"` the output was weak. Updated `generate-narrative.js` prompt to return `{ themeName, atmosphere, protagonist, philosophy }` in a single Gemini call. The client now uses `narrativeResult.themeName`, with the local keyword matcher as fallback only.

**IMPROVE-03 — Replaced `alert()` with inline UI**
Two `alert()` calls were removed. Added:
- `#keyword-error` — inline red text below the keyword input
- `#generation-error` — amber dismissable banner above results
- `showKeywordError()`, `hideKeywordError()`, `showGenerationError()` helpers in `app.js`

**IMPROVE-04 — AbortController for overlapping requests**
Added `let currentAbortController = null`. On each new generate click, the previous controller is aborted before starting. `AbortError` is caught silently and loading/button state is reset cleanly.

**Pattern Map prompt rewrite**
The original prompt produced unusable AI image output. Rewrote it with specific shape descriptions per pattern piece: Front Bodice (inward neckline curve, concave armhole), Back Bodice (shallower neckline), Sleeve (tall convex dome = sleeve cap), grain lines (double-headed arrow through center), triangular notches at seam edges. A dressmaker or AI image generator can now identify each piece by shape alone.

---

### Session 2 — Design System + Tailwind Migration + Refactoring

**IMPROVE-06 — Tailwind moved from CDN to npm**
Installed `tailwindcss@3`, `postcss`, `autoprefixer` as devDependencies. Created `tailwind.config.js` (content paths include `public/app.js` for template string class scanning), `postcss.config.js`, `styles/globals.css` with `@tailwind` directives, and `pages/_app.js` importing that stylesheet. Removed the `<script src="https://cdn.tailwindcss.com" />` CDN tag from `_document.js`. Build confirmed passing.

**UI Design System — Black / White / Yellow**
Rewrote `public/style.css` with a consistent design language:
- CSS custom properties: `--yellow: #facc15`, `--yellow-dim: #ca8a04`
- `.btn-primary` — white background, yellow on hover
- `.btn-ghost` — transparent with zinc border, yellow border/text on hover
- `.btn-regen` — tiny mono, yellow on hover
- `.btn-card-cta` — yellow background, black text
- Loading ring spinner: yellow
- Active loading step: yellow text
- View mode toggle active state: yellow (was white)
- Input focus border: yellow
- Text selection highlight: yellow
- Scrollbar thumb hover: yellow-dim
- Keyword tooltip title: yellow

Updated all primary button hover classes in `index.js` and `app.js` from `hover:bg-zinc-200` to `hover:bg-yellow-400`. Card CTA button changed to `bg-yellow-400 hover:bg-yellow-300`.

**IMPROVE-10 — `detectAesthetic()` utility**
Added `detectAesthetic(keywords)` returning `'gothic' | 'cyber' | 'arctic' | 'default'`. Refactored `generateFallbackNarrative()` and `generateFallbackOutfits()` to use it — removing six duplicated `keywords.toLowerCase().includes()` chains across those two functions.

**Removed all emoji from UI**
Audited every button label, loading text, and status indicator. Changes:

| Before | After | Rationale |
|---|---|---|
| `✨ Magic Generate` | `Generate Collection` | Precise studio language |
| `🔄 Regen` | `↻` | Unicode rotation symbol, no emoji |
| `⏳` (loading state) | `—` | Em dash — typographically editorial |
| `✨ View Design Prompt` | `Sketch Prompts` | Industry-standard term |
| `⬡ Building Theme` | `Defining Theme` | Designers define, not build |
| `⬡ Writing Narrative` | `Drafting Narrative` | Designers draft |
| `⬡ Rendering Cards` | `Composing Cards` | Editorial register |
| `Anurag's AI is working...` | `Processing collection brief` | Collection brief is the correct fashion industry term |

---

## Remaining Backlog

| ID | Description | Priority |
|---|---|---|
| IMPROVE-05 | Stop sending full collection JSON to `save-session` — save metadata only | Medium |
| IMPROVE-07 | Convert `app.js` to React components with `useState`/`useReducer` | High (refactor) |
| IMPROVE-08 | Keyboard accessibility — Escape closes modals, `aria-pressed` on toggles | Medium |

---

## Future Direction

| Idea | Notes |
|---|---|
| **Direct AI image generation** | Pipe sketch prompts into Midjourney / DALL-E via API — the prompts are already formatted for this |
| **Save & load collections** | Return to a previous techpack via short link or local storage |
| **Multiple collection sizes** | 4, 6, or 8 outfit cards per collection |
| **Mood board upload** | Accept a reference image, use Gemini Vision to extract keywords |
| **Team sharing** | Shareable read-only link for collaborators |
| **Collection history** | Sidebar of the last N generated collections in the session |
| **Custom branding on PDF** | Studio logo or watermark on the techpack cover |
| **React migration** | Convert `app.js` to components — prerequisite for most of the above |

---

*Last updated: February 2026*

---

## Database setup (required)

Run `supabase/migrations/001_core_tables_and_security.sql` once in the Supabase SQL Editor before deploying.
It creates `generation_usage`, `rate_limits`, `user_sessions` and `error_logs`, the atomic
`claim_generation` / `release_generation` / `hit_rate_limit` functions, and turns on row-level
security (including owner-only policies on `saved_collections`). It is safe to re-run.
Without it, free-tier generation fails closed with "Could not check your usage".
