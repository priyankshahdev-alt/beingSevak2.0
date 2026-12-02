# Plan: Homepage UI Redesign — "OUR PARTNERS" + Impact Stats Section

## Goal
Change the UI of the homepage **"OUR PARTNERS"** section **and** the **"11 Years of Impact"**
stats section. Both live adjacent to each other on `src/pages/Home.jsx` (partners at
lines 1413–1435, impact stats at 1437–1500). Ship a production-grade, accessible,
fully responsive result. Scope is TWO sections on ONE page.

---

## 1. Current State (verified by reading the code)

### 1a. OUR PARTNERS — `src/pages/Home.jsx:1413–1435`

```
<section className="projects-section">          <-- GLOBAL class, also used by Donation2.jsx:359
  <div className="projects-hero">                <-- GLOBAL class
    <img src="banner.jpg" alt="Our Partners" />  <-- *** FILE DOES NOT EXIST -> 404 ***
    <div className="overlay"><h1>OUR <span>PARTNERS</span></h1></div>
  </div>
  <div className="partners-marquee">
    <div className="partners-track">             <-- flex, width:max-content, animation partnersScroll 30s linear infinite
      <div className="projects-grid">   25 x <div className="project-card"><img src="images/N"/></div>
      <div className="projects-grid duplicate"> 25 x same (duplicate for seamless loop)
    </div>
  </div>
</section>
```

| Item | Detail |
|---|---|
| Markup | `Home.jsx` **1413–1435** |
| CSS | `public/css/style.css` **1321–1420** (`.projects-section`, `.projects-hero`, `.projects-grid`, `.partners-marquee`, `.partners-track`) and **1423–1466** (`.project-card`) |
| Logos | 25 files in `public/images/`: `1.jpg`–`10.jpg`, `11.png`–`25.png` — all present, sizes 26 KB–2.2 MB |
| Heading | `<h1>` (second `h1` on the page — see Risks) |
| Animation | `partnersScroll` keyframes, `translateX(0) → translateX(-50%)`, 30 s linear infinite |
| Duplicate hiding | `style.css:1383–1384` → `.partners-track .duplicate { display:none }` at ≤768 px and ≤600 px |

### 1b. Impact Stats — `src/pages/Home.jsx:1437–1500`

| Item | Detail |
|---|---|
| Markup | `<section className="impact-section imp-impact" ref={impactRef} aria-labelledby="imp-title">` |
| Data | `Home.jsx` **73–85** — `IMPACT_STATS` array (5 metrics: 10,00,000 / 20,000 / 12 / 4,500 / 3,00,000) |
| Odometer helpers | `Home.jsx` **4–70** — `formatIndian`, `odoSpins`, `buildStrip`, `buildOdometer` (pure JS, digit-wheel generator) |
| Trigger | `Home.jsx` **232–251** — `IntersectionObserver` (threshold 0.3) adds `.is-visible` to the section root |
| CSS | `public/css/style.css` **1932–2249** — namespace `.imp-*` (dark navy gradient, glass bento, digit wheels) |
| Animation | CSS `transform: translateY(calc(var(--odo-final) / var(--odo-count) * -100%))` — **math verified correct** |
| A11y | `.imp-odo` is `aria-hidden`; `.imp-sr-only` carries `formatIndian(value)+` for screen readers |
| Visual language | Currently **dark navy glassmorphism** — this does NOT match the site's newest **light editorial** sections (`.impact-stories`, `.celebrity-notes-section` in `src/index.css`) |

### 1c. Verified build / cascade facts

- `npm run build` → **PASSES** on the current tree (78 modules, ~3.2 s). Baseline is green.
- `public/css/style.css` is a `<link>` in `index.html` **line 11**; `src/index.css` is bundled to
  `/assets/index-*.css` and injected at `dist/index.html` **line 17** → **`src/index.css` always
  wins cascade ties** (also true in dev, where Vite injects it via JS at runtime).
- `.impact-section` is a global base class also used by 6 mission pages
  (`MissionAurat`, `MissionBezubaan`, `MissionAtmanirbhar`, `MissionVidhya`, `SevakSevaKendra`,
  `MissionWellness`) — **never edit it**.
- `.project-card` and `.projects-section` are global and re-scoped inside
  `src/pages/Donation2.jsx` (**201–328**, **359**) — editing the global rules breaks the donation page.
- `banner.jpg` does not exist anywhere in the repo (verified by recursive search of `public/`).

---

## 2. Requirements Restatement

Redesign two adjacent homepage sections so they look deliberately new, match the site's
modern editorial design language, and are accessible:

**OUR PARTNERS**
1. Replace the flat 150 px blue-gradient banner with a designed section header
   (eyebrow + heading + supporting line + optional "Become a Partner" CTA).
2. Replace the raw scrolling-logo strip with a considered partner rail: masked/faded edges,
   hover pause, grayscale→colour on hover, correct seamless loop on every breakpoint.
3. Remove the broken `banner.jpg` request (use a real image or a pure CSS surface).
4. Keep all 25 partner logos, in the same order.

**Impact Stats**
5. Change the visual treatment of "11 Years of Impact" (currently dark glass bento) so it
   matches the modern sections. The five metrics, the odometer animation and the
   `IntersectionObserver` trigger are preserved.
6. Both sections must work at 1440 → 320 px with no horizontal overflow, and honour
   `prefers-reduced-motion`.

**Constraints**
7. Touch **nothing else** — no other page, no header/footer, no shared global CSS rules.
8. No new npm packages. No new image uploads required (existing logos are reused).

---

## 3. Design Direction (DECISION GATE — pick before coding)

### PARTNERS

**P1 — "Trust Rail" (RECOMMENDED)** · light editorial header + single masked marquee row
```
┌────────────────────────────────────────────────────────────────────┐
│  ● OUR NETWORK                                                      │
│  Partners & Allies                                                  │
│  Working with corporates, institutions and community groups to      │
│  scale every mission.                        [Become a Partner →]  │
├────────────────────────────────────────────────────────────────────┤
│  ░░░░░░░░  (logo) (logo) (logo) (logo) (logo) … (logo)  ░░░░░░░░  │
│  ↑ edges fade out via mask-image · pauses on hover                 │
└────────────────────────────────────────────────────────────────────┘
```
- Background `#f6f9fb` (or white), navy `#315371` display type, cyan `#00A2D9` hairline accents.
- Logos monochrome (`grayscale(1)`, `opacity .72`) → full colour + lift on hover.
- Masked edges, 30 s loop, hover/focus pause, reduced-motion → static scrollable row.
- Logo tile 132 px desktop → 104 px tablet → 88 px mobile; `object-fit: contain`.

**P2 — "Counter-scroll Duo"** · two rows scrolling in opposite directions, alternating
light/dark surfaces. More premium, more motion, higher motion-sensitivity risk.

**P3 — "Static Logo Wall"** · responsive grid of all 25 logos (5 → 4 → 3 → 2 cols), no motion
at all. Best accessibility, tallest section, no "partner showcase" feel.

### IMPACT STATS

**S1a — "Light Ledger + Odometer" (RECOMMENDED)** · keep the digit-wheel animation, replace the
dark glass surface with the light editorial ledger: `#f6f9fb` canvas, hairline-ruled row,
navy `#315371` numbers (≈7.6:1, AAA), gold `#D4AF37` "11 YEARS" badge, cyan only on rules.
Matches `.impact-stories` / `.celebrity-notes-section` directly.

**S1b — "Light Ledger, plain numbers"** · same layout but the odometer is dropped for a simple
eased count-up. Lighter DOM, no digit-wheel machinery.

**S2 — "Refine current dark bento"** · keep the dark navy odometer as-is; polish spacing,
type scale and hover only. Lowest effort — pick this if the stats section was *not* the
thing you wanted changed.

**S3 — "Dark cinematic"** · keep dark, add a community photo backdrop at ~18 % opacity + gold accents.

### Micro-decisions (bundled)

| # | Decision | Default |
|---|---|---|
| D1 | Number grouping | Keep **en-IN** (`10,00,000`) — matches current odometer |
| D2 | Keep odometer? | **Yes** (S1a) |
| D3 | Partners CTA | "Become a Partner →" → `/ngo-collaboration` (verify route) |
| D4 | Logos monochrome by default? | **Yes**, colour on hover |
| D5 | Partners header background | **No photo** — pure CSS surface (no `banner.jpg` exists) |

---

## 4. Implementation Phases

### Phase 0 — Pre-flight & baseline (no visual change)
- 0.1 Capture baseline screenshots of both sections at 1440 / 768 / 375 px for A/B.
- 0.2 `npm run build` — **already verified green**. `npm run lint` (oxlint) baseline.
- 0.3 Freeze the regression list: `Donation2.jsx` (`.projects-section`, `.project-card`),
      `AboutBSCT.jsx` + 6 mission pages (`.impact-section`), `Home.jsx` ticker/stories.
- 0.4 Confirm the exact route/target for the partners CTA.

### Phase 1 — Direction lock (decision gate)
- 1.1 User selects **P1 / P2 / P3** for partners.
- 1.2 User selects **S1a / S1b / S2 / S3** for the impact stats.
- 1.3 Confirm D1–D5 defaults (or override).
- 1.4 Freeze the design — no structural changes after this phase.

### Phase 2 — Partners markup rebuild (`src/pages/Home.jsx:1413–1435`)
- 2.1 Add a module-scope `PARTNER_LOGOS` const (25 entries) next to `IMPACT_STATS` (line 73)
      so the logo list is data-driven and future edits are one line.
- 2.2 Replace the `<section className="projects-section">` with
      `<section className="partners-section" aria-labelledby="partners-title">` — **new namespace**;
      `.projects-section` must stay untouched (Donation2.jsx depends on it).
- 2.3 New header block: eyebrow (`● OUR NETWORK`), `<h2 id="partners-title">`, one supporting
      line, optional CTA link.
- 2.4 New rail markup, mirroring the **already-correct** ticker pattern at `Home.jsx:610–634`:
      `.partners-rail > .partners-rail-track > [0,1].map(loop => .partners-rail-group > logos)`.
      **Both groups are always rendered** — this is what fixes the current mobile `-50 %` bug.
- 2.5 Remove the `<img src="banner.jpg">` (404). If a photo header is chosen, point it at a
      real asset in `public/images/` instead.
- 2.6 Logo `<img>`: `loading="lazy"`, `decoding="async"`, `alt=""` (decorative — no partner
      names exist in the repo).
- 2.7 Keep the section in the **same DOM position** (after the circle-card projects block,
      before the IMPACT STATS section).

### Phase 3 — Partners CSS (`src/index.css`, new `.partners-*` namespace)
- 3.1 Append the `.partners-*` block to `src/index.css` next to `.impact-ticker` / `.impact-stories`.
      **Do not edit** `public/css/style.css:1321–1420` (shared with Donation2.jsx).
- 3.2 Rail: `overflow: hidden` + `mask-image` edge fade — copy the proven
      `.impact-ticker-viewport` recipe (`src/index.css:150–168`).
- 3.3 Track: `width: max-content`, `animation: partnersRailScroll 30s linear infinite`,
      `translateX(-50%)`, `will-change: transform`;
      `animation-play-state: paused` on `:hover` **and** `:focus-within`.
- 3.4 Logo tile: `grayscale(1)` + `opacity .72` → `grayscale(0)` + lift/scale on hover;
      `object-fit: contain` inside a fixed-height tile so mixed aspect ratios align.
- 3.5 `@media (prefers-reduced-motion: reduce)` → `animation: none`, `overflow-x: auto` on the
      viewport, `mask-image: none` (exact recipe at `src/index.css:280–291`).
- 3.6 Responsive ladder: tile 132 → 104 → 88 px; header type `clamp()`; padding 88 px 6 % → 48 px 18 px.
- 3.7 `:focus-visible` ring on the CTA; AA contrast on all text.

### Phase 4 — Impact stats rework (`public/css/style.css:1932–2249`)
- 4.1 **S2 / S3** — skin-only edits inside the existing `.imp-*` block. Markup unchanged.
- 4.2 **S1a / S1b** — new light ledger rules. Replace the `.imp-*` surface rules but **keep**:
      the `.imp-odo-strip` transform maths, the `.is-visible` selector, the `.imp-sr-only` block,
      and the responsive/reduced-motion blocks (relocated, not deleted).
- 4.3 Contrast audit (must be re-checked when the palette flips light↔dark):
      navy `#315371` on `#f6f9fb` ≈ 7.6:1 (AAA); cyan `#00A2D9` on light ≈ 2.7:1 → **accents only,
      never body text or large numerals on light**.
- 4.4 `prefers-contrast: more` fallback (solid borders instead of hairlines).
- 4.5 Keep `IntersectionObserver` (`Home.jsx:232–251`) and the `impactRef` binding untouched.

### Phase 5 — Verification
- 5.1 `npm run build` succeeds; `npm run lint` clean.
- 5.2 Visual pass at 1440 / 1280 / 1024 / 768 / 414 / 375 / 320 px — no horizontal overflow
      (note: `body { overflow-x: hidden }` in `src/index.css:18` masks page-level overflow, so
      check the *elements*, not the scrollbar).
- 5.3 Rail: seamless loop (no blank half-cycle), pauses on hover, correct on mobile,
      reduced-motion → static scrollable row.
- 5.4 Stats: odometer lands on the right digits (spot-check `10,00,000`, `4,500`, `20,000`,
      `12`, `3,00,000`); reduced-motion → instant.
- 5.5 Regression: Donation2, AboutBSCT, the 6 mission/impact pages, Home ticker/stories —
      all pixel-identical to baseline.
- 5.6 A11y: heading order, `aria-labelledby`, alt text, `:focus-visible`, WCAG 2.2.2 pause
      mechanism present, reduced-motion honoured.
- 5.7 Network tab: **zero 404s** (confirm `banner.jpg` gone, all 25 logos resolve).
- 5.8 Optional: refresh the committed `dist/` — CI rebuilds from source on push to `master`,
      so this is cosmetic.

---

## 5. Files to Modify / Create

| # | File | Action | Notes |
|---|---|---|---|
| 1 | `src/pages/Home.jsx` | Modify | Lines 1413–1435 (partners markup) + new `PARTNER_LOGOS` const near line 73; impact markup only if S1b |
| 2 | `src/index.css` | Modify (append) | New `.partners-*` namespace block + responsive + reduced-motion |
| 3 | `public/css/style.css` | Modify (scoped) | Only the `.imp-*` block 1932–2249, **only** if S1/S3 chosen. `.projects-*` rules 1321–1420 stay untouched |
| 4 | `.kilo/plans/1793200000000-home-partners-and-impact-ui-redesign.md` | Create | This plan |

---

## 6. Dependencies

- **No new npm packages.** CSS animations + `mask-image` + `IntersectionObserver` cover everything.
- **Fonts already loaded** (`index.html:9`): Montserrat, Open Sans, Poppins.
- **Font Awesome 6.5.0** CDN (`index.html:10`) — only if new icons are added.
- **Assets**: 25 partner logos already in `public/images/` (`1.jpg`–`10.jpg`, `11.png`–`25.png`).
  **No new uploads required** unless a photo header is chosen and no suitable image exists.
- **Tooling**: Node 20, Vite 8, React 19, Tailwind v4, oxlint (`npm run lint`).
- **Deploy**: GitHub Actions `deploy-being.yml` runs `npm ci && npm run build` on push to
  `master` — no manual step, no secrets.

---

## 7. Risks

- **HIGH — Global class collisions.** `.projects-section`, `.projects-hero`, `.projects-grid`,
  `.project-card` are global and re-scoped inside `Donation2.jsx:201–328, 359`. Editing the
  global rules breaks the donation page. *Mitigation: new `.partners-*` namespace; legacy rules
  untouched; explicit regression check 5.5.*
- **HIGH — Scope ambiguity.** "This section" could mean the impact-stats section *or* the
  partners section (or both). *Mitigation: Phase 1 decision gate — pick P* and S* explicitly
  before any code is written.*
- **HIGH — Cascade order.** `src/index.css` is injected after `public/css/style.css`
  (verified in `dist/index.html` lines 11 vs 17), so a legacy `.projects-*` rule could still
  bleed into the new section if any class name is reused. *Mitigation: 100 % unique class
  names; verify in the production build, not just dev.*
- **MEDIUM — Existing mobile marquee bug.** `style.css:1383–1384` hides the duplicate group at
  ≤768 px, so `translateX(-50 %)` scrolls only half the logo row and then shows empty space for
  the rest of the 30 s cycle. *Mitigation: always render both groups (2.4).*
- **MEDIUM — Broken hero image.** `banner.jpg` does not exist → 404 on every page load
  (masked visually by the opaque gradient overlay). *Mitigation: remove the `<img>` (2.5). If the
  banner look must be kept, a real asset has to be supplied.*
- **MEDIUM — Motion sensitivity / WCAG 2.2.2.** The current rail never pauses and ignores
  `prefers-reduced-motion`. *Mitigation: hover/focus pause (3.3) + reduced-motion fallback (3.5).*
- **MEDIUM — Logo weight.** The PNGs run up to 2.2 MB each; a 25-logo rail is a heavy payload.
  *Mitigation: `loading="lazy"` + `decoding="async"`; optionally request optimised WebP assets.*
- **MEDIUM — No partner metadata.** There are no partner names or URLs anywhere in the repo, so
  logos cannot be linked or given meaningful alt text without new content. *Mitigation: decorative
  `alt=""`; treat "Become a Partner" CTA as the only interactive element.*
- **LOW — Heading hierarchy.** The partners block currently uses a second `<h1>` on the page.
  *Mitigation: the redesign uses `<h2>`.*
- **LOW — Uncommitted working tree** already contains unrelated modifications (Home.jsx,
  style.css, index.css, Footer, Navbar, IndividualDonation, package.json, images).
  *Mitigation: keep this diff isolated; do not `git checkout` / `stash` existing work.*
- **LOW — Stale committed `dist/`.** *Mitigation: CI rebuilds; optional refresh (5.8).*
- **LOW — Home.jsx size.** The file is already ~1,900 lines. *Mitigation: data-driven arrays, keep
  the new markup compact.*

---

## 8. Estimated Complexity

**MEDIUM–HIGH** — ~3 to 4.5 hours of focused work.

| Phase | Estimate |
|---|---|
| Phase 0 — Pre-flight | 10 min |
| Phase 1 — Direction lock | 5 min (user input) |
| Phase 2 — Partners markup | 30 min |
| Phase 3 — Partners CSS (desktop + 3 breakpoints + reduced-motion) | 60 min |
| Phase 4 — Impact stats rework | 20 min (S2/S3) — 75 min (S1a/S1b) |
| Phase 5 — Verification + regression | 35 min |

---

## 9. Validation Checklist

1. "OUR PARTNERS" renders the new header + rail; all 25 logos present, in order.
2. No 404s in the network tab; `banner.jpg` no longer requested.
3. Rail loops seamlessly with no blank half-cycle at every breakpoint ≥ 320 px.
4. Rail pauses on hover and on keyboard focus; reduced-motion → static scrollable row.
5. "11 Years of Impact" renders with the chosen (S*) direction; five metrics unchanged.
6. Odometer lands on the correct digits; reduced-motion → instant.
7. No horizontal overflow at 1440 / 1024 / 768 / 375 / 320 px.
8. Text meets AA contrast; `:focus-visible` visible; `aria-labelledby` resolves.
9. Donation2, AboutBSCT and the 6 mission/impact pages are pixel-identical to baseline.
10. `npm run build` and `npm run lint` pass.
11. No edits to the legacy `.projects-*` / `.project-card` / `.impact-section` rules.

---

**WAITING FOR CONFIRMATION**: Proceed with this plan? (yes / no / modify — and confirm **P1/P2/P3**
for partners + **S1a/S1b/S2/S3** for the impact stats + D1–D5)
