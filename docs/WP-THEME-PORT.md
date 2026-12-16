# WordPress theme port — Kolobok Bo

Guide for **Claude Code / Cursor**. Execute **one PART at a time**. After each PART — short report, wait for “accepted”.

**Source:** static Vite front `project-front/kolobokbo-front`  
**Target (proposed):** classic WP + WooCommerce theme  
**Existing theme:** `project-kolobok/kolobokbo/wp-content/themes/kolobokbo` (Laravel Mix, old markup, ACF blocks, Woo overrides)

**Out of scope until agreed:** production deploy, real product content, ads/analytics.

---

## Decisions (confirm before PART W0)

| # | Question | Options | Recommendation |
|---|----------|---------|----------------|
| D1 | Architecture | **A** Classic PHP theme · **B** Headless/Next | **A** — matches PHASE-1 + Woo catalog |
| D2 | Theme folder | **Reuse** `themes/kolobokbo` · **New** slug/folder from `ai-rules` scaffold | **Reuse slug**, but **rebuild structure** to match rules (`template-parts/`, `inc/assets.php`, Vite) — keep useful Woo/ACF where it still fits |
| D3 | Assets pipeline | Vite **inside theme** · Build in front, copy `dist/` | **Vite inside theme** (`assets/scss`, `assets/js`) — one source of truth after port |
| D4 | Home builder | ACF flexible / blocks for home sections · Hard-coded `front-page.php` | **ACF flexible** (or ACF blocks) per section — same BEM partials |
| D5 | Catalog | Woo products (confirmed in PHASE-1) | Keep Woo; no product CPT |

Reply with choices, e.g. `D1=A, D2=reuse rebuild, D3=vite-in-theme, D4=acf-flex, D5=woo`.

---

## Page → template map

| Static HTML | WP template / context |
|-------------|------------------------|
| `index.html` | `front-page.php` + section parts / flexible layouts |
| `shop.html` | `archive-product.php` (+ catalog hero partial) |
| `product.html` | `single-product.php` + Woo hooks / template overrides |
| mini-cart partial | `template-parts/components/mini-cart.php` in `footer.php` once |
| `checkout-page.html` | Woo checkout + `woocommerce/checkout/*` overrides |
| `success.html` | `woocommerce/checkout/thankyou.php` |
| `about-us-page.html` | `page-about.php` or flexible page |
| `blog.html` | `home.php` / `index.php` (posts) |
| `article-page.html` | `single.php` |
| `contact.html` | `page-contact.php` + form (CF7 / custom) |
| `privacy-policy.html` / `public-offer.html` | `page.php` + legal content template |

---

## Partial → template-part map

| Front partial | Theme |
|---------------|--------|
| `partials/before-header.html` | `template-parts/components/before-header.php` |
| `partials/header.html` | `header.php` + `template-parts/components/header-nav.php` |
| `partials/mobile-menu.html` | `template-parts/components/mobile-menu.php` |
| `partials/mini-cart.html` | `template-parts/components/mini-cart.php` |
| `partials/footer.html` | `footer.php` (+ footer menus / ACF options) |

Header logo: rules = non-link on homepage, link elsewhere (existing old theme already does this). Static front currently always links — align during port.

---

## Asset move checklist

From front → theme (after D3):

- [ ] `src/assets/scss/**` → theme `assets/scss/**` (keep `fluid()`, tokens, BEM)
- [ ] `src/assets/js/**` → theme `assets/js/**` (`defer` + `filemtime` via `inc/assets.php`)
- [ ] fonts / sprite / images → `assets/`
- [ ] Replace Mix (`webpack.mix.js`) with Vite or keep Mix temporarily — prefer Vite to match front
- [ ] Enqueue only compiled CSS/JS; no Google Fonts CDN

---

## Woo / ACF inventory (existing theme — review per PART)

Keep / adapt:

- `woocommerce/checkout/*`, `cart/*`, quantity override
- `inc/woocommerce-checkout.php`, product ACF fields
- Theme options ACF (logo etc.)

Replace / rebuild:

- All visual markup to new BEM from front
- Old ACF blocks (`hero-about`, `instagram`, …) → new section set matching redesigned pages
- Mix build → Vite (if D3)

---

## Execution PARTs

### PART W0 — Confirm + scaffold skeleton

1. Lock D1–D5.
2. Backup note for existing theme (git branch / zip).
3. Scaffold/adjust folder layout to rules: `inc/setup.php`, `inc/assets.php`, `inc/zero-bloat.php`, `template-parts/…`, `acf-json/`.
4. Wire empty `header.php` / `footer.php` / `front-page.php` that load chrome parts.
5. Smoke: theme activates, no PHP fatals.

### PART W1 — Assets pipeline

Copy SCSS/JS/fonts/sprite from front; build; enqueue with `filemtime` + `defer`.

### PART W2 — Chrome

Port before-header, header, mobile-menu, mini-cart, footer; WP menus; logo options; cart count from Woo.

### PART W3 — Home sections

One section at a time (hero → categories → … → faq) as template parts + ACF.

### PART W4 — Shop + product (Woo)

`archive-product`, `single-product`, product card partial, related products.

### PART W5 — Blog / article / about / contact / legal

### PART W6 — Checkout + thank-you

Override Woo templates to new markup; keep payment flow intact.

### PART W7 — QA

a11y smoke, mobile/desktop, cart AJAX, forms, permalinks, no console errors.

---

## Agent rules

1. One PART per run unless user says otherwise.
2. Escape all PHP output (`esc_html`, `esc_url`, …); `defined('ABSPATH') || exit;` on every PHP file.
3. Thin templates; logic in `inc/`.
4. Do not invent client content (phones, prices, addresses).
5. Do not commit / deploy unless asked.
6. Prefer adapting existing Woo/ACF over rewriting payment logic.

---

## DoD (whole port)

- [ ] Classic theme serves all mapped pages with new markup
- [ ] Catalog/product/cart/checkout via Woo
- [ ] Assets built + cache-busted
- [ ] ACF Local JSON for section fields
- [ ] `npm run build` (theme) + no PHP lint errors on touched files
