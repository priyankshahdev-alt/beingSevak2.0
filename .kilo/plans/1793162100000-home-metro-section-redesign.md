# Plan: Homepage Redesign — "Transforming Metro Stations with Care & Community" Section

---

> ## ⚠️ STATUS: IMPLEMENTED IN PARALLEL — 5 defects still open
>
> While this plan was being written, the section was **already implemented** by a parallel
> executor (see the HMR log for `Home.jsx` / `index.css`). Phases 0–5 are therefore
> **done**, not pending. This document has been updated to record what shipped and what
> still needs fixing. See **§10 Verification Report** and **§11 Open Defects**.
>
> Direction actually shipped: **M2 (Process Story) + M1 (Editorial Split + Stat Rail) hybrid**.

## Goal
Redesign the **METRO STATION INITIATIVE** section of the homepage
(`src/pages/Home.jsx:1104–1167`) — the two-column block shown in the supplied
screenshot: a blue infographic + two initiative photo cards with "DONATE NOW"
buttons on the left, and a heading plus four justified paragraphs on the right.

Ship a production-grade, accessible, fully responsive result that matches the
site's **current** editorial design language (`.impact-stories`,
`.celebrity-notes-section` in `src/index.css`) instead of the legacy cyan/navy
treatment still inherited from `public/css/style.css`.

---

## 1. Current State (verified by reading the code)

### 1a. Markup — `src/pages/Home.jsx:1104–1167`

```
<section className="metro-section">                       <-- GLOBAL class
  <div className="metro-box">                              <-- flex, gap 60px
    <div className="metro-images">                         <-- flex 1.3, max 650px
      <div className="metro-hero-img">
        <img src="images/q.jpeg" />                        <-- 1600x1404 infographic
        <div className="metro-hero-overlay"></div>         <-- *** EMPTY, dead markup ***
      </div>
      <div className="metro-image-grid">                   <-- 2 cols
        <div className="metro-img-box">
          <div className="metro-img-wrapper">
            <img src="images/bottle.JPG" />                <-- 1600x1067 inauguration
            <span className="metro-img-label">Bottle Crusher Machine</span>
          </div>
          <div className="metro-img-footer">
            <Link to="/donate" className="metro-donate-btn">DONATE NOW</Link>
          </div>
        </div>
        <div className="metro-img-box"> ... Sanitary Pad Vending Machine ... </div>
      </div>
    </div>
    <div className="metro-content">                        <-- flex 1, min-width 320px
      <h2>Transforming Metro Stations with Care &amp; Community</h2>
      <div className="metro-line"></div>                    <-- shimmering divider
      <p> ... x4 justified paragraphs with <strong> highlights ... </p>
    </div>
  </div>
</section>
```

### 1b. Assets

| File | Dimensions | Weight | Role |
|---|---|---|---|
| `public/images/q.jpeg` | 1600 × 1404 | 266 KB | Flat light-blue infographic: "Initiative By Being Sevak Charitable Trust", 3-step machine photo, `1. DROP-OFF → 2. CRUSHING → 3. FINISHED`, tagline, **MMRDA + Maha Mumbai Metro logos**. All text is **baked raster text**. |
| `public/images/bottle.JPG` | 1600 × 1067 | 318 KB | Inauguration photo, PET Bottle Crusher Machine at Mumbai Metro Station (recently replaced — was 23 MB) |
| `public/images/yy.jpeg` | 787 × 787 | 118 KB | Sanitary pad vending machine inauguration photo |

### 1c. CSS — `public/css/style.css:4107–4549` (+ legacy responsive at `5855–5862`)

| Aspect | Current | Problem |
|---|---|---|
| Palette | `#003b73` navy, `#00a3da` cyan, `#007d94`, `#38B6FF` | **Off-system.** Newer sections use `#315371` / `#00A2D9` / `#03163E` / `#D4AF37` on `#f6f9fb`. |
| Section surface | radial-gradient + `linear-gradient(135deg,#f8fbfc,#eef6fa)` | Doesn't match the editorial `#f6f9fb` canvas used by adjacent sections. |
| Hero image | `height: 487px; object-fit: cover` | Crops ~12 % of the infographic vertically at desktop; the MMRDA / Maha Mumbai Metro logo band is the first thing to go. |
| Mobile hero | `object-fit: contain; background: #38B6FF` | Hard-coded blue letterbox patch that will visibly clash with any new surface colour. |
| Baked-text art | Fixed raster labels | Illegible below ~900 px wide — the 3-step legend cannot be read on mobile at all. |
| Card hover | `rotateX(6deg) rotateY(-6deg) translateY(-10px) scale(1.03)` + white sweep | Dated 3D tilt; no `prefers-reduced-motion` guard. |
| Motion | `metroFloatGlow` (infinite), `metroUnderlineGrow`, `metroShimmer` (infinite) | **Zero `prefers-reduced-motion` handling** in the whole block. |
| Body copy | `text-align: justify`, `padding-left: 20px`, `border-left: 3px` | Justified ragged-edge wall-of-text; `src/index.css:23–29` also forces `text-align: justify` on every `p` globally. |
| Dead code | `.metro-hero-overlay h3 / p` rules | The overlay div has **no children** — 30 lines of dead CSS. |

### 1d. Verified build / cascade facts

- `npm run build` → **PASSES** on the current tree (78 modules, ~4.8 s). Baseline is green.
- `public/css/style.css` is a `<link>` at `index.html:11`; `src/index.css` is bundled to
  `/assets/index-*.css` and injected **after** it in `dist/index.html` → **`src/index.css`
  always wins cascade ties** (also true in dev, where Vite injects it at runtime).
- `.metro-*` classes are used in **exactly one place**: `src/pages/Home.jsx:1105–1165`.
  Verified by repo-wide grep — **no other page depends on them**, so the legacy block is
  safe to retire.
- `body { overflow-x: hidden }` (`src/index.css:18`) masks page-level horizontal overflow
  → overflow must be checked on the **elements**, not the scrollbar.
- `src/index.css` is 1265 lines; `public/css/style.css` is 5930 lines; `Home.jsx` is 1800 lines.

### 1e. Content defects found in the live copy

- `"Being Sevak Charitable Trust is dedicated **Is to transformed** metro stations"` — grammar
  break in paragraph 1 (`Home.jsx:1137`).
- Paragraph 1 also opens with a clause that runs into the next sentence without a break.
- Paragraphs 2–4 duplicate three of the four "pillar" ideas already listed in bold.

### 1f. Existing assets / data that the redesign can use (no new content needed)

| Source | Content |
|---|---|
| `src/pages/ImpactBottleCrusher.jsx:117–130` | `500+` Tons Recycled · `100+` Beneficiaries · `100%` Eco-Friendly |
| `src/pages/ImpactSanitaryPad.jsx:119–132` | `10+` Machines Installed · `50K+` Women Benefited · `100%` Hygiene Focused |
| `src/data/missions.js:56` (Mission Eco-Warriors) | Bottle Crusher tab — `unitPrice: 18e4` → **₹1,80,000 per bottle-crusher machine** |
| `src/App.jsx` routes | `/impact/bottle-crusher`, `/impact/sanitary-pad`, `/mission-eco`, `/donate` all exist |

---

## 2. Requirements Restatement

Redesign the homepage Metro Station Initiative section so it reads as a **deliberate,
modern, editorial block** rather than a legacy marketing band:

1. **Replace the flat two-column band** with a composition that matches the site's
   newest sections: light editorial canvas, real typographic hierarchy, structured content
   instead of a justified paragraph wall.
2. **Fix the infographic** — stop cropping it, stop the blue letterbox patch, and make the
   3-step process legible (either by keeping it uncropped at full width, or by
   re-expressing the 3 steps as real HTML — see Direction M2).
3. **Condense the copy** — a lead paragraph + three labelled pillars. All facts from the
   existing 4 paragraphs are preserved. The grammar break is fixed.
4. **Add substance** — surface the real, already-published numbers (500+ tons recycled,
   10+ machines, 50K+ women, ₹1,80,000 per machine) as a stat strip.
5. **Point CTAs at the right places** — initiative-specific links (`/impact/bottle-crusher`,
   `/impact/sanitary-pad`, `/mission-eco`) instead of the generic `/donate`.
6. **Modernise the visual treatment** — system palette, system type scale, subtle motion
   only, no 3D tilt.
7. **Accessibility & responsiveness** — 1440 → 320 px, no overflow, AA contrast,
   `:focus-visible` rings, real heading semantics, and a complete
   `prefers-reduced-motion` fallback.
8. **Touch nothing else** — no other page, no navbar/footer, no shared global CSS rules
   that other pages rely on. The section stays in its **current DOM position**
   (between Celebrity Notes and Our Promise).

---

## 3. Design Direction (DECISION GATE — pick before coding)

### M1 — "Editorial Split + Stat Rail" (RECOMMENDED)

```
┌───────────────────────────────────────────────────────────────────────────────┐
│  ● URBAN INFRASTRUCTURE INITIATIVE                          (cyan eyebrow)   │
│  Transforming Metro Stations                                          (navy h2) │
│  with Care & Community                                                           │
│  ────────────                                                                    │
│  ┌──────────────────────────┐   Lead paragraph (2 lines, no justify)            │
│  │  INFOGRAPHIC (uncropped) │   ─────────────────────────────────────────────   │
│  │  q.jpeg in a white card  │   │ 500+      10+      50K+    │ stat strip        │
│  └──────────────────────────┘   │ Tons      Machines Women    │                   │
│  ┌────────────┐┌────────────┐   ─────────────────────────────────────────────   │
│  │ photo      ││ photo      │   ▸ Cleaner Stations  — 1-line desc              │
│  │ caption    ││ caption    │   ▸ Women First       — 1-line desc              │
│  │ DONATE     ││ DONATE     │   ▸ People-Centric     — 1-line desc              │
│  └────────────┘└────────────┘   [ Support this initiative → ]                   │
└───────────────────────────────────────────────────────────────────────────────┘
```
- Canvas `#f6f9fb`; cards white, `1px solid #e7edf2`, radius 18,
  `box-shadow: 0 5px 22px rgb(35 65 90 / 6%)` — **identical recipe to
  `.celebrity-post-card`**.
- Eyebrow `.impact-eyebrow` (cyan dot + 30 px rule + 2.5 px tracking).
- Heading `clamp(32px, 4.5vw, 48px)` Montserrat 800, `#315371`, `-0.5px` tracking.
- Stat strip: 4 items, navy numerals 30–34 px, `#8c9aa6` labels — the
  `.impact-heading-count` treatment.
- Pillars: 3 rows, cyan icon in a 36 px tinted square, 15 px navy title, 13.5 px `#657384`
  body. Motion = 2 px lift only.
- Infographic shown **uncropped** (`object-fit: contain`) inside a white card, with the
  MMRDA / Maha Mumbai Metro logo band visible.

### M2 — "Process Story" (3-step band, HTML-native)

Lead with the actual journey as **real HTML** (re-creating `q.jpeg`'s baked text as
responsive type), then the two initiative cards, then the narrative.

```
  ● HOW IT WORKS
  ① DROP-OFF  →  ② CRUSHING  →  ③ FINISHED
  [machine]      [shredded]     [recycled bench]
  "Feed bottles   "Plastics are  "Bricks become a
   at the machine"  shredded"      public bench"
  ─────────────────────────────────────────────────────────
  [Bottle Crusher Machine card]   [Sanitary Pad Vending Machine card]
  ─────────────────────────────────────────────────────────
  Heading + 3 pillars + stat strip + CTA
```
- Biggest narrative payoff: the infographic stops being an unreadable raster and becomes
  crisp, responsive, accessible HTML.
- **Requires the three machine/bench photos as separate assets.** Only `q.jpeg` (composite)
  exists today — the three sub-images are baked inside it. *Options:* (a) crop them out of
  `q.jpeg` with a build-time script into 3 new files, (b) reuse the existing
  `BottleCrusherMachineInitiative.jpg` / `bottlecrusherani.gif` / `qq.jpeg` / `qqq.jpeg`
  already in `public/images/`, or (c) ship the step band as **typographic only** (numbers +
  labels, no cut-out art).
- Highest effort; medium risk if new image assets are needed.

### M3 — "Dark Cinematic"

Full-bleed `#03163E` panel, photo backdrop at ~18 % opacity, gold `#D4AF37` accents, large
display type, glow buttons. Premium and high-contrast, but breaks the rhythm with the
adjacent light editorial sections.

### M4 — "Careful polish" (lowest risk)

Keep the exact current structure and DOM. Only: un-crop the infographic, kill the 3D tilt,
swap to the system palette/type scale, fix the grammar, add reduced-motion guards, add a
stat row, repoint CTAs. No structural change.

### Micro-decisions (bundled)

| # | Decision | Default |
|---|---|---|
| D1 | CTA targets | Bottle Crusher → `/impact/bottle-crusher`; Sanitary Pad → `/impact/sanitary-pad`; tertiary "Support this initiative" → `/mission-eco` (Bottle Crusher tab, ₹1,80,000/machine) |
| D2 | Real stats | **Yes** — 500+ tons · 100+ beneficiaries · 10+ machines · 50K+ women. Sourced from existing pages so they cannot drift. |
| D3 | Infographic treatment | Keep `q.jpeg`, **uncropped**, as a hero card. *(M2 overrides: re-cut into HTML.)* |
| D4 | Copy structure | Lead (2 sentences) + 3 labelled pillars (1–2 lines each). All facts from the current 4 paragraphs retained; the "dedicated Is to transformed" grammar break fixed. |
| D5 | CSS strategy | New `.metro-*`-replacement namespace (`.ms-*`) appended to `src/index.css` (wins the cascade); legacy `.metro-*` block in `public/css/style.css` **retired** once the grep gate confirms zero remaining usages. |
| D6 | Motion | Card lift ≤ 4 px, image `scale(1.04)` ≤ 0.6 s. **No infinite loops.** Everything inside `@media (prefers-reduced-motion: reduce)`. |
| D7 | Wordmark strip | Keep the MMRDA / Maha Mumbai Metro logos visible (they are the credibility proof) — either inside the uncropped infographic or as a separate small partner strip under the heading. |

---

## 4. Implementation Phases

### Phase 0 — Pre-flight & baseline (no visual change)
- 0.1 Capture baseline screenshots of the section at 1440 / 1024 / 768 / 375 / 320 px
      (dev server already running on `127.0.0.1:5173`).
- 0.2 `npm run build` — **already verified green**. Record `npm run lint` (oxlint) baseline.
- 0.3 Freeze the regression list: `.projects-*` (Donation2), `.impact-section`
      (AboutBSCT + 6 mission pages), `.celebrity-notes-*`, `.impact-stories`.
- 0.4 Verify the CTA targets resolve: `/impact/bottle-crusher`, `/impact/sanitary-pad`,
      `/mission-eco`, `/donate`.

### Phase 1 — Direction lock (decision gate)
- 1.1 User selects **M1 / M2 / M3 / M4**.
- 1.2 User confirms D1–D7 defaults (or overrides).
- 1.3 If **M2**: decide the source of the three step images (crop script vs. reuse
      `BottleCrusherMachineInitiative.jpg` / `qq.jpeg` / `qqq.jpeg` vs. type-only).
- 1.4 Freeze the design — no structural changes after this phase.

### Phase 2 — Content + markup rebuild (`src/pages/Home.jsx:1104–1167`)
- 2.1 Add a module-scope `METRO_INITIATIVES` const near `IMPACT_STATS` (`Home.jsx:85`) —
      data-driven so image, label, caption, stats and CTA live in one place:
      `{ key, title, image, alt, blurb, cta: { label, to } }`.
- 2.2 Add a `METRO_STATS` const (4 entries from D2).
- 2.3 Replace the `<section className="metro-section">` with
      `<section className="ms-section" aria-labelledby="ms-title">` — **new namespace**.
- 2.4 Header block: `.ms-eyebrow` (reuses the `.impact-eyebrow` pattern),
      `<h2 id="ms-title">`, optional one-line kicker, optional wordmark strip (D7).
- 2.5 Media column: infographic card (**no `object-fit: cover` crop**), then a 2-up grid of
      initiative cards, each with image + title + 1-line blurb + a full-width CTA.
- 2.6 Copy column: lead paragraph (no `justify`), then the stat strip, then the 3 pillars
      (icon + title + 1–2 line description), then the primary CTA.
- 2.7 Rewrite the copy — fix "dedicated Is to transformed"; keep every factual claim from
      the current 4 paragraphs.
- 2.8 Delete the empty `.metro-hero-overlay` div and its dead CSS hooks.
- 2.9 Accessibility: real `<h2>`, `aria-labelledby` on the section, `alt` on every image,
      `<Link>` CTAs (keep `<a>`/`<Link>`, do not use `<div onClick>`).
- 2.10 Keep the section in its **current DOM position** (after Celebrity Notes, before
      Our Promise). No `useState`/`useEffect` needed unless M2 requires a step slider.

### Phase 3 — CSS rebuild
- 3.1 Append the new `.ms-*` block to `src/index.css` (after the reduced-motion block at
      line 1264). Because `src/index.css` loads after `public/css/style.css`, it wins the
      cascade — **no `!important` needed**.
- 3.2 Retire the legacy block: delete `public/css/style.css:4107–4549` and the metro
      lines `5855–5862` (inside the `max-width: 600px` query) — **gated on the grep check**
      in 3.4. Also delete the now-unused `.metro-price` rule.
- 3.3 Canvas: `#f6f9fb`; heading `#315371`; accents `#00A2D9`; gold `#D4AF37` for the
      headline stat. Match `.celebrity-post-card` (white, `1px solid #e7edf2`, radius 18,
      `0 5px 22px rgb(35 65 90 / 6%)`).
- 3.4 **Grep gate before 3.2:** `grep -rn "metro-" src/` must return **zero** hits outside
      the new block before the legacy CSS is deleted.
- 3.5 Infographic: `object-fit: contain`, `height: auto`, `aspect-ratio` preserved, no
      background patch. On ≤ 860 px it becomes a full-width card, still uncropped.
- 3.6 CTA buttons: solid `#00A2D9` → `#0086b3` on hover, white text (contrast ≥ 4.5:1),
      44 px min tap target, `:focus-visible` ring (`2px solid #315371`, `2px` offset).
- 3.7 Responsive ladder: 2-col split → stacked at ≤ 1024 px; initiative grid 2 → 1 col at
      ≤ 640 px; stat strip 4 → 2 cols at ≤ 640 px; padding 88 px 6 % → 44 px 16 px.
- 3.8 `@media (prefers-reduced-motion: reduce)` → `animation: none !important;
      transition: none !important` for every `.ms-*` animated property; lifts become 0.
- 3.9 `@media (prefers-contrast: more)` → solid borders instead of hairlines.
- 3.10 Global `p { text-align: justify }` (`src/index.css:23–29`) — scope an override to
      `.ms-content p { text-align: left }` so the new copy is not justified.

### Phase 4 — Polish & content QA
- 4.1 Verify every stat against its source page (`ImpactBottleCrusher.jsx`,
      `ImpactSanitaryPad.jsx`) — **no new claims, no rounding drift**.
- 4.2 Contrast pass on every text/background pair (navy on `#f6f9fb` ≈ 7.6:1 AAA;
      `#657384` on white ≈ 4.7:1 AA; cyan `#00A2D9` **never** as body text on light —
      accents and icons only).
- 4.3 Confirm the two CTAs land on the right pages and the `/mission-eco` path renders
      the Bottle Crusher tab.
- 4.4 Check the infographic at 320 px — if the baked 3-step text is illegible, either
      crop-to-`contain` at full width or fall back to M1's simpler treatment (this is the
      M2 trigger point).

### Phase 5 — Verification
- 5.1 `npm run build` succeeds; `npm run lint` (oxlint) clean.
- 5.2 Visual pass at 1440 / 1280 / 1024 / 768 / 414 / 375 / 320 px — no element-level
      horizontal overflow (page-level overflow is masked by `body { overflow-x: hidden }`).
- 5.3 Images: no cropping of the infographic; both photos load; `loading="lazy"` +
      `decoding="async"` on below-fold images; **zero 404s** in the network tab.
- 5.4 Reduced-motion: no infinite animation, no transform lift, content still fully visible.
- 5.5 Keyboard: tab through both CTAs + the section CTA; visible focus ring; no trap.
- 5.6 Screen-reader sanity: `aria-labelledby` resolves to the `<h2>`; the stat strip reads
      as "500+, Tons Recycled" not "500 Tons Recycled 100 Beneficiaries".
- 5.7 Regression: Donation2, AboutBSCT, the 6 mission/impact pages, Celebrity Notes and
      Impact Stories are pixel-identical to baseline.
- 5.8 Optional: refresh the committed `dist/` — CI rebuilds from source on push to
      `master`, so this is cosmetic.

---

## 5. Files to Modify / Create

| # | File | Action | Notes |
|---|---|---|---|
| 1 | `src/pages/Home.jsx` | Modify | Replace lines **1104–1167**; add `METRO_INITIATIVES` + `METRO_STATS` consts near line **85** |
| 2 | `src/index.css` | Modify (append) | New `.ms-*` namespace block + responsive + reduced-motion + `prefers-contrast` |
| 3 | `public/css/style.css` | Modify (delete) | Legacy `.metro-*` block **4107–4549** and metro lines **5855–5862** — gated on the grep check (3.4) |
| 4 | `public/images/q.jpeg` | Reuse (no change) | Optionally add a cropped/optimised variant if M2 needs it |
| 5 | `.kilo/plans/1793162100000-home-metro-section-redesign.md` | Create | This plan |

**Not touched:** `src/App.jsx`, `src/index.css` rules outside the new block, `Navbar`,
`Footer`, all `src/pages/Impact*.jsx`, `src/pages/Mission*.jsx`, `public/css/style.css`
outside the metro block.

---

## 6. Dependencies

- **No new npm packages.** CSS grid/flex + `clamp()` + `mask-image` (not needed here) cover
  everything. React 19 / Vite 8 / Tailwind v4 / oxlint already installed.
- **Fonts already loaded** (`index.html:9`): Montserrat, Open Sans, Poppins.
- **Font Awesome 6.5.0** CDN (`index.html:10`) — used for the pillar icons.
- **Assets**: `q.jpeg` (266 KB), `bottle.JPG` (318 KB), `yy.jpeg` (118 KB) — all present.
  M2 may need one extra image crop (a small Node script, no new dependency).
- **Routes verified present**: `/impact/bottle-crusher`, `/impact/sanitary-pad`,
  `/mission-eco`, `/donate`.
- **Deploy**: GitHub Actions `deploy-being.yml` runs `npm ci && npm run build` on push to
  `master` — no manual step, no secrets.

---

## 7. Risks

- **HIGH — Scope ambiguity.** "This section" could mean only the right-hand text column, or
  only the left media column, or the whole band. *Mitigation: Phase 1 decision gate — pick
  M1/M2/M3/M4 explicitly, and state whether the two columns are in scope, before any code.*
- **HIGH — Copy approval.** Condensing four paragraphs into a lead + 3 pillars changes
  published NGO copy. *Mitigation: Phase 2.7 keeps every factual claim; the diff is shown
  to the user for sign-off before the CSS phase starts.*
- **HIGH — Global CSS deletion.** `public/css/style.css` is shared by every page. Deleting
  lines 4107–4549 is only safe because grep proves `.metro-*` is used **only** in
  `Home.jsx`. *Mitigation: hard grep gate (3.4) immediately before the delete, plus the
  regression sweep in 5.7. If the gate fails, keep the legacy block and simply shadow it
  with the new namespace.*
- **MEDIUM — Raster infographic legibility.** `q.jpeg` carries its 3-step labels as baked
  text; it cannot be made responsive. *Mitigation: uncropped `contain` rendering + the
  M2 escape hatch (HTML-native step band); verified at 320 px in 5.2/4.4.*
- **MEDIUM — Hard-coded `#38B6FF` letterbox.** The ≤ 860 px rule paints a blue patch
  behind the `contain`ed infographic. *Mitigation: the new CSS removes `object-fit: cover`
  and the background patch entirely; `contain` on a white card instead.*
- **MEDIUM — Stats drift.** Adding numbers creates a second source of truth alongside
  `ImpactBottleCrusher.jsx` / `ImpactSanitaryPad.jsx`. *Mitigation: numbers are copied
  verbatim from those pages and verified in 4.1; no new claims are invented. (Longer term:
  hoist to `src/data/`, but that is out of scope.)*
- **MEDIUM — Missing `prefers-reduced-motion` on the current block.** The legacy section
  runs three infinite animations with no guard. *Mitigation: new block ships with a
  complete reduced-motion rule (3.8) and no infinite loops at all (D6).*
- **MEDIUM — Global `p { text-align: justify }`.** `src/index.css:23–29` justifies every
  paragraph site-wide, including the new copy. *Mitigation: scoped override in 3.10 —
  do **not** change the global rule.*
- **MEDIUM — Uncommitted working tree.** The tree already carries unrelated modifications
  (Home.jsx, style.css, index.css, Footer, Navbar, IndividualDonation, package.json,
  `bottle.JPG`). *Mitigation: keep this diff isolated; do not `git checkout` / `stash`.*
- **LOW — Cascade order.** `src/index.css` is injected after `public/css/style.css`, so the
  new namespace wins ties — but verify in the **production build**, not just dev.
- **LOW — `Home.jsx` file size.** Already ~1800 lines. *Mitigation: data-driven consts keep
  the new markup compact.*
- **LOW — Stale committed `dist/`.** *Mitigation: CI rebuilds; optional refresh (5.8).*
- **LOW — Third-party logos.** The MMRDA / Maha Mumbai Metro marks are baked into `q.jpeg`
  (no separate asset, no licence file in repo). *Mitigation: unchanged usage, no new
  endorsement implied — do not extract them into a separate brand asset.*

---

## 8. Estimated Complexity

**MEDIUM** — ~2.5 to 3.5 hours of focused work (M1 / M4). **MEDIUM–HIGH** — ~4 to 5 hours
(M2, includes the image work).

| Phase | Estimate |
|---|---|
| Phase 0 — Pre-flight | 10 min |
| Phase 1 — Direction lock | 5 min (user input) |
| Phase 2 — Content + markup | 35 min |
| Phase 3 — CSS rebuild (desktop + 3 breakpoints + reduced-motion + contrast) | 60 min |
| Phase 4 — Polish & content QA | 25 min |
| Phase 5 — Verification + regression | 35 min |

---

## 9. Validation Checklist

1. The section renders in the new treatment, in its original DOM position.
2. The infographic is **not cropped**; the MMRDA / Maha Mumbai Metro band is visible.
3. Both initiative photos load, are captioned, and link to the correct pages.
4. Stat strip shows 500+ / 100+ / 10+ / 50K+ exactly as published on the impact pages.
5. No grammar break; all facts from the original 4 paragraphs are preserved.
6. CTA 1 → `/impact/bottle-crusher`, CTA 2 → `/impact/sanitary-pad`, section CTA → `/mission-eco`.
7. No element-level horizontal overflow at 1440 / 1024 / 768 / 375 / 320 px.
8. Text meets AA contrast; `:focus-visible` visible on all three CTAs;
   `aria-labelledby` resolves to the `<h2>`.
9. Reduced-motion → no infinite animation, no transform lift, all content visible.
10. `npm run build` and `npm run lint` pass; **zero 404s** in the network tab.
11. Donation2, AboutBSCT, the 6 mission/impact pages, Celebrity Notes and Impact Stories
    are pixel-identical to baseline.
12. Grep gate (3.4) confirmed before any legacy `.metro-*` CSS was deleted.

---

**WAITING FOR CONFIRMATION**: Proceed with this plan? (yes / no / modify — and confirm
**M1 / M2 / M3 / M4** + D1–D7)

---

## 10. Verification Report (executed against the shipped implementation)

### 10.1 Gates that PASSED

| Gate | Result |
|---|---|
| `npm run build` | **PASS** — 78 modules, 3.73 s, `dist/assets/index-CP1bguMl.css` 35.73 kB |
| `npm run lint` (oxlint) | **PASS** — warnings only, all pre-existing (no `.ms-*` related) |
| **3.4** grep gate — `.metro-*` class usages in `src/` | **PASS** — only image *paths* (`/images/metro/…`) and a CSS comment remain |
| **3.2** legacy CSS retired — `.metro*` in `public/css/style.css` | **PASS** — 0 hits; block `4107–4549` + `5855–5862` removed |
| Cascade — new namespace wins | **PASS** — `.ms-*` lives in `src/index.css` (loaded after `style.css`) |
| CTA targets resolve | **PASS** — `/impact/bottle-crusher`, `/impact/sanitary-pad`, `/mission-eco` all in `App.jsx` |
| Stats match source pages | **PASS** — 500+ Tons Recycled / 10+ Machines Installed / 50K+ Women Benefited / 100% Eco-Friendly all verbatim from `ImpactBottleCrusher.jsx` + `ImpactSanitaryPad.jsx` |
| Grammar fix | **PASS** — "dedicated Is to transformed" → "dedicated to transforming" (`Home.jsx:1142`) |
| Dead `.metro-hero-overlay` | **PASS** — removed |
| Infographic legibility | **PASS** — baked raster text re-expressed as real HTML (`METRO_STEPS`, `Home.jsx:93–118`) |
| Reduced-motion | **PASS** — `src/index.css:1735–1751` guards all `.ms-*` transforms; no infinite loops |
| `prefers-contrast: more` | **PASS** — `src/index.css:1754–1761` |
| Global `p { text-align: justify }` not touched | **PASS** — overridden locally at `.ms-section { text-align: left; hyphens: none }` |

### 10.2 What shipped

| Plan item | Shipped as |
|---|---|
| Phase 2.1 | `METRO_STEPS` + `METRO_INITIATIVES` + `METRO_STATS` consts — `Home.jsx:93–145` |
| Phase 2.3 | `<section className="ms-section" aria-labelledby="ms-title">` — `Home.jsx:1129` |
| Phase 2.4 | `.ms-head` + `.ms-eyebrow` + `.ms-eyebrow-line` + `<h2 id="ms-title">` + `.ms-lead` |
| Phase 2.5 | `.ms-steps` (3-step band, `Home.jsx:1149–1162`) + `.ms-cards` (2 initiative cards, `1166–1181`) |
| Phase 2.6 | `.ms-stats` (4-up, `1185–1192`) + `.ms-pillars` (3, `1194–1231`) + `.ms-primary-cta` → `/mission-eco` (`1233–1236`) |
| Phase 2.9 | `aria-labelledby`, `alt` on all 5 images, `loading="lazy"` + `decoding="async"`, real `<Link>` CTAs |
| Phase 3.3 | `.ms-*` in `src/index.css:1267–1761` — `#f6f9fb` canvas, `#315371`/`#00a2d9` system palette, `.celebrity-post-card` recipe |
| Phase 3.5 | Step images are **new** PNGs (`public/images/metro/metro-step-{1,2,3}-*.png`, 600×600, extracted by `scripts/extract-metro-steps.cjs` from `q.jpeg` and re-centred on the exact `#38B6FF` source blue so they blend seamlessly into the step cards) |
| Phase 3.7 | Ladder: 3-up steps → column at ≤ 1099 px → 1-up at ≤ 767 px; body 2-col → 1-col at ≤ 1023 px; stats 4 → 2 cols at ≤ 767 px; ≤ 400 px micro-tune |
| Phase 3.1/3.6/3.8 | `src/index.css:1267–1761` |

**Deviation from plan (accepted):** the raw `q.jpeg` infographic is no longer shown as a
hero image. It was **deconstructed** into three standalone step PNGs so the process
narrative becomes real, responsive, accessible HTML. `q.jpeg` remains in the repo
unused. The MMRDA / Maha Mumbai Metro logo band from the infographic was therefore
**dropped** from this section (D7 not satisfied) — it is still visible on the source
infographic used elsewhere.

---

## 11. Open Defects (Phase 6 — needs approval)

> These were **not** present in the legacy section; the new design introduced them.
> The legacy `.metro-content p` used `#4a5a6a` on a light gradient and its CTA used
> `#00a3da` — so the CTA contrast class of problem pre-existed site-wide, but the
> **step cards** and **stat labels** are new.

### 11.1 MEDIUM — 4 WCAG AA contrast failures in the new `.ms-*` block

Measured with the WCAG 2.x relative-luminance formula (values below are computed, not
estimated):

| Selector | Pair | Ratio | Required | Verdict |
|---|---|---|---|---|
| `.ms-step-title` (17px 800), `.ms-step-desc` (12px) | `#ffffff` on `#38b6ff` | **2.26:1** | 4.5:1 | **FAIL** |
| `.ms-step-index` (10px) | `#ffffff` @ .85 on `#38b6ff` | **1.98:1** | 4.5:1 | **FAIL** |
| `.ms-cta` label (12px 700) | `#ffffff` on `#00a2d9` | **2.93:1** | 4.5:1 | **FAIL** |
| `.ms-cta:hover` label | `#ffffff` on `#0086b3` | **4.15:1** | 4.5:1 | **FAIL** |
| `.ms-stat-label` (10px 600) | `#8c9aa6` on `#f6f9fb` | **2.73:1** | 4.5:1 | **FAIL** |
| `.ms-eyebrow` (10px 800) | `#00a2d9` on `#f6f9fb` | **2.77:1** | 4.5:1 | **FAIL** |
| `.ms-lead` / `.ms-pillar-text` / `.ms-card-blurb` | `#657384` on `#f6f9fb` | 4.58:1 | 4.5:1 | PASS (marginal) |
| `.ms-stat-value`, `.ms-pillar-title` | `#315371` on `#f6f9fb` | 7.62:1 | 4.5:1 | PASS |
| `.ms-primary-cta` | `#ffffff` on `#315371` | 8.06:1 | 4.5:1 | PASS |

**Recommended fixes (all verified):**

| # | Fix | Change | New ratio |
|---|---|---|---|
| F1 | Step cards → **navy text** instead of white | `.ms-step-title`, `.ms-step-desc`, `.ms-step-index` → `color: #03163E` | **7.83:1** (AAA) |
| F2 | CTA → darken the base, keep hover darker | `.ms-cta { background: #00708f }`, `:hover { background: #005f80 }` | **5.65:1** |
| F3 | Stat label → darken | `.ms-stat-label { color: #5f6f7d }` | **4.90:1** |
| F4 | Eyebrow → darken | `.ms-eyebrow`, `.ms-eyebrow-line { color/background: #00708f }` | **5.65:1** |

F1 requires **no asset change** — the extracted PNGs keep their `#38B6FF` background and
the card keeps `background: #38b6ff`; only the text colour flips to navy.

### 11.2 LOW — invalid HTML nesting

`Home.jsx:1156–1159` — `<span className="ms-step-text">` wraps `<h3>` and `<p>`.
`<span>` accepts only **phrasing content**; `<h3>` and `<p>` are flow content, so this is
a spec violation (browsers render it, but it is invalid and can bite in future DOM
refactors).
**Fix:** change that one element to `<div className="ms-step-text">` (CSS already sets
`display: flex`, so no visual change).

### 11.3 LOW — list semantics lost to `list-style: none`

`src/index.css:1342` (`.ms-steps`), `1542` (`.ms-stats`), `1575` (`.ms-pillars`) all set
`list-style: none`. In Safari/VoiceOver this **removes the list role**, so the three
step headings, four stats and three pillars are announced as loose text with no
count/position.
**Fix:** add `role="list"` to the `<ol className="ms-steps">`, `<ul className="ms-stats">`
and `<ul className="ms-pillars">` elements.

### 11.4 LOW — dead font stack entry

`src/index.css:1366` — `.ms-step-index` declares `'JetBrains Mono', 'Poppins', monospace`
but **JetBrains Mono is not loaded** (`index.html:9` loads only Montserrat, Open Sans,
Poppins). It falls back to Poppins, so nothing breaks; the first entry is dead.
**Fix:** drop `'JetBrains Mono',` from the stack.

### 11.5 INFO — `q.jpeg` now unused

`public/images/q.jpeg` (266 KB) is no longer referenced by the homepage. It is still
available as a source asset for `scripts/extract-metro-steps.cjs`. No action required;
do **not** delete it, because the extraction script reads from it.

### 11.6 Phase 6 — Step Plan

- 6.1 Apply **F1** — `.ms-step-title` / `.ms-step-desc` / `.ms-step-index` → `#03163E`
- 6.2 Apply **F2** — `.ms-cta` → `#00708f` / hover `#005f80`
- 6.3 Apply **F3** — `.ms-stat-label` → `#5f6f7d`
- 6.4 Apply **F4** — `.ms-eyebrow` + `.ms-eyebrow-line` → `#00708f`
- 6.5 Fix **11.2** — `<span className="ms-step-text">` → `<div>`
- 6.6 Fix **11.3** — add `role="list"` to the three list elements
- 6.7 Fix **11.4** — remove `'JetBrains Mono',` from the stack
- 6.8 Re-run `npm run build` + `npm run lint`
- 6.9 Re-measure all 6 failing pairs → confirm every one is now ≥ 4.5:1
- 6.10 Visual regression pass at 1440 / 1024 / 767 / 375 / 320 px (F1 changes the step
      cards from white-on-blue to navy-on-blue — confirm the extracted PNGs still blend
      seamlessly into `#38b6ff`)
- 6.11 Confirm no neighbouring section changed (Donation2, AboutBSCT, the 6 mission
      pages, Celebrity Notes, Impact Stories)

### 11.7 Estimated complexity of Phase 6

**LOW** — ~20 minutes. 4 CSS colour changes, 1 element rename, 3 attribute additions,
1 stack edit, plus build + lint + a contrast re-measure and a visual pass.

