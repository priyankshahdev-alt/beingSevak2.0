# Plan: Redesign "11 Years of Impact" Stats Section (Home)

## Goal
Replace the current blue-glassmorphism stats grid on the homepage with a visually distinct,
production-grade "Impact Ledger" section — same five numbers, new UI, real count-up animation,
full responsive + a11y treatment. Scope is ONE section on ONE page.

---

## 1. Current State (verified)

| Item | Detail |
|---|---|
| Markup | `src/pages/Home.jsx` **lines 1356–1386** (`<section className="impact-section" ref={impactRef}>`) |
| Legacy CSS | `public/css/style.css` **lines 1834–1896** (`.impact-section`, `.stats-grid`, `.stat-item`, `.stat-num`, `.stat-label`) |
| Legacy CSS (responsive) | `style.css` **5382** (≤1100px → 2 cols), **5481–5488** (≤600px → 2 cols, smaller type) |
| Animation | `Home.jsx` **81–82** (`impactRef`, `impactAnimated`) + **150–164** (IntersectionObserver, `threshold: 0.3`) |
| Dead code | `Home.jsx` **327–331** `animateCounter()` helper (returns target as-is, never animates); `data-target` attrs on `.stat-num` are never read. Numbers currently FLIP `0 → final` instantly — there is **no real count-up today**. |
| Section position | Between "OUR PARTNERS" marquee (~1333–1354) and "DONOR TESTIMONIALS" (~1391) |

### Collision constraints (critical)
- `.stats-grid` / `.stat-item` / `.stat-num` / `.stat-label` are **global** in `style.css` and are
  also used by `src/pages/AboutBSCT.jsx` (lines 375–387, scoped overrides under `.about-page`).
  → **Do NOT edit those global rules.**
- `.impact-section` is a **global** rule used by Home *and* base-styled in mission pages
  (`MissionAurat`, `MissionBezubaan`, `MissionAtmanirbhar`, `MissionVidhya`, `SevakSevaKendra`).
- `.impact-stats` class name is **already taken** (`aurat.css`, `Wellness.css`, `Rozgaar Booth.css`,
  and live inline styles in `src/pages/ImpactRozgaarBooth.jsx` line 32).
- → New section MUST use a fresh namespace: **`.impact-ledger`** (+ BEM children). Verified unused repo-wide.

---

## 2. Requirements Restatement

Rebuild the homepage "11 Years of Impact" section so it:

1. Still shows the exact five metrics: `20,000` Women Supported, `12` States Connected,
   `4,500` Support Programs, `300,000` Supported Children, `1,000,000` Beneficiaries Reached,
   under the headline "11 Years of Impact" and subline
   "Since 2015, Being Sevak has been serving communities across India".
2. Looks materially different from the current saturated-blue gradient + frosted-glass card grid,
   and instead matches the site's **newest editorial design language**
   (`src/index.css` → `.impact-stories`, `.impact-ticker`, `.celebrity-notes-section`).
3. Uses the established brand system: navy `#315371`, deep navy `#03163E`, cyan `#00A2D9`,
   gold `#D4AF37`, light bg `#f4f7fb`, Montserrat (display) + Open Sans (body).
4. Animates properly: real eased count-up, staggered per stat, triggered on scroll into view,
   and honours `prefers-reduced-motion`.
5. Is fully responsive (5 → 3 → 2 → 1 columns) with no horizontal overflow at 320px.
6. Is accessible: semantic list markup, AA contrast, no colour-only meaning, `tabular-nums`
   to stop number jitter.
7. Touches **nothing else** on the site — no other page, no header/footer, no global CSS rules.

---

## 3. Design Direction (DECISION GATE — pick one before coding)

### Option A — "Impact Ledger" (RECOMMENDED, editorial light)
Light `#f6f9fb` canvas, hairline-ruled counter row, navy display numbers, cyan accents, gold
"11 YEARS" badge. Matches the Impact Stories / ticker sections directly above/below.

```
● OUR REACH · EST. 2015 — 2026            [ 11 YEARS ]
11 Years of Impact
Since 2015, Being Sevak has been serving communities across India
──────────────────────────────────────────────────────────────
20,000    │ 12     │ 4,500   │ 3,00,000 │ 10,00,000
WOMEN     │ STATES │ PROGRAMS│ CHILDREN │ BENEFICIARIES
SUPPORTED │ CONN.  │         │ SUPPORTED│ REACHED
──────────────────────────────────────────────────────────────
[ Support this impact → ]
```

- Numbers: Montserrat 900, `clamp(38px, 5.4vw, 76px)`, navy `#315371`, `font-variant-numeric: tabular-nums`.
- Labels: uppercase, 10–11px, `letter-spacing: 1.8px`, `#687b8b`.
- Separators: 1px vertical hairlines between columns (removed on mobile).
- Hover/focus: number → cyan `#0091C4`, 2px cyan rule grows under it, 2px lift.
- Background: `#f6f9fb` + faint radial cyan glow top-right + optional 18%-opacity photo from `public/images/`.

### Option B — "Dark Navy Feature Band"
Keeps a dark navy band (rhythm with the ticker) but breaks the flat 5-card row: hero number
`10,00,000 Beneficiaries Reached` at 2× on the left, four supporting numbers in a 2×2 hairline grid
on the right, gold badge, faint background photo at ~18% opacity.

### Option C — "Photo-Backed Overlay Cards"
Full-bleed community photo + navy overlay; headline left, five glass cards right. Closest to the
current section's DNA (still card-based) but far more premium.

**Micro-decisions bundled with the direction choice**
| # | Decision | Default |
|---|---|---|
| D1 | Number grouping | `Intl.NumberFormat('en-IN')` → `20,000 / 3,00,000 / 10,00,000` (switch to `'en-US'` → `300,000 / 1,000,000`) |
| D2 | `+` suffix on numbers | No (labels stay clean) |
| D3 | Icons per stat | No — hairline editorial, no icons |
| D4 | CTA under the row | Yes: "Support this impact →" → `/quick-donate` |
| D5 | Eyebrow text | "OUR REACH · EST. 2015 — 2026" (avoids duplicating the existing "OUR IMPACT" ticker strip at `Home.jsx:523`) |

---

## 4. Implementation Phases

### Phase 0 — Pre-flight & baseline (no visual change)
- 0.1 Record baseline screenshots of the current section at 1440 / 768 / 375 px for A/B comparison.
- 0.2 Confirm `npm run build` passes pre-change (baseline) and `npm run lint` (oxlint) is clean.
- 0.3 Confirm which pages reference the legacy classes (AboutBSCT + 5 mission pages) so the
      regression check list in Phase 5 is exact.

### Phase 1 — Direction lock (decision gate)
- 1.1 User selects Option A / B / C (or supplies a custom direction).
- 1.2 User confirms D1–D5 defaults (or overrides).
- 1.3 Freeze the design: no further structural changes after this phase.

### Phase 2 — Markup rebuild (`src/pages/Home.jsx`)
- 2.1 Add a module-scope `IMPACT_STATS` array (`{ value, label, note }` × 5) at the top of the file
      so the markup is data-driven and future edits are one-line.
- 2.2 Replace the `impact-section` block (lines 1357–1386) with the new
      `<section className="impact-ledger" ref={impactRef} aria-labelledby="impact-ledger-title">`:
      header (eyebrow row + `11 Years of Impact` + subline + badge) + `<ul>` of 5 stat items,
      each `<span class="impact-ledger__value">` + `<span class="impact-ledger__label">`.
- 2.3 Keep `impactRef` bound to the new section root so the IntersectionObserver still fires.
- 2.4 Keep the section in the SAME DOM position (between partners marquee and donor testimonials).

### Phase 3 — Real count-up animation (`src/pages/Home.jsx`)
- 3.1 Replace the boolean `impactAnimated` flip with a rAF count-up: one `requestAnimationFrame`
      loop over the 5 stats, `easeOutExpo` easing, ~1.6s duration, 90ms stagger per stat.
- 3.2 Format every frame through `Intl.NumberFormat` (locale from D1) — no string concatenation.
- 3.3 Honour `prefers-reduced-motion: reduce` → render final values immediately, no rAF loop.
- 3.4 Clean up: delete the dead `animateCounter()` helper (lines 327–331) and the unused
      `data-target` attributes; verify `useState/useRef/useEffect` imports remain needed.
- 3.5 Guard against React 19 StrictMode double-mount (effect cleanup must cancel the rAF frame).

### Phase 4 — Styling (`src/index.css`, new `.impact-ledger` namespace)
- 4.1 Add the `.impact-ledger` block to `src/index.css` (Tailwind entry, imported by `main.jsx`),
      alongside the other modern sections — **do not touch `public/css/style.css`**.
- 4.2 Tokens: navy `#315371` numbers, cyan `#00A2D9`/`#0091C4` accents, gold `#D4AF37` badge,
      `#687b8b` labels, `#e4ebf0` hairlines.
- 4.3 Contrast check (do not skip): cyan `#00a3da` on `#f6f9fb` ≈ 2.7:1 → **fails** AA.
      Numbers therefore use navy `#315371` (≈7.6:1, AAA) or darker cyan `#0091C4` (≈3.4:1,
      AA-large only, valid because numbers are ≥38px bold). Cyan stays on rules/eyebrow only.
- 4.4 Typography scale: heading `clamp(30px, 4.4vw, 56px)` Montserrat 800, letter-spacing `-1.4px`;
      values `clamp(38px, 5.4vw, 76px)` 900 with `tabular-nums`; labels 10–11px uppercase tracked.
- 4.5 Hairline separators, hover/focus state (colour + 2px cyan rule + 2px lift), `:focus-visible` ring.
- 4.6 Responsive ladder: ≥1100px → 5 cols; 768–1099px → 3 cols; 480–767px → 2 cols; <480px → 1 col.
      Generous padding (`~88px 6%` desktop → `~48px 18px` mobile); the current section is cramped
      (`padding: 20px 10px`) and gets fixed here.
- 4.7 `prefers-reduced-motion` block; `prefers-contrast: more` fallback (borders over hairlines).

### Phase 5 — Verification
- 5.1 `npm run build` succeeds; `npm run lint` clean.
- 5.2 Visual pass at 1440 / 1280 / 1024 / 768 / 414 / 375 / 320 px — no overflow, no clipped numbers.
- 5.3 Count-up fires on scroll into view; re-entry does not re-animate; reduced-motion shows finals.
- 5.4 Regression check — AboutBSCT stats grid, MissionAurat / MissionBezubaan / MissionAtmanirbhar /
      MissionVidhya / SevakSevaKendra / ImpactRozgaarBooth pages render unchanged.
- 5.5 Screen-reader spot check: section has an accessible name, list semantics intact, values readable.
- 5.6 Optional: refresh committed `dist/` (`npm run build`) — CI rebuilds from source on push to
      `master`, so this is cosmetic only.

---

## 5. Files to Modify / Create

| # | File | Action | Notes |
|---|---|---|---|
| 1 | `src/pages/Home.jsx` | Modify | Lines 1356–1386 markup; lines 81–82 + 150–164 animation; delete 327–331 dead helper |
| 2 | `src/index.css` | Modify (append) | New `.impact-ledger` namespace block + responsive + reduced-motion |
| 3 | `public/css/style.css` | **DO NOT MODIFY** | Legacy `.impact-*`/`.stat-*` rules are shared with other pages |
| 4 | `.kilo/plans/1793125283747-home-impact-stats-ui-redesign.md` | Create | This plan |
| 5 | `public/images/…` | Optional | Only if Option B/C picks a photo background (reuse existing asset, no new uploads) |

---

## 6. Dependencies

- **No new npm packages.** rAF + IntersectionObserver + `Intl.NumberFormat` (all native) cover the
  animation. `gsap` is already a dependency if a heavier timeline is ever wanted, but is unnecessary here.
- **Fonts already loaded** (index.html): Montserrat + Open Sans + Poppins.
- **Font Awesome 6.5.0 CDN already linked** (only needed if icons are added — default: none).
- **Images**: `public/images/` already contains community photos; no new assets required.
- **Tooling**: Node 20, Vite 8, React 19, Tailwind v4, oxlint (`npm run lint`).
- **Deploy**: GitHub Actions `deploy-being.yml` runs `npm ci && npm run build` and rsyncs `dist/`
  to the server on push to `master` — no manual deploy step, no secrets needed.

---

## 7. Risks

- **HIGH — Global class collisions.** Editing `.stats-grid` / `.stat-item` / `.stat-num` /
  `.stat-label` / `.impact-section` in `public/css/style.css` would break AboutBSCT and the
  mission pages. *Mitigation: new `.impact-ledger` namespace; legacy file untouched; explicit
  regression pass in 5.4.*
- **HIGH — Style precedence / cascade order.** `public/css/style.css` is linked in `index.html`
  `<head>`; `src/index.css` is bundled by Vite. On equal specificity the winner depends on
  injection order in dev vs. the production build. *Mitigation: unique class names (no specificity
  contest) + verify in the production build, not just dev.*
- **MEDIUM — `.impact-stats` name already taken** by `aurat.css` / `Wellness.css` /
  `Rozgaar Booth.css` and by live inline styles in `ImpactRozgaarBooth.jsx`. *Mitigation: do not
  reuse it; `.impact-ledger` verified unused.*
- **MEDIUM — Layout shift / CLS.** Count-up text width changes as digits grow; `tabular-nums` +
  fixed `min-width` on the value element prevents reflow jitter.
- **MEDIUM — Contrast failure** if the brand cyan is used for large numbers on a light background
  (≈2.7:1). *Mitigation: navy numbers, cyan for accents only (see 4.3).*
- **MEDIUM — React 19 StrictMode double effect** could start two rAF loops. *Mitigation: cancel
  rAF in effect cleanup (3.5).*
- **LOW — Duplicated "impact" messaging:** the page already has an "OUR IMPACT" ticker strip
  (`Home.jsx:523`) with mission-level numbers. *Mitigation: D5 eyebrow wording.*
- **LOW — Stale committed `dist/`** in the repo. *Mitigation: CI rebuilds; optional refresh (5.6).*
- **LOW — Uncommitted working tree** already contains unrelated modifications (Home.jsx, style.css,
  index.css, Footer/Navbar). *Mitigation: keep the diff for this task isolated; do not commit
  unrelated files; avoid `git checkout`/`stash` of existing work.*

---

## 8. Estimated Complexity

**MEDIUM** — ~1.5–2.5 hours of focused work.

| Phase | Estimate |
|---|---|
| Phase 0 — Pre-flight | 10 min |
| Phase 1 — Direction lock | 5 min (user input) |
| Phase 2 — Markup | 25 min |
| Phase 3 — Count-up animation | 35 min |
| Phase 4 — Styling (desktop + 3 breakpoints + reduced-motion) | 45 min |
| Phase 5 — Verification + regression | 30 min |

---

## 9. Validation Checklist

1. Five metrics render with correct values and labels; headline + subline unchanged.
2. Count-up eases from 0 → target on scroll into view, staggered, no jitter.
3. `prefers-reduced-motion` → final values render instantly.
4. Layouts correct at 1440 / 1024 / 768 / 375 / 320 px; no horizontal scroll.
5. Numbers meet AA contrast (navy), labels meet 4.5:1.
6. Section has an accessible name; list semantics; `:focus-visible` works.
7. AboutBSCT + 6 mission/impact pages visually unchanged.
8. `npm run build` and `npm run lint` pass.
9. No edits to `public/css/style.css` legacy rules.

---

**WAITING FOR CONFIRMATION**: Proceed with this plan? (yes / no / modify — and confirm Option A/B/C + D1–D5)
