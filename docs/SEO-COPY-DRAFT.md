# SEO copy draft — titles, descriptions, Open Graph

Status: applied on the local site `http://localhost:8080` and on staging `https://kolobokbo.siedoi.com` on 25 Dec 2026. Staging remains `noindex` and `Disallow: /`. Production was not written.

Source: local site `http://localhost:8080`, 25 Dec 2026. Staging `https://kolobokbo.siedoi.com` currently shows the same titles and the same missing descriptions. Staging stays `noindex`.

Yoast owns `<title>`, meta description, canonical, Open Graph, Twitter Card and schema. The theme must not print a second set of these tags. After approval, the strings below go into Yoast fields and site settings.

Proposed copy uses only facts already published on the site. Open questions are listed at the end. Do not fill those from guesses.

Character counts are Unicode length. Titles aim for about 50–60 characters. Several product names are already longer than that; the full product name stays, because shortening it would hide the dish.

## Sitewide settings

### Site name

- Current: `WordPress Blog`
- Proposed: `Колобок Бо`
- Reason: every default title and `og:site_name` currently ends with the WordPress placeholder.

### Tagline

- Current: empty
- Proposed: `Японські онігірі, бенто-бокси і морозиво в Києві`
- Reason: Yoast can fall back to the tagline. The line matches the homepage and catalog.

### Title separator

- Current: `-` (`sc-dash`)
- Proposed: `|`
- Reason: the two pages that already have approved titles use `| Колобок Бо`.

### Yoast title templates

Use these after the site name is `Колобок Бо`. Pages with their own SEO title keep that title.

| Template | Current | Proposed |
| --- | --- | --- |
| Home | `%%sitename%% %%page%% %%sep%% %%sitedesc%%` | `%%sitename%% %%page%% %%sep%% %%sitedesc%%` is unused once the homepage has its own SEO title |
| Pages | `%%title%% %%page%% %%sep%% %%sitename%%` | `%%title%% %%page%% %%sep%% %%sitename%%` |
| Products | `%%title%% %%page%% %%sep%% %%sitename%%` | `%%title%% %%page%% %%sep%% %%sitename%%` |
| News | `%%title%% %%page%% %%sep%% %%sitename%%` | `%%title%% %%page%% %%sep%% %%sitename%%` |
| Product categories | `%%term_title%% Архіви %%page%% %%sep%% %%sitename%%` | `%%term_title%% %%page%% %%sep%% %%sitename%%` |
| Product badges | `%%term_title%% Архіви %%page%% %%sep%% %%sitename%%` | unused after noindex |
| News archive | `%%pt_plural%% Архів %%page%% %%sep%% %%sitename%%` | `%%pt_plural%% %%page%% %%sep%% %%sitename%%` |
| News topics | `%%term_title%% Архіви %%page%% %%sep%% %%sitename%%` | unused after noindex |

Reason: `Архіви` / `Архів` is the untranslated archive label, not a useful title.

### Organization name

- Current: Yoast company name and website name are empty; `og:site_name` follows the site name
- Proposed: company name `Колобок Бо`, website name `Колобок Бо`
- Reason: schema and social previews should use the same brand as the titles.

### Default share image

- Current: no default Open Graph image. Home, catalog, about, privacy, delivery, contacts, category archives, badge archives, news archive and news topics have no `og:image`.
- Proposed interim image: media `225`, original file `hero-tray-desktop.jpg` (1600×2000). The theme already swaps a Yoast `.avif` URL back to the original JPEG/PNG.
- Also set this image as the homepage Open Graph image.
- Reason: a share without an image is weak. None of the current photos is 1200×630, so social networks will crop this portrait.
- Client question: please provide or approve a dedicated 1200×630 share image.

Products and news posts already have an `og:image` from the featured photo. Leave those.

Open Graph title and description can stay empty on each item. Yoast then reuses the SEO title and meta description.

### Thin archives

Proposed: `noindex, follow` and exclude from the XML sitemap.

| URL | Current title | Why |
| --- | --- | --- |
| `/product-badge/new/` | `Новинка Архіви - WordPress Blog` | One product, same as the catalog |
| `/product-badge/recommend/` | `Рекомендуємо Архіви - WordPress Blog` | One product, same as the catalog |
| `/product-badge/hit/` | `Хіт продажів Архіви - WordPress Blog` | One product, same as the catalog |
| `/events-tema/pop-up/` | `Поп-ап Архіви - WordPress Blog` | One news item |
| `/events-tema/festival/` | `Фестиваль Архіви - WordPress Blog` | One news item |

Empty terms `set-free-delivery`, `collab` and `novelty` are already absent from the sitemap.

Cart and checkout are already `noindex, nofollow`. Their titles still say `Кошик - WordPress Blog` and will pick up the new site name from the template. No marketing description.

## Pages

### `/` Homepage

- Current title: `Головна - WordPress Blog`
- Proposed title: `Онігірі в Києві — доставка і самовивіз | Колобок Бо` (51)
- Current description: empty
- Proposed description: `Японські онігірі Колобок Бо в Києві: 8 смаків, бенто-бокси і морозиво. Готуємо щоранку, доставка кур’єром і самовивіз на Володимирській, 40/2.` (142)
- Reason: the homepage needs a search title. `Головна` does not say what the site sells. The free-delivery threshold is left out on purpose; see the questions.

### `/shop/` Catalog

- Current title: `Каталог - WordPress Blog`
- Proposed title: `Меню онігірі, бенто і морозива | Колобок Бо` (43)
- Current description: empty
- Proposed description: `Каталог Колобок Бо: онігірі з рибою, куркою і тофу-кімчі, ситні бенто-бокси та м’яке морозиво. Оберіть смак і замовте доставку або самовивіз у Києві.` (149)
- Reason: the page H1 is `Меню`, and the catalog lists onigiri, bento and ice cream.

### `/pro-nas/` About

- Current title: `Про нас - WordPress Blog`
- Proposed title: `Про Колобок Бо — перші онігірі в Україні з 2020` (47)
- Current description: empty
- Proposed description: `Колобок Бо робить онігірі в Україні з 2020 року. У лінійці різні начинки, бенто-бокси й морозиво. Доставляємо закладам і додому, зустрічаємось на поп-апах.` (155)
- Reason: the about hero already says this. The brand is in the title, so the separator is omitted to stay near 60 characters.

### `/polityka-konfidenczijnosti/` Privacy

- Current title: `Політика конфіденційності - WordPress Blog`
- Proposed title: `Політика конфіденційності | Колобок Бо` (38)
- Current description: empty
- Proposed description: `Як Колобок Бо збирає, зберігає і обробляє персональні дані на сайті kolobokbo.com.ua: замовлення, cookie та контакти для звернень.` (130)
- Reason: the policy page itself names the site, orders, cookies and contact details.

### `/dostavka-i-oplata/` Delivery

- Current title: `Доставка і оплата онігірі в Києві | Колобок Бо` (46)
- Proposed title: keep
- Current description: `Доставка кур’єром по Києву, самовивіз і способи оплати замовлення Колобок Бо. Безкоштовна доставка від 2 000 ₴.` (111)
- Proposed description: keep
- Reason: already filled. Add the default share image only.

### `/kontakty/` Contacts

- Current title: `Контакти Колобок Бо — телефон, Direct і Telegram` (48)
- Proposed title: keep
- Current description: `Контакти Колобок Бо: телефон (095) 594 10 28, точка видачі — Володимирська, 40/2, Київ. Замовлення приймаємо в Direct, Telegram і на сайті.` (139)
- Proposed description: keep
- Reason: already filled from the contacts page. Add the default share image only.

## Product categories

Category descriptions in WordPress are not copied as-is. `З куркою` mentions a turkey bento, but that category contains only the chicken onigiri. `Веган` mentions desserts, but that category contains only the tofu-kimchi onigiri. `Онігірі` has an empty description.

### `/product-category/onigiri/`

- Current title: `Онігірі Архіви - WordPress Blog`
- Proposed title: `Онігірі в Києві — 8 свіжих смаків | Колобок Бо` (46)
- Current description: empty
- Proposed description: `Свіжі японські онігірі Колобок Бо: лосось, тунець, вугор, сом, креветка, курка в каррі та тофу-кімчі. Готуємо щоранку в Києві, без заморозки.` (141)
- Reason: the category lists these eight products. Freshness and no freezing are on the homepage.

### `/product-category/onigiri/ryba-i-more/`

- Current title: `Риба і море Архіви - WordPress Blog`
- Proposed title: `Онігірі з рибою і морепродуктами | Колобок Бо` (45)
- Current description: empty
- Proposed description: `Онігірі зі слабосоленим і запеченим лососем, тунцем, вугром, копченим сомом та креветкою. Замовляйте доставку або самовивіз у Києві.` (132)
- Reason: matches the six products in this category.

### `/product-category/onigiri/z-kurkoyu/`

- Current title: `З куркою Архіви - WordPress Blog`
- Proposed title: `Онігірі з куркою в японському каррі | Колобок Бо` (48)
- Current description: empty
- Proposed description: `Онігірі з соковитою куркою в пряному японському каррі з легкою гостринкою. Замовте в Колобок Бо з доставкою по Києву або самовивозом.` (132)
- Reason: this category currently contains only that one product.

### `/product-category/onigiri/vegan/`

- Current title: `Веган Архіви - WordPress Blog`
- Proposed title: `Веганські онігірі тофу-кімчі | Колобок Бо` (41)
- Current description: empty
- Proposed description: `Рослинний онігірі Колобок Бо: сир тофу, крафтовий веганський кімчі та кокосові вершки. Доставка по Києву або самовивіз.` (121)
- Reason: this category currently contains only that one product. The filling is the product excerpt.

### `/product-category/bento-boksy/`

- Current title: `Бенто-бокси Архіви - WordPress Blog`
- Proposed title: `Бенто-бокси з онігірі в Києві | Колобок Бо` (42)
- Current description: empty
- Proposed description: `Повноцінні обідні бенто-бокси Колобок Бо: рисові колобки, свіжий салат і фірмовий соус. Креветка, індичка або лосось, 350 г.` (124)
- Reason: the category description and the three product cards already say this.

### `/product-category/morozyvo/`

- Current title: `Морозиво Архіви - WordPress Blog`
- Proposed title: `Морозиво матча, ходжича і місо | Колобок Бо` (43)
- Current description: empty
- Proposed description: `Авторське м’яке морозиво Колобок Бо з матча, ходжича та місо. Десерт до онігірі, лише офлайн у віконечку.` (107)
- Reason: the category description and the homepage teaser say the ice cream is offline only.

## Products

Title pattern: `{product name} | Колобок Бо`. Description pattern: the published short description, then how to get it. Ice cream says offline only, because the homepage marks it that way.

### `/product/onigiri-slabosolenyi-losos-filadelfiya/`

- Current title: `Онігірі Слабосолений лосось Філадельфія - WordPress Blog`
- Proposed title: `Онігірі Слабосолений лосось Філадельфія | Колобок Бо` (52)
- Current description: empty
- Proposed description: `Ніжний слабосолений лосось та вершковий сир Філадельфія. Класичне поєднання з рисом і хрумким норі. Замовте в Колобок Бо з доставкою по Києву або самовивозом.` (158)
- Reason: product excerpt and product text.

### `/product/onigiri-tunets-yaponskyi-mayonez-furikake/`

- Current title: `Онігірі Тунець в японському майонезі з фурікаке - WordPress Blog`
- Proposed title: `Онігірі Тунець в японському майонезі з фурікаке | Колобок Бо` (60)
- Current description: empty
- Proposed description: `Класичний тунець, домашній японський майонез і приправа фурікаке. Замовте онігірі Колобок Бо з доставкою по Києву або самовивозом.` (130)
- Reason: product excerpt.

### `/product/onigiri-zapechenyi-losos-z-miso/`

- Current title: `Онігірі Запечений лосось з місо - WordPress Blog`
- Proposed title: `Онігірі Запечений лосось з місо | Колобок Бо` (44)
- Current description: empty
- Proposed description: `Соковитий запечений лосось із глибоким умамі-смаком місо. Замовте онігірі Колобок Бо з доставкою по Києву або самовивозом.` (122)
- Reason: product excerpt.

### `/product/onigiri-vugor-krimi/`

- Current title: `Онігірі Вугор Крімі - WordPress Blog`
- Proposed title: `Онігірі Вугор Крімі | Колобок Бо` (32)
- Current description: empty
- Proposed description: `Копчений вугор унагі у ніжному вершковому соусі. Замовте онігірі Колобок Бо з доставкою по Києву або самовивозом.` (113)
- Reason: product excerpt.

### `/product/onigiri-kopchenyi-som/`

- Current title: `Онігірі Копчений сом - WordPress Blog`
- Proposed title: `Онігірі Копчений сом | Колобок Бо` (33)
- Current description: empty
- Proposed description: `Локальний копчений сом із насиченим димним ароматом. Замовте онігірі Колобок Бо з доставкою по Києву або самовивозом.` (117)
- Reason: product excerpt.

### `/product/onigiri-krevetka-v-kyslo-solodkomu-sousi/`

- Current title: `Онігірі Креветка в кисло-солодкому соусі - WordPress Blog`
- Proposed title: `Онігірі Креветка в кисло-солодкому соусі | Колобок Бо` (53)
- Current description: empty
- Proposed description: `Соковиті креветки у яскравому азійському кисло-солодкому соусі. Замовте онігірі Колобок Бо з доставкою по Києву або самовивозом.` (128)
- Reason: product excerpt.

### `/product/onigiri-kurka-v-yaponskomu-karri/`

- Current title: `Онігірі Курка в японському каррі - WordPress Blog`
- Proposed title: `Онігірі Курка в японському каррі | Колобок Бо` (45)
- Current description: empty
- Proposed description: `Соковита курка у пряному японському каррі з легкою гостринкою. Замовте онігірі Колобок Бо з доставкою по Києву або самовивозом.` (127)
- Reason: product excerpt.

### `/product/onigiri-tofu-kimchi-vegan/`

- Current title: `Онігірі Тофу Кімчі (Веган) - WordPress Blog`
- Proposed title: `Онігірі Тофу Кімчі (Веган) | Колобок Бо` (39)
- Current description: empty
- Proposed description: `Сир тофу, крафтовий веганський кімчі та кокосові вершки. Рослинний онігірі Колобок Бо з доставкою по Києву або самовивозом.` (123)
- Reason: product excerpt.

### `/product/bento-boks-z-krevetkoyu/`

- Current title: `Бенто з креветкою - WordPress Blog`
- Proposed title: `Бенто з креветкою | Колобок Бо` (30)
- Current description: empty
- Proposed description: `Соковиті креветки, рисові колобки з норі, яйце, свіжий салат і соус. Бенто-бокс Колобок Бо, 350 г, з доставкою по Києву або самовивозом.` (136)
- Reason: product excerpt and the 350 g weight on the card.

### `/product/bento-boks-z-indychkoyu/`

- Current title: `Бенто з індичкою - WordPress Blog`
- Proposed title: `Бенто з індичкою | Колобок Бо` (29)
- Current description: empty
- Proposed description: `Ніжна індичка, боби едамаме, свіжий салат, рисові колобки та соус. Бенто-бокс Колобок Бо, 350 г, з доставкою по Києву або самовивозом.` (134)
- Reason: product excerpt and the 350 g weight on the card.

### `/product/bento-boks-z-lososem/`

- Current title: `Бенто з лососем - WordPress Blog`
- Proposed title: `Бенто з лососем | Колобок Бо` (28)
- Current description: empty
- Proposed description: `Ніжний лосось, рисові колобки з фурікаке, свіжий салат і соус. Бенто-бокс Колобок Бо, 350 г, з доставкою по Києву або самовивозом.` (130)
- Reason: product excerpt and the 350 g weight on the card.

### `/product/soft-matcha-morozyvo/`

- Current title: `Софт матча морозиво - WordPress Blog`
- Proposed title: `Софт матча морозиво | Колобок Бо` (32)
- Current description: empty
- Proposed description: `Ніжне м’яке морозиво з церемоніального японського чаю матча. Десерт Колобок Бо, лише офлайн у віконечку.` (104)
- Reason: product excerpt. Delivery is not promised.

### `/product/soft-matcha-morozyvo-z-domashnoyu-vyshneyu/`

- Current title: `Софт матча морозиво з домашньою вишнею - WordPress Blog`
- Proposed title: `Софт матча морозиво з домашньою вишнею | Колобок Бо` (51)
- Current description: empty
- Proposed description: `М’яке матча-морозиво з яскравим топінгом із домашньої вишні. Десерт Колобок Бо, лише офлайн у віконечку.` (104)
- Reason: product excerpt. Delivery is not promised.

### `/product/morozyvo-z-miso-pasty-ta-soyevym-sousom/`

- Current title: `Морозиво з місо-пасти та соєвим соусом - WordPress Blog`
- Proposed title: `Морозиво з місо-пасти та соєвим соусом | Колобок Бо` (51)
- Current description: empty
- Proposed description: `Авторське вершкове морозиво зі смаком солоної карамелі, місо та кунжуту. Десерт Колобок Бо, лише офлайн.` (104)
- Reason: product excerpt. Delivery is not promised.

### `/product/morozyvo-z-hodzhycha/`

- Current title: `Морозиво з ходжича - WordPress Blog`
- Proposed title: `Морозиво з ходжича | Колобок Бо` (31)
- Current description: empty
- Proposed description: `Горіхове, насичене та ніжне морозиво з обсмаженого чаю ходжича. Колаборація Колобок Бо та Oycha, лише офлайн.` (109)
- Reason: product excerpt and product text name the Oycha collaboration.

## News

### `/events/`

- Current title: `Події та новини Архів - WordPress Blog`
- Proposed title: `Події та новини Колобок Бо — поп-апи в Києві` (44)
- Current description: empty
- Proposed description: `Поп-апи, фестивалі та статті Колобок Бо: онігірі-вихідні в Києві, фестивалі та нотатки про рис і онігірі.` (107)
- Reason: the archive currently lists these three items.

### `/events/onihiri-vykhidni-u-knyharni-sens-na-khreshchatyku/`

- Current title: `Онігірі-вихідні у книгарні «Сенс» на Хрещатику - WordPress Blog`
- Proposed title: `Онігірі-вихідні у книгарні «Сенс» | Колобок Бо` (46)
- Current description: empty
- Proposed description: `18 грудня 2026, Київ, Хрещатик: теплі онігірі з куркою в каррі, вугрем і лімітованим смаком у книгарні «Сенс».` (110)
- Reason: date, place and excerpt are on the news page. The full headline stays in the H1.

### `/events/kolobok-bo-na-fudkorti-festyvaliu-brudnyi-pes/`

- Current title: `Колобок Бо на фудкорті фестивалю «Брудний пес» - WordPress Blog`
- Proposed title: `Колобок Бо на фестивалі «Брудний пес» | Колобок Бо` (49)
- Current description: empty
- Proposed description: `17 грудня 2026, клуб Keller: японські онігірі та фірмове матча-морозиво Колобок Бо на фудкорті фестивалю «Брудний пес».` (119)
- Reason: date, place and excerpt are on the news page.

### `/events/5-prychyn-dodaty-rys-u-svii-ratsion/`

- Current title: `5 причин додати рис у свій раціон - WordPress Blog`
- Proposed title: `5 причин додати рис у свій раціон | Колобок Бо` (46)
- Current description: empty
- Proposed description: `Чому рис варто додати в щоденне меню: енергія, легке засвоєння і зручний перекус. Стаття Колобок Бо про рис і онігірі.` (118)
- Reason: the article lists these points and ends with onigiri as a rice snack.

## After approval

1. Write these fields on the local site only.
2. Re-check the 36 sitemap URLs: unique title, description, `og:title`, `og:description`, `og:image`, `og:site_name`.
3. Staging is a separate database. Copy the same Yoast values there only after the local check, and only when asked. Staging stays `noindex`.
4. Production `https://kolobokbo.com.ua` is suspended and is not written.

## Questions for the client

1. Homepage freshness block says free courier delivery from `500 ₴`. The header, delivery page, contacts-era copy and checkout threshold say `2 000 ₴`. Which amount is correct? SEO copy currently follows `2 000 ₴` and does not repeat either amount on the homepage.
2. Please confirm the public brand spelling: `Колобок Бо`.
3. Please provide a 1200×630 share image, or approve the interim hero photo.
4. Ice cream descriptions say offline only, matching the homepage label `Лише офлайн`. Confirm that ice cream is not delivered.
5. Category texts in WordPress for `З куркою` and `Веган` mention products that are not in those categories. Should those category descriptions be corrected later? The SEO draft follows the products that are actually listed.
6. Delivery page still has `[уточнити]` for hours. Hours are not used in these titles or descriptions.
