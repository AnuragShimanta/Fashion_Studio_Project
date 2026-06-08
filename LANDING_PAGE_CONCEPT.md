# Anurag's Design Studio — SaaS Landing Page Concept

> **Design Law:** The theme from `Anurag_Studio_NextJS` is locked and will never change.
> All new pages must use the exact same CSS custom properties, fonts, and visual grammar.

---

## 1. The Locked Design System (Do Not Touch)

These are pulled verbatim from `Anurag_Studio_NextJS/public/style.css` v2.0
and will be inherited by every new page — landing, signup, login, dashboard.

### Color Tokens

| Variable | Value | Usage |
|---|---|---|
| `--bg-void` | `#04040a` | Page background |
| `--bg-deep` | `#080810` | Section backgrounds |
| `--bg-dark` | `#0d0d18` | Modal / card backgrounds |
| `--bg-card` | `#111120` | Elevated card surfaces |
| `--bg-glass` | `rgba(255,255,255,0.03)` | Glassmorphism surfaces |
| `--border-dim` | `rgba(255,255,255,0.06)` | Subtle borders |
| `--border-med` | `rgba(255,255,255,0.10)` | Medium borders |
| `--border-bright` | `rgba(255,255,255,0.18)` | Hover / active borders |
| `--accent-rose` | `#e879a0` | Primary accent, CTAs, eyebrow labels |
| `--accent-gold` | `#c9a96e` | Secondary accent |
| `--accent-violet` | `#a78bfa` | Tertiary accent |
| `--text-white` | `#f8f8ff` | Primary text |
| `--text-soft` | `#a8a8c0` | Body text |
| `--text-muted` | `#5a5a78` | Labels, captions |
| `--text-dim` | `#2e2e48` | Placeholder text |
| `--grad-accent` | `linear-gradient(135deg, #e879a0 0%, #a78bfa 50%, #c9a96e 100%)` | Hero `<em>` text, primary buttons |
| `--grad-subtle` | Same 3 colors at 15% opacity | Card hover overlays |
| `--shadow-glow` | `0 0 40px rgba(232,121,160,0.08)` | Ambient rose glow |
| `--shadow-card` | `0 8px 32px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.4)` | Card depth |
| `--radius-sm` | `6px` | Buttons, small elements |
| `--radius-md` | `12px` | Inputs, containers |
| `--radius-lg` | `20px` | Cards, modals |
| `--transition` | `all 0.3s cubic-bezier(0.4,0,0.2,1)` | All hover/state transitions |

### Typography

| Font | Weights | Role |
|---|---|---|
| **Cormorant Garamond** | 300, 400, 600 (+ italic variants) | Hero headlines, collection titles, modal titles |
| **Inter** | 300, 400, 500, 600, 700, 900 | Body copy, UI text, nav links |
| **JetBrains Mono** | 400, 600 | Section labels, badges, buttons, tags, captions |

### Micro-animation Vocabulary (preserved exactly)

| Name | Effect | Used On |
|---|---|---|
| `pulseDot` | opacity + scale pulse, 2–3s loop | Logo mark, status badges |
| `shimmer` | left-to-right white sweep | Primary CTA buttons |
| `fadeUp` | `opacity 0→1` + `translateY(30px→0)` | Page content reveal |
| `cardSlide` | staggered `translateY(40px→0)` | Cards entering viewport |
| `slideModal` | `scale(0.98→1)` + `translateY(20px→0)` | Modals opening |
| `spin` | 360° with cubic-bezier bounce | Loading ring |
| `dots` | animated `...` via content steps | Loading text |

### Ambient Background Orbs (body pseudo-elements — fixed)

```css
body::before { /* rose orb — top right */
  background: radial-gradient(circle, rgba(232,121,160,0.04) 0%, transparent 70%);
}
body::after { /* violet orb — bottom left */
  background: radial-gradient(circle, rgba(167,139,250,0.04) 0%, transparent 70%);
}
```

These must appear on every page.

### Layout Rules

- Container max-width: `1320px`, horizontally centered, `padding: 0 32px`
- Sticky header: `height: 64px`, `backdrop-filter: blur(20px)`, `background: rgba(4,4,10,0.85)`, `border-bottom: 1px solid var(--border-dim)`
- Scrollbar: `width: 6px`, track = `--bg-void`, thumb = `--border-med`
- Text selection: `background: rgba(232,121,160,0.3)`

---

## 2. What This SaaS Is

**Anurag's Design Studio** is a personal AI-powered fashion collection tool.
Adding a landing page with auth turns it into a proper SaaS product where users can:

1. **Discover** the tool (public landing page)
2. **Sign up / Log in** to create an account
3. **Use the Studio** — AI-generate collection briefs and techpacks
4. **Save & reload** generated collection themes to a personal library

This is **not a rebrand**. The landing page is a front door to the same studio,
in the same exact visual language.

---

## 3. Site Structure

```
/                  ← Landing page (public)
/signup            ← Create account
/login             ← Log in
/studio            ← The existing app (auth-gated)
/collections       ← Saved collection library (auth-gated)
```

---

## 4. Page-by-Page Breakdown

### Page 1 — Landing (`/`)

#### Header (sticky)
- **Left:** `● ANURAG'S STUDIO` logo mark + `Personal Design Assistant` badge — identical to the app header
- **Right:** `Log In` ghost button + `✦ Start for Free` gradient CTA button

#### Hero Section
- **Eyebrow:** JetBrains Mono · `PERSONAL DESIGN ASSISTANT` with flanking `——` lines
- **Headline** (Cormorant Garamond, weight 300, `clamp(48px, 7vw, 96px)`):
  ```
  Your Fashion Studio,
  Always Ready
  ```
  The word *"Fashion"* wrapped in `<em>` → gradient text (rose → violet → gold)
- **Subheadline:** 14px Inter, `--text-muted`, max-width 440px — one-liner describing the tool
- **Two CTAs:**
  - `✦ Get Started — It's Free` → gradient button with shimmer → `/signup`
  - `See It Work →` → ghost button → smooth-scroll to features

#### How It Works (3-column cards)
Section label: `HOW IT WORKS` in JetBrains Mono with trailing line

Three `.technical-card` cards (bg-card, border-dim, hover lift + subtle gradient overlay):

| # | Icon | Title | Description |
|---|---|---|---|
| 01 | ✦ | Enter a Theme | Type any mood, aesthetic, occasion, or culture |
| 02 | ✦ | Generate a Collection | AI writes a deep narrative + 6 Pantone-coded outfits |
| 03 | ✦ | Export Your Techpack | Download a formatted PDF with one click |

#### Feature Highlights (alternating text + preview)
Three rows, each with a mock UI preview panel on one side and editorial copy on the other:

**Row 1 — The Narrative Engine**
> "Three editorial chapters — The Atmosphere, The Protagonist, The Design Philosophy."
Preview: narrative textarea UI blocks

**Row 2 — Technical Garment Cards**
> "Six fully-specified outfits. Pantone TCX codes, fabric weight in GSM or oz, silhouette, hardware, and 3 AI sketch prompts each."
Preview: a single outfit card with color swatch strip

**Row 3 — Save Your Collections** *(new feature)*
> "Every collection you generate is saved to your library. Return, edit, and re-export any time."
Preview: a mini-grid of saved theme tiles

#### Pull Quote
Cormorant Garamond italic, centered:
> *"The first tool that thinks in fashion terms, not tech terms."*
> `— DESIGNER, DHAKA`

#### Final CTA Banner
- Large Cormorant Garamond headline: *"Start Designing Today"*
- Gradient primary button, centered, full shimmer effect
- Muted caption: `No credit card required.`

#### Footer
- Left: logo + tagline
- Right: `Privacy · Terms · GitHub` in JetBrains Mono 9px
- `border-top: 1px solid var(--border-dim)`

---

### Page 2 — Sign Up (`/signup`)

Centered auth card on `--bg-void` with ambient orbs.

**Card aesthetic:** Matches `.modal-box` — `--bg-dark`, `border: 1px solid --border-med`,
`border-radius: --radius-lg`, `box-shadow: 0 40px 80px rgba(0,0,0,0.8)`, `max-width: 480px`

**Card Header:**
- Rose mono eyebrow: `NEW ACCOUNT`
- Cormorant Garamond italic title: *"Join the Studio"*

**Fields** (styled like `.field-input` from the app):
- Full Name
- Email Address
- Password (+ show/hide eye toggle)
- Confirm Password

**CTA:** `✦ Create Account` — full-width gradient button with shimmer

**Footer link:** `Already have an account? Log in →` — muted mono text

**Validation:** Inline error messages below each field (same `.field-error` pattern from app)

---

### Page 3 — Log In (`/login`)

Identical card layout to Sign Up.

**Card Header:**
- Rose mono eyebrow: `WELCOME BACK`
- Cormorant Garamond italic title: *"Your Studio Awaits"*

**Fields:**
- Email Address
- Password + `Forgot password?` right-aligned link in `--accent-rose`

**CTA:** `→ Enter Studio` — gradient button

**Footer link:** `Don't have an account? Sign up →`

---

### Page 4 — Studio (`/studio`)

This is the **existing `index.js` page**, with additions:

- Auth gate: on page load, check `supabase.auth.getSession()` — redirect to `/login` if no session
- Header: right side now shows user initials/email in a `studio-badge`-style chip + `Log Out` ghost button
- New button next to `Export Techpack`: `☁ Save to Library` (appears after a collection is generated)
- The email-gate form modal for PDF export is removed — logged-in users export directly

---

### Page 5 — My Collections (`/collections`)

Auth-gated. Shows all collections saved by the logged-in user.

**Section label:** `MY COLLECTIONS` + trailing line

**Layout:** Responsive grid (1 → 2 → 3 columns), using `.technical-card` style

**Each card shows:**
- Color swatch strip at top (pulled from the 6 outfit hex colors)
- Collection name in Cormorant Garamond italic
- Keyword used, date saved — JetBrains Mono 9px muted
- `.card-actions` row: `Open in Studio →` + `Delete` (ghost, red on hover)

**Empty state:** Cormorant Garamond italic centered message:
> *"No collections yet."*
> `Generate your first collection in the Studio.`

---

## 5. Save Theme Feature

### UI

When a user generates a collection on `/studio`, a new header button appears:

```
☁  Save to Library
```

Styled as `.card-btn .card-btn-primary` (rose tinted, border-rose, rose text).

**States:**
- Default: `☁  Save to Library`
- Loading: `—` (em dash, button disabled)
- Success: `✓  Saved` → green tint for 2s → back to default

A small toast notification appears bottom-right:
`Collection saved to your library.` — styled as a mini `.modal-box` with fadeUp animation.

### API Route

`POST /api/save-collection`

**Request body:**
```json
{
  "keyword": "Gothic Monsoon",
  "theme_name": "The Mourning Garden",
  "collection": [ /* array of 6 outfit objects */ ]
}
```

**Auth:** Reads `user_id` from Supabase session server-side.

### Supabase Schema (new table)

```sql
CREATE TABLE saved_collections (
  id           uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id      uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  keyword      text NOT NULL,
  theme_name   text,
  collection   jsonb NOT NULL,
  created_at   timestamptz DEFAULT now()
);

-- Row-level security: users can only read/write their own rows
ALTER TABLE saved_collections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own collections"
  ON saved_collections
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

---

## 6. Auth Strategy

**Provider:** Supabase Auth — email + password
(already in the stack via `lib/supabase.js`)

**Methods used:**
```js
supabase.auth.signUp({ email, password })
supabase.auth.signInWithPassword({ email, password })
supabase.auth.signOut()
supabase.auth.getSession()
supabase.auth.onAuthStateChange(callback)
```

**Session flow:**
- `/studio` and `/collections` — redirect to `/login` if no active session
- `/login` and `/signup` — redirect to `/studio` if already logged in
- Header user chip shows first name or email prefix + initials avatar

---

## 7. Open Questions (Answer Before Coding Starts)

1. **Project location:** Add pages to the **existing `Anurag_Studio_NextJS`** project, or create a **new Next.js project** in a new folder?

2. **Google OAuth:** Email/password only, or also **Sign in with Google**?

3. **Pricing:** Completely free with account required, or add a **Free vs Pro tier** with generation limits?

4. **Collection sharing:** Private only, or **shareable public link** per collection?

5. **Landing page visuals:** Use **real app screenshots** in feature rows, or **AI-generated mockup illustrations** in the same dark aesthetic?

6. **Vercel:** Same deployment as the current app, or **separate Vercel project**?

---

## 8. Build Order (Step-by-Step, One at a Time)

Per workflow rules — one step → show result → wait for approval → next step.

| Step | Task |
|---|---|
| **1** | Landing page — all sections, full responsive |
| **2** | Sign Up page |
| **3** | Log In page |
| **4** | Supabase Auth logic (signUp / signIn / signOut / session guard) |
| **5** | Studio page auth gate + `☁ Save to Library` button |
| **6** | `/api/save-collection` route + Supabase schema |
| **7** | My Collections page |

---

*Created: June 2026*
*Design system: `Anurag_Studio_NextJS/public/style.css` — Premium UI v2.0*
*Locked. Do not alter the visual language.*
