<!-- ai-rules:start (managed by /Users/a1406/Desktop/Projects/ai-rules/bin/install.sh) -->
Shared AI rules (edit them in /Users/a1406/Desktop/Projects/ai-rules):

@/Users/a1406/Desktop/Projects/ai-rules/GENERAL.md
@/Users/a1406/Desktop/Projects/ai-rules/general/seo.md
@/Users/a1406/Desktop/Projects/ai-rules/seo/technical-audit.md
@/Users/a1406/Desktop/Projects/ai-rules/general/pagespeed.md
@/Users/a1406/Desktop/Projects/ai-rules/general/ada.md
@/Users/a1406/Desktop/Projects/ai-rules/frontend/markup.md

<!-- ai-rules:end -->

# Project rules

- Stack: Vite multi-page, HTML + SCSS (BEM) + vanilla JS (`src/`).
- `fluid()` / `to-rem()` in `src/assets/scss/global/_functions.scss`. Breakpoints in `global/_media.scss` (rules scale; `L`/`XL` aliases → `lg`/`2xl`).
- Rem: `1rem = 16px`. Container override: max `90rem` (1440 outer), gutter `fluid(16, 80)` — see `.cursorrules` Project rules.
- New SCSS: `fluid()` for size changes; `@media` for layout only; logical properties only.
- Alignment: `docs/RULES-ALIGNMENT.md` (PART 0–4 complete).
- Commands: `npm run dev`, `npm run build`.

