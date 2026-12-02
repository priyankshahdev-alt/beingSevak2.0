# Plan: Homepage UI Redesign — "Featured projects" Section

## Goal
Redesign the **"Featured projects"** section on the homepage (`src/pages/Home.jsx:1701–1764`) so it
looks deliberately designed instead of accidental, while keeping the existing content (6 initiatives,
4 categories, donate CTAs) and the section's distinctive **left-axis + horizontal-rail** concept.

Scope is **ONE section on ONE page**. Everything outside `section.fs-section` is out of scope,
with one explicitly-flagged exception (the stray CSS brace, Decision Gate C).

---

## 1. Current State (verified by reading the code + live measurement)

### 1a. Markup — `src/pages/Home.jsx:1701–1764`

```
<section className="fs-section" aria-labelledby="fs-heading">     <- 12-col grid
  <div className="fs-axis">            <- grid-column 1/4, position:sticky top:96px
    <h2  id="fs-heading" className="fs-heading">Featured projects</h2>
    <p   className="fs-standfirst">Six initiatives you can fund today, from classrooms to clinics.</p>
    <Link to="/donate" className="fs-axis-cta">Give now</Link>
    <ul  className="fs-notes"> <li>Education</li> <li>Health</li> <li>Empowerment</li> <li>Food</li> </ul>
  </div>
  <div className="fs-run">             <- grid-column 4/13, display:flex, overflow-x:auto
    <article className="fs-frame fs-frame--lifted">  x6
      <img src="/images/p12.jpg" ... />              <- height:30vh; width:auto
      <div className="fs-frame-meta">
        <span className="fs-frame-name">Digital Education Centre</span>
        <span className="fs-frame-fact">Education</span>
      </div>
      <Link to="/donate" className="fs-frame-cta">Give Now</Link>
    </article>
  </div>
</section>
```

| Item | Detail |
|---|---|
| Markup | `Home.jsx` **1701–1764** (6 `<article className="fs-frame">`, 4 `<li>` in `.fs-notes`) |
| CSS (canonical) | `public/css/style.css` **4503–4690** — top-level, applies at all widths |
| CSS (duplicate) | `public/css/style.css` **5077–5261** — identical values, **trapped inside** the `@media (max-width: 768px)` opened at **5072** (see 1c) |
| Images | `public/images/` → `p12.jpg`, `y1.jpeg`, `Matrimonial.jpeg`, `r1.jpeg`, `l2.jpeg`, `t2.jpg` |
| Classes | `.fs-*` used **only** on Home.jsx — safe to rescope (verified repo-wide) |
| Cascade | `public/css/style.css` linked at `index.html:11` (`?v=8`); `src/index.css` imported at `src/main.jsx:4` → **Vite injects it last, so `src/index.css` wins all ties** |
| Dead code | `Home.jsx:179` and `Home.jsx:185` — two orphan comments `// Featured Projects (grid layout)` left from a removed grid implementation |

### 1b. Measured defects (Playwright, live dev server, verified)

| # | Defect | Measurement |
|---|---|---|
| **D1** | **Ragged tiles.** `.fs-frame img { height: 30vh; width: auto }` — width comes from each photo's own intrinsic ratio, so `object-fit: cover` is **dead code** and nothing is cropped. | 1440 px: `446×594, 293×270, 405×270, 360×270, 202×270, 358×270` → widths span **202–446 px (2.2×)**. 390 px: `273×265, 232×133, 205×133, 177×133, 202×133, 273×133` → **six different aspect ratios in one row** |
| **D2** | **Broken baseline.** `align-items: flex-end` bottom-aligns *frames*, not *images*. The one 2-line name pushes its image up. | "Women Empowerment…" image `y = 420` vs siblings `y = 442` → **image bottoms differ by 22 px** |
| **D3** | **Orphaned category label.** `.fs-frame-meta` is `space-between` across a variable-width image, so the fact floats far from the name. | Lead: name `x = 388`, "EDUCATION" `x = 753` → **178 px gap** |
| **D4** | **Only 3 of 6 reachable, with no affordance.** Native scrollbar is the only cue — and it renders across the full section width, reading as a page artifact (this is the bar at the bottom of your screenshot). | `scrollWidth` vs `clientWidth`: **1440 px → 2124 / 1012**; 850 px → 2211 / 818; 390 px → 1487 / 358 |
| **D5** | **Axis column is ~47 % dead space.** Content ends at `y ≈ 440` in an 824 px-tall section. | section height 824 px, axis content 440 px → **384 px void** |
| **D6** | **The category list is inert.** Four grey `<li>` strings — no counts, no state, no action. Reads as an unfinished nav. | — |
| **D7** | **Contrast failures (WCAG AA).** `#00a3da` on `#fff` = **2.90:1** (needs 4.5:1). | `.fs-frame-cta` "Give Now" 13 px → **2.90:1 FAIL**; `.fs-axis-cta` white-on-cyan 14 px → **2.90:1 FAIL**. Also casing clash: "Give now" (pill) vs "Give Now" (cards) |
| **D8** | **Lead photo collides with the sticky navbar.** 66 vh lead runs under a 118 px sticky bar at ≤850 px. | navbar `position: sticky`, height **118 px** at 850 px |
| **D9** | **Dead duplicate CSS.** Two identical `.fs-*` blocks; the second sits inside a 768 px media query. Harmless today (identical values) but **any edit to one copy silently fails at some widths**. | `style.css` 4503–4690 vs 5077–5261 |
| **D10** | **No section boundary.** White section on a white page, flush under the navbar, no top/bottom breathing room. | — |
| **D11** | **Dead lead image weight.** `p12.jpg` = **2 552 086 bytes at 3024×4032**, used as the lead/LCP candidate. `t2.jpg` is only **572×431** → soft when cropped. | — |

### 1c. Root-cause finding — a stray unclosed CSS block (affects this section)

A brace-depth scan of `public/css/style.css` shows:

```
line 5072  @media (max-width: 768px) {      <- opened, NEVER closed
line 5077  ...  .fs-* duplicate  ...         <- trapped inside
line 5263  ...  newsletter duplicate  ...    <- trapped inside
line 5325  ...  ENTIRE footer  ...           <- trapped inside
line 5640  ...  .donation-section  ...        <- trapped inside
line 5781  @media (max-width: 1100px) { .nav-links{display:none} .hamburger{display:flex} }  <- trapped
line 5816  .whatsapp-float { ... }           <- only definition on the file
line 5990  html, body { overflow-x: clip; max-width: 100% }   <- trapped
line 5991  img { max-width: 100% }           <- trapped
EOF        final brace depth = 1              <- one unclosed brace
```

Consequences measured live:
- **768–1100 px**: the navbar never collapses → `.nav-links` is 614 px wide → **page-level horizontal
  scroll** (`document.scrollWidth = 1329` at both 850 px and 1024 px vs a 850/1024 px viewport).
- **>768 px**: `overflow-x: clip` and `img { max-width: 100% }` do not apply at all.
- The WhatsApp float button has **no styling above 768 px**.
- The `.fs-*` duplicate at 5077 only applies ≤768 px — which is why D9 is invisible but fragile.

The stray brace was almost certainly meant to close after line 5076 (four one-line overrides:
`.about-section`, `.about-img`, `.alert-banner`, `.donation-section`). Everything from 5077 onward
was then pasted *inside* it.

---

## 2. Requirements Restatement

1. Rebuild the "Featured projects" section so it reads as **deliberately art-directed**, matching the
   site's newest light-editorial language (`.impact-stories` / `.celebrity-post-card` in
   `src/index.css`) — the tokens already established on this site, not a new invention.
2. Keep the section's identity: **a fixed left axis (heading + standfirst + CTA + categories) and a
   right-hand horizontal project rail.** Do not flatten it into a generic card grid.
3. Fix every measured defect D1–D11, in particular:
   - all six tiles share **one aspect ratio** and **one baseline**;
   - all six projects are **reachable with visible affordance** (arrows + counter + progress rail +
     edge fades), not a naked scrollbar;
   - the category list becomes **live** (or, if declined, at least labelled with counts);
   - all text meets **WCAG 2.2 AA contrast**; the CTA wording is unified.
4. Fully responsive **1440 → 320 px**, no horizontal page overflow at any width, honouring
   `prefers-reduced-motion`.
5. **No content invented.** Same 6 projects, same 4 categories, same `/donate` targets. Counts and
   the "06" figure are **derived from the data**, never hard-coded prose.
6. **No new npm packages.** No new image uploads required.
7. Touch nothing outside `section.fs-section` — except Decision Gate C (the stray brace), which is
   isolated into its own commit.

---

## 3. Design Direction (DECISION GATE — pick before coding)

The repo already contains the target language, so the "direction" is a choice of **layout archetype**,
not a new visual language. Everything below reuses tokens that already ship:

```
--color-navy #03163E   --color-mid #315371   --color-cyan #00A2D9
--color-light-bg #f4f7fb  ·  hairlines #e4ebf0 / #edf1f4  ·  muted #687b8b / #8c9aa6
section bg #f6f9fb · card #fff, 1px #e7edf2, radius 18px, shadow 0 5px 22px rgb(35 65 90 / 6%)
heading Montserrat 800, clamp(32px, 4.3vw, 54px), ls -1.8px
eyebrow  cyan dot + 30px rule + Montserrat 800 10px / ls 2.5px
image    object-fit:cover · hover scale(1.045) · .8s cubic-bezier(.2,.65,.3,1)
index numeral .impact-image-index-style (10px/800/ls 2px, bottom-left over the photo)
arrow link .impact-read-link-style (12px, gap 12px, underline, arrow slides on hover)
```

### F1 — "Axis + Project Rail" (RECOMMENDED)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ┌─ AXIS (42 %) ─────────────┐   ┌─ RAIL (58 %) ──────────────────────────┐  │
│  │ Featured projects          │   │ ┌────────┐ ┌────────┐ ┌────────┐ ┌──── │  │
│  │ Six initiatives you can     │   │ │  01    │ │  02    │ │  03    │ │    │  │
│  │ fund today, from            │   │ │ photo  │ │ photo  │ │ photo  │ │    │  │
│  │ classrooms to clinics.      │   │ │ 4:5    │ │ 4:5    │ │ 4:5    │ │    │  │
│  │                             │   │ │────────│ │────────│ │────────│ │    │  │
│  │ [ Give now ]                │   │ │EDUCAT. │ │HEALTH  │ │EMPOW.  │ │    │  │
│  │                             │   │ │Name    │ │Name    │ │Name    │ │    │  │
│  │ ─────────────────────────   │   │ │─────── │ │─────── │ │─────── │ │    │  │
│  │ All          06            │   │ │Give now→│ │Give now→│ │Give now→│ │    │  │
│  │ Education   02  ← active   │   │ └────────┘ └────────┘ └────────┘ └──── │  │
│  │ Health       01            │   │                                           │  │
│  │ Empowerment 02             │   │  ‹  ›            01 / 06   ━━━━━━──────  │  │
│  │ Food         01            │   └───────────────────────────────────────────┘  │
│  └─────────────────────────────┘                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Axis = sticky, `grid-template-columns: minmax(0,5fr) minmax(0,7fr)` → **axis at 41.7 %**
  (the house direction in `.taste-skill/direction.json` specifies a fixed axis at ~42 %).
- Rail tiles = **uniform 4:5 media**, uniform width (`clamp(212px, 19vw, 264px)`), **one shared
  baseline** for the caption block.
- Tile = white card, 1 px `#e7edf2`, radius 18 px, soft shadow; media block on top; index numeral
  bottom-left over the photo; category chip; name; hairline + "Give now →".
- Lead tile is larger (same 4:5 ratio, wider) so hierarchy reads **deliberate**, not accidental.
- Controls under the rail: 44 px round prev/next, `01 / 06` counter, 2 px progress rail, edge fades.
- Category list = **live filter chips with counts**, hairline-separated (index rows, not cards).

### F2 — "Editorial Mosaic Grid" (alternative)

2 × 3 grid, all six visible at once, no scrolling, no controls. Best accessibility and the least
JavaScript — but it discards the distinctive rail and makes the section ~900 px tall.

### F3 — "Single Feature + Index List" (alternative)

One large lead project (large photo + full copy) + a numbered text index of the other five
(`01 Digital Education Centre  02 Physiotherapy Centre …`). The most "printed annual", the
smallest surface area, but it hides four of six projects behind clicks.

### Micro-decisions (bundled)

| # | Decision | Default |
|---|---|---|
| D1 | Layout archetype | **F1** |
| D2 | Category list functional? | **Yes — live filter** (Gate B) |
| D3 | Photo treatment | **Full colour**, one consistent crop (4:5) + one grade. Direction says greyscale *or* full colour, never mixed — greyscale would fight the warm real-world photography. |
| D4 | Photo order | **Unchanged** (Education → Health → Empowerment → Food) |
| D5 | CTA wording | Unify to **"Give now"** (matches the axis CTA) |
| D6 | Tile ratio | **4:5 portrait** |
| D7 | Lead tile | Same 4:5, **1.28× wider** (not 2.2× taller) |
| D8 | Section background | `#f6f9fb` (matches `.impact-stories`) |
| D9 | Index numerals on photos | **Yes** — mirrors `.impact-image-index` |
| D10 | Stray CSS brace | **Fix it** (Gate C), separate commit |

---

## 4. Implementation Phases

### Phase 0 — Pre-flight & baseline (no visual change)
- 0.1 Capture baseline screenshots of the section at **1440 / 1024 / 850 / 768 / 390 / 320 px**
      (Playwright 1.64.1 via `npx`; Chromium already downloaded — verified working).
- 0.2 `npm run build` baseline (green expected) and `npm run lint` (oxlint) baseline.
- 0.3 Freeze the regression list: `src/index.css` is shared by **every** route — every other
      homepage section, `Donation2.jsx`, `AboutBSCT.jsx`, the 6 mission pages, `Navbar`, `Footer`.
- 0.4 Record the pre-existing uncommitted tree (12 modified files) — do **not** `git checkout`/`stash`.

### Phase 1 — Direction lock (decision gate)
- 1.1 User selects **F1 / F2 / F3**.
- 1.2 User selects **B1** (live filter) or **B2** (decorative labels) — Gate B.
- 1.3 User selects **C1** (fix the stray brace) or **C2** (leave it) — Gate C.
- 1.4 Confirm D1–D10. **No structural changes after this phase.**

### Phase 2 — Data extraction & markup rebuild (`src/pages/Home.jsx:1701–1764`)
- 2.1 Add a module-scope `FEATURED_PROJECTS` const near the other data consts (`Home.jsx:73`):
      `{ id, name, category, image, alt, focal }` × 6. Counts for the chips and the `06` figure are
      **derived** from this array (`reduce`), never hard-coded.
- 2.2 Delete the two orphan comments at `Home.jsx:179` and `Home.jsx:185`.
- 2.3 Rebuild `.fs-axis`: eyebrow (cyan dot + 30 px rule + "PROJECTS", matching `.impact-eyebrow`),
      `<h2 id="fs-heading">`, standfirst, CTA → "Give now", and the category list replaced by
      `<div className="fs-filters" role="group" aria-label="Filter projects by category">` containing
      `<button type="button" aria-pressed>` rows: label + count.
- 2.4 Rebuild `.fs-run` → `<div className="fs-run" role="region" aria-label="Featured projects"
      tabIndex={0}>`; each `<article className="fs-frame">` gets
      `.fs-frame-media` (the `overflow:hidden` crop box) → `<img>` → index numeral → caption block
      (category chip, name, hairline, "Give now →" `<Link>`).
- 2.5 Lead tile: `fs-frame--lead`; `loading="eager" fetchPriority="high"` on the lead image,
      `loading="lazy" decoding="async"` on the other five.
- 2.6 Add the controls row after `.fs-run`: prev/next `<button>`s (44 × 44, `aria-label`
      "Previous project" / "Next project"), an `aria-live="polite"` counter (`01 / 06`), and the
      progress rail (2 px track + filled thumb).
- 2.7 Add the overlapping cyan accent block carrying the real figure **"06"** + "projects you can
      fund" (house direction: *"a solid accent block … overlaps the photograph's top-left corner by
      half its own height"*). Position it as a **sibling of** `.fs-frame-media`, not a child, so the
      media's `overflow: hidden` cannot clip it.
- 2.8 Every `<img>` gets explicit `width`/`height` to reserve space (no CLS).

### Phase 3 — CSS: retire the legacy block (`public/css/style.css`)
- 3.1 **Delete** the canonical `.fs-*` block **4503–4690** and the trapped duplicate **5077–5261**.
      Both are replaced by one authoritative block in `src/index.css` (which wins the cascade).
      *Deleting the duplicate is mandatory, not cosmetic — leaving it in place means it re-asserts
      the old rules at ≤768 px.*
- 3.2 Keep the surrounding blocks byte-identical (`.newsletter-section` at 4695 and the trap at 5263
      are separate duplicates of the same rules — **out of scope**, do not touch).
- 3.3 Bump the cache-buster `index.html:11` → `/css/style.css?v=9` (the query string is what the
      browser keys the cache on; `public/` assets are copied verbatim).

### Phase 4 — CSS: the new section (`src/index.css`, new `.fs-*` block)
> Place it next to `.impact-stories` / `.celebrity-notes-section` so all modern sections live
> together — matching how the sibling redesigns were landed.

- 4.1 Section shell: `background: #f6f9fb`, `padding: clamp(64px, 8vw, 104px) 5% clamp(56px, 7vw, 88px)`,
      inner `max-width: 1280px`, `color: #315371`.
- 4.2 Grid: `display: grid; grid-template-columns: minmax(0,5fr) minmax(0,7fr); gap: clamp(28px,4vw,56px);`
      → axis at 41.7 %. Axis `position: sticky; top: calc(var(--fs-nav-h, 96px) + 24px)`.
- 4.3 Title: Montserrat 800, `clamp(38px, 4.6vw, 60px)`, `line-height: 0.98`, `letter-spacing: -2px`,
      `#315371`. Standfirst: `14px/1.8`, `#687b8b`, `max-width: 34ch`.
- 4.4 CTA: solid `#00719e` (white text = **5.44:1** ✓), `border-radius: 999px`, `padding: 13px 24px`,
      14 px/700, hover `#005f80` + `translateY(-2px)`; arrow glyph slides 4 px on hover.
- 4.5 Filter rows: hairline-separated (`border-bottom: 1px solid #e4ebf0`), label 15 px `#315371`,
      count 13 px `#8c9aa6`; active row = `#315371` text + a 2 px cyan left rule + cyan count.
      `min-height: 44px` for the touch target.
- 4.6 Rail: `display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory;
      scrollbar-width: none;` + `::-webkit-scrollbar { display: none }` (the naked bar is the defect).
- 4.7 Tile: `flex: 0 0 clamp(212px, 19vw, 264px)`; lead `clamp(272px, 24vw, 340px)`.
      `.fs-frame-media { aspect-ratio: 4/5; overflow: hidden; background: #dce7ed; }`
      `img { width: 100%; height: 100%; object-fit: cover; object-position: var(--fs-focal, center); }`
      → **one ratio, one crop, one baseline** (fixes D1, D2).
- 4.8 Caption block: `min-height` so all six align; name Montserrat 800 `clamp(17px,1.5vw,20px)`,
      `-webkit-line-clamp: 2`; category chip mirrors `.impact-category` (cyan dot + 10 px/800/1.5 px);
      index numeral 11 px/800 white, bottom-left over the photo.
- 4.9 Bottom row: `border-top: 1px solid #edf1f4`; "Give now →" 12 px/700 `#00719e` (**4.81:1 ✓**)
      with the underline growing and the arrow sliding on hover.
- 4.10 Controls: 44 px round buttons (1 px `#c7d4dc`, hover fills cyan); counter 13 px;
      rail = 2 px `#e4ebf0` track + cyan thumb, width driven by a CSS custom property
      `--fs-progress` written from JS.
- 4.11 Edge fades: 56 px white→transparent gradients left/right on the rail wrapper,
      `pointer-events: none`.
- 4.12 `:focus-visible { outline: 2px solid #00719e; outline-offset: 3px }` on every interactive element.
- 4.13 `@media (prefers-reduced-motion: reduce)`: no transform/transition on images, links or tiles;
      `scroll-behavior: auto`; the reveal is instant.
- 4.14 Responsive ladder:
      | width | axis | rail |
      |---|---|---|
      | ≥1200 px | sticky, 41.7 % | 6 tiles visible, arrows + counter + rail |
      | 1024–1199 px | sticky, 38 % | tiles 232 px, lead 300 px |
      | 769–1023 px | **stacks above** the rail | full-bleed rail, arrows + rail kept |
      | ≤768 px | stacks, title `clamp(32px, 7.5vw, 40px)` | tiles 72 vw, snap, filter rows become a horizontal chip scroll (44 px targets) |
      | ≤400 px | title 34 px, standfirst 16 px | tiles 78 vw, counter kept, rail kept |

### Phase 5 — Interaction (`src/pages/Home.jsx`)
- 5.1 `useState` for the active category; the visible list is derived (`FEATURED_PROJECTS.filter(...)`).
      *(Only if Gate B = B1.)*
- 5.2 Prev/next scroll the rail by exactly one tile + gap, clamped at both ends, with the buttons
      `disabled` at the ends. The rail **stays natively scrollable** — the custom controls are an
      addition, never a replacement.
- 5.3 Counter + progress rail update from `scrollLeft` on a rAF-throttled `scroll` listener.
- 5.4 Keyboard: the focused rail responds to `←` / `→` (scroll one tile) and `Home` / `End`.
- 5.5 Drag-to-scroll with pointer events for mouse users (touch already works natively).
- 5.6 Filter transition: fade/scale out (150 ms) → state change → staggered fade in
      (`transition-delay: calc(var(--i) * 45ms)`), disabled under reduced motion.
- 5.7 Entrance reveal: `IntersectionObserver` adds `.is-in` to each tile (opacity + 24 px rise,
      60 ms stagger). Matches the existing `.reveal` / `.impactStoryEnter` pattern on this site.

### Phase 6 — Verification
- 6.1 `npm run build` succeeds; `npm run lint` clean.
- 6.2 Screenshot A/B at **1440 / 1024 / 850 / 768 / 390 / 320 px**.
- 6.3 **Automated assertions** (Playwright):
      - every `.fs-frame-media` has the same rendered width and the same aspect ratio;
      - all six image bottoms share one baseline (±1 px);
      - `run.scrollWidth > run.clientWidth` **and** the rail/counter/arrows are present and visible;
      - `document.documentElement.scrollWidth === document.documentElement.clientWidth` at every width;
      - the counter text matches the visible index after each arrow press.
- 6.4 **Contrast sweep** on the rendered DOM: every text node ≥ 4.5:1 (or ≥ 3:1 for ≥24 px).
- 6.5 A11y: heading order, `aria-labelledby` resolves, `aria-pressed` on filters, `aria-live` counter,
      `:focus-visible` visible, `prefers-reduced-motion` honoured, keyboard reaches every control.
- 6.6 Regression: every **other** homepage section, `Donation2.jsx`, `AboutBSCT.jsx`, the 6 mission
      pages, `Navbar`, `Footer` — pixel-identical to baseline (except where Gate C intentionally
      changes the 769–1100 px band).
- 6.7 Network tab: zero 404s; lead image weight confirmed.

---

## 5. Files to Modify / Create

| # | File | Action | Notes |
|---|---|---|---|
| 1 | `src/pages/Home.jsx` | Modify | Lines **1701–1764** (section markup) + a `FEATURED_PROJECTS` const near line 73 + delete the orphan comments at 179/185 |
| 2 | `src/index.css` | Modify (append) | New authoritative `.fs-*` block (desktop + 3 breakpoints + reduced-motion), next to `.impact-stories` |
| 3 | `public/css/style.css` | Modify (delete) | Remove the canonical `.fs-*` block **4503–4690** and the trapped duplicate **5077–5261** |
| 4 | `index.html` | Modify | Line 11 cache-buster `?v=8` → `?v=9` |
| 5 | `public/css/style.css` | Modify (Gate C only) | Insert the missing `}` after line **5076** — **own commit, own regression pass** |
| 6 | `.kilo/plans/1793240000000-home-featured-projects-ui-redesign.md` | Create | This plan |

**Deliberately NOT touched:** `.newsletter-section` / `.footer` / `.donation-section` duplicate blocks
inside the stray-brace region (out of scope — they have valid top-level twins at 4695 / 4754 / 2259),
`.impact-stories`, `.celebrity-notes-section`, `.impact-ticker`, `Navbar.jsx`, `Footer.jsx`.

---

## 6. Dependencies

- **No new npm packages.** CSS + `IntersectionObserver` + `useState`/`useRef`/`useEffect` (already
  imported at `Home.jsx:2`) cover everything. GSAP 3.15 is available but **not needed** — CSS
  transitions match the site's existing patterns.
- **Fonts already loaded** (`index.html:9`): Montserrat, Open Sans, Poppins. No font changes —
  the house direction's `keep` list includes `palette` and `type`.
- **Assets**: the 6 existing photos in `public/images/`. No new uploads required.
  - Optional (Phase 6): a ~1600 px WebP derivative of `p12.jpg` (2.55 MB → ~150 KB expected).
    `public/images/` already ships `.webp` files, so the format is consistent. `sharp` is **not**
    installed — use a one-off PowerShell `System.Drawing` resize to avoid a new dependency.
  - `t2.jpg` (572×431) is the only low-resolution asset; if it looks soft, swap for an existing
    higher-res alternative already in the repo (`womenempoerment.jpeg`, `rozgaar-booth.jpeg`,
    `supportedu.png`) — content decision, flagged not assumed.
- **Tooling**: Node 24, Vite 8, React 19, Tailwind v4, oxlint (`npm run lint`).
- **Verification**: Playwright **1.64.1** via `npx` — Chromium already present at
  `%LOCALAPPDATA%\ms-playwright\chromium-1248`. Verified working against a live dev server.
- **Dev server**: currently running in the background on `http://127.0.0.1:5199` (started by the
  planning session) — reuse it or stop it before starting a fresh one.
- **Deploy**: GitHub Actions `deploy-being.yml` runs `npm ci && npm run build` on push to `master`;
  no manual step. The `?v=9` cache-buster is what makes the CSS change reach browsers.

---

## 7. Risks

- **HIGH — Stray unclosed CSS brace at `style.css:5072`.** It traps ~1 000 lines (the entire footer,
  the navbar's 1100 px collapse, `overflow-x: clip`, `img { max-width: 100% }`) inside
  `@media (max-width: 768px)`. *Mitigation: Gate C — fix it as a **separate commit** with a
  full-page visual regression at 1440 / 1024 / 850 / 768 / 390 px. If C2 is chosen, the new `.fs-*`
  rules must be written to win against the trapped copy at ≤768 px (equal specificity + later
  cascade position in `src/index.css` is sufficient) and the page-level horizontal scroll at
  769–1100 px will remain.*
- **HIGH — Duplicate `.fs-*` CSS.** Editing only one copy silently fails at some widths. *Mitigation:
  Phase 3.1 deletes **both** copies before any new rule is written; the new block lives only in
  `src/index.css`, which wins the cascade (`src/main.jsx:4` injects it after `index.html:11`).*
- **HIGH — Scope ambiguity.** "This UI" could mean the Featured projects section, the whole
  homepage, or the site. *Mitigation: Gate F — pick F1/F2/F3 explicitly before any code is written.*
- **MEDIUM — Cropping to 4:5 will decapitate people.** `p12.jpg` (3:4 portrait, a person leaning over
  a student) and `y1.jpeg` (nearly square, a patient in a clinic) both centre on faces; a naive
  centre crop cuts heads. `l2.jpeg` is a 975×1600 tall portrait that gets cropped hard. *Mitigation:
  per-image `object-position` focal values in `FEATURED_PROJECTS`, verified visually against the
  before-shots in Phase 6.2.*
- **MEDIUM — Filtering is a behaviour change, not a visual one.** The brief was "make it look good";
  making the inert list live adds logic and a new failure surface. *Mitigation: Gate B — B2 is a
  clean fallback (labels + counts, no filtering, zero behaviour change).*
- **MEDIUM — Removing the native scrollbar could strand users who drag it.** *Mitigation: the rail
  stays natively scrollable; the custom rail is draggable and mirrors `scrollLeft`; arrows and
  keyboard also work; touch/wheel behave natively.*
- **MEDIUM — Sticky axis vs sticky navbar.** The navbar is `position: sticky` and measures **118 px**
  at 850 px; the current axis `top: 96px` collides (D8). *Mitigation: measure the real navbar
  height into `--fs-nav-h` and only make the axis sticky at ≥1024 px.*
- **MEDIUM — `src/index.css` is global.** A typo in a new selector could leak into another route.
  *Mitigation: every new rule is namespaced under `.fs-section` / `.fs-*`; Phase 6.6 regression
  covers all 6 mission pages, `Donation2.jsx`, `AboutBSCT.jsx`, `Navbar`, `Footer`.*
- **MEDIUM — `t2.jpg` is only 572×431.** Cropped to a 4:5 tile it will be visibly soft. *Mitigation:
  flagged; needs either a better source asset or acceptance of the softness (Phase 6.7).*
- **MEDIUM — Lead image weight (2.55 MB).** *Mitigation: `fetchPriority="high"` + `loading="eager"`
  on the lead, lazy elsewhere, plus the optional WebP derivative.*
- **LOW — Long project name.** "Women Empowerment & Self Employment Unit" needs two lines.
  *Mitigation: `-webkit-line-clamp: 2` + a fixed `min-height` on the caption block keeps the
  baseline (this is exactly what broke D2).*
- **LOW — `text-wrap: balance`** is unsupported in older Safari. *Used as progressive enhancement only.*
- **LOW — Uncommitted working tree** already has 12 modified files (Home.jsx, style.css, index.css,
  Footer, Navbar, IndividualDonation, package.json, index.html, images). *Mitigation: keep this diff
  isolated; do not `git checkout` / `stash` existing work.*
- **LOW — Stale committed `dist/`.** *CI rebuilds from source; optional refresh.*
- **LOW — `Home.jsx` is already ~1 900 lines.** *Mitigation: data-driven array; keep markup compact.*

---

## 8. Estimated Complexity

**MEDIUM–HIGH** — ~5 to 6.5 hours of focused work (excluding the optional WebP derivative).

| Phase | Estimate |
|---|---|
| Phase 0 — Pre-flight & baseline | 20 min |
| Phase 1 — Direction lock (3 gates) | 5 min (user input) |
| Phase 2 — Data + markup rebuild | 60 min |
| Phase 3 — Retire legacy CSS + cache-buster | 15 min |
| Phase 4 — New CSS (desktop + 4 breakpoints + reduced-motion) | 120 min |
| Phase 5 — Interaction (filters, arrows, counter, rail, reveal) | 75 min |
| Phase 6 — Verification + regression | 60 min |
| **Gate C add-on** — stray brace fix + full-page regression | **+45 min** |

---

## 9. Validation Checklist

1. All six tiles render at **one aspect ratio** and share **one baseline**.
2. All six projects are reachable and visibly signposted (arrows + `01 / 06` + progress rail + edge fades).
3. The naked native scrollbar is gone; the rail is still natively scrollable (wheel, touch, drag).
4. Category list shows **counts derived from the data**; if B1, it filters and the counter/rail reset.
5. Every text node passes WCAG 2.2 AA (the two `#00a3da`-on-white 2.90:1 failures are gone).
6. CTA wording is unified to **"Give now"** everywhere.
7. No horizontal page overflow at 1440 / 1024 / 850 / 768 / 390 / 320 px
   (`document.scrollWidth === clientWidth`).
8. The axis no longer collides with the sticky navbar at any width; the dead space under the filter
   list is gone.
9. `:focus-visible` is visible on every control; the rail is keyboard-operable (← / → / Home / End).
10. `prefers-reduced-motion` → no transforms, no reveal offsets, instant scroll.
11. Every other section, page, `Navbar` and `Footer` is pixel-identical to baseline
    (except the 769–1100 px band, if Gate C = C1).
12. `npm run build` and `npm run lint` pass; zero 404s; `index.html` cache-buster bumped to `?v=9`.

---

## 10. Decision Gates (answer before code is written)

| Gate | Question | Options | Recommended |
|---|---|---|---|
| **F** | Which layout archetype? | **F1** Axis + Project Rail · F2 Editorial Mosaic Grid · F3 Single Feature + Index List | **F1** — keeps the section's identity, fixes every measured defect |
| **B** | Should the category list become a live filter? | **B1** Live filter (buttons + counts) · B2 Decorative labels only | **B1** — the list currently does nothing and reads as unfinished |
| **C** | Fix the stray CSS brace at `style.css:5072`? | **C1** Fix (separate commit + full-page regression) · C2** Leave (file separately) | **C1** — one character, fixes the page-level horizontal scroll at 769–1100 px and the unstyled WhatsApp button on desktop |

---

**WAITING FOR CONFIRMATION**: Proceed with this plan? (yes / no / modify — and confirm **F1/F2/F3**,
**B1/B2**, **C1/C2**, plus D1–D10)
