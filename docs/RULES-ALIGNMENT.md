# Rules alignment — Kolobok Bo front

Migrate classic markup to shared ai-rules (`frontend/markup.md` / `.cursorrules`).  
Execute **one PART at a time**. After each PART — short report, wait for “accepted”.

**Goal:** `1rem = 16px`, `fluid()`/`clamp()`, rules breakpoints, semantic tokens, logical props, BEM nesting.  
**Out of scope:** redesign, WP port, content changes.

---

## How to run

```text
Read docs/RULES-ALIGNMENT.md and execute PART 0 only.
Do not touch other PARTs. When done: short report + DoD.
```

---

## Project overrides (confirmed for this brand)

Figma gutters are **16 → 80** (not rules default 16 → 30). Content cap stays **1440px** frame (`90rem`), not 1380.  
Documented under `# Project rules` after PART 0. Everything else follows shared rules.

---

## PART 0 — Foundation (rem base + helpers + tokens)

**Goal:** visual-neutral rem rebase + tooling for later fluid passes.

### Do

1. Add `to-rem()` + `fluid()` (`375 → 1440`) in SCSS abstracts.
2. Remove `html { font-size: 62.5%; }`; leave browser default (`1rem = 16px`).
3. Convert every rem literal / `--size_*` so **pixel output stays the same** (factor `× 0.625`, or `px/16`).
4. Borders that were `0.1rem` (1px under old base) → `1px`.
5. Breakpoints → rules scale (`sm/md/lg/xl/2xl`); keep `L`/`XL` as aliases → `lg`/`2xl` so existing includes still compile.
6. Container tokens: `--container-max: 90rem`, `--container-gutter: fluid(16, 80)`; wire `.container`; keep `--layout-*` as aliases.
7. `body` font-size in rem under new base (14px → `0.875rem`).
8. `npm run build` must pass.

### DoD

- [x] No `62.5%` on `html`
- [x] `fluid()` / `to-rem()` available (`global/_functions.scss`)
- [x] Rem literals / `--size_*` rebased for `1rem = 16px` (×0.625); borders `0.1rem` → `1px`
- [x] Gutter is continuous `fluid(16, 80)` (no L/XL jumps) — mid-viewport values differ slightly vs old 16/48/80 steps
- [x] Build OK (`npm run build`)
- [x] Project rules note for container override (`.cursorrules` / `CLAUDE.md`)

**Result (PART 0):** Foundation landed. Spot-check in browser at 420 / 1024 / 1440 before accepting.

### Stop

Do not convert section font/padding media jumps to `fluid()` yet.

---

## PART 1 — Shared chrome

header, footer, before-header, mobile-menu, button, logo, breadcrumbs, base utilities.  
Size jumps in `@media` → `fluid()`; `@media` only for layout show/hide / direction.

### DoD

- [x] Header / footer / header-menu / breadcrumbs / mini-cart: size jumps → `fluid()` where monotonic
- [x] `@media` kept for layout (show/hide, flex direction, desktop chrome)
- [x] Fixed PART 0 rem bugs: `.0.625rem` borders → `1px`, cart-badge `-.3.75rem` → `-0.375rem`
- [x] Mobile-menu: removed standalone `17vw`; logical insets
- [x] Build OK

**Result (PART 1):** Shared chrome on fluid. Footer contact gap 12→48→15 left stepped (non-monotonic). Tag selectors in header-menu deferred to PART 4.

---

## PART 2 — Homepage sections

promo-line, hero, categories, running-line, product, partners, ingredients, product-info, testimonials, blog, faq (+ related cards).

### DoD

- [x] Titles / body / paddings / gaps → `fluid()` (375→1440; L-only sizes use `fluid(…, 1024, 1440)`)
- [x] `@media` kept for layout (flex direction, show/hide image, slider flex-basis, order)
- [x] Related: `product-card`, faq-item font token, article-card padding logical
- [x] Build OK

**Result (PART 2):** Homepage sections on fluid. Running-line had no size media jumps (unchanged). Absolute décor positions partly fluid where ends were clear.

---

## PART 3 — Remaining pages

shop/catalog, product detail, about, blog/article, contact, checkout/success, legal.

### DoD

- [x] Page heroes → `fluid()` (catalog, about, blog, contact, article, legal, offer, success)
- [x] Remaining sections + page components → `fluid()`; `@media` for layout only
- [x] Build OK

**Result (PART 3):** Inner pages aligned. Spot-check shop / product / about / blog / contact / checkout at 420 / 1024 / 1440. Non-monotonic mid breakpoints approximate ends (375↔1440).

---

## PART 4 — Cleanup & Project rules

- Logical properties sweep (`top`/`left`/`padding-top` → logical)
- No tag selectors inside BEM blocks (where safe)
- Nesting depth ≤ 2
- Sync `docs/LAYOUT-CONTAINER.md` + `PHASE-1-MARKUP.md` breakpoint/rem notes
- Fill `# Project rules` in `.cursorrules` / `CLAUDE.md`

### DoD

- [x] Physical margin/padding/border/inset → logical (active code)
- [x] Docs synced: `LAYOUT-CONTAINER.md`, `PHASE-1-MARKUP.md` rem/breakpoint notes
- [x] `.cursorrules` / `CLAUDE.md` Project rules updated (PART 0–4 done)
- [x] Tag selectors in `header-menu` deferred (needs HTML `__item`/`__link`) — noted in Project rules
- [x] Build OK

**Result (PART 4):** Cleanup complete. Full rules alignment PART 0–4 finished.

---

## Agent rules

1. One PART per run unless user says otherwise.
2. Preserve look at 420 / 1024 / 1440 within each PART’s scope.
3. Minimal diff; no drive-by refactors.
4. Do not commit unless asked.
5. After changes: `npm run build`.
