# Mithila Polymer Industries Ltd — Website Plan

Status: Draft v1.1 · 2026-10-23 — design system + static home page built
Source of brand reference: company letterhead (logo, colours, contact details)

---

## 1. Goals

1. Present Mithila Polymer Industries Ltd as a credible, modern B2B manufacturer.
2. Showcase product range with specs so buyers can shortlist quickly.
3. Generate leads: quote requests, calls, WhatsApp, email.
4. Rank locally for polymer/plastic product searches in Bangladesh.
5. Easy for non-developers to update products and news later.

## 2. Brand System (from letterhead)

### Colours (sampled from the reference image)

| Token            | Hex       | Where it's used on the letterhead          | Web usage                                   |
|------------------|-----------|---------------------------------------------|---------------------------------------------|
| `navy-900`       | `#19305A` | Large dark side panel                       | Header/footer bg, headings, hero overlay    |
| `brand-600`       | `#0B5AA7` | Primary tab shapes, logo accent stroke      | Primary buttons, links, active states       |
| `brand-400`       | `#4F96D5` | Light-blue fold/accent triangles            | Hover, highlights, icons, decorative shapes |
| `ink`            | `#21201E` | "MITHILA" wordmark and black logo stroke    | Body text, logo on light bg                 |
| `brand-50`        | `#EAF2FA` | (derived)                                   | Section tint backgrounds, cards             |
| `white`          | `#FFFFFF` | Page body                                   | Main background                             |

Derived neutrals: `gray-600 #4B5563` (secondary text), `gray-200 #E3E8EF` (borders).
Contrast check: white on `#0B5AA7` ≈ 6.9:1 and white on `#19305A` ≈ 13.0:1 — both pass WCAG AA.

### Logo
- Official artwork downloaded from https://mithilapolymer.com/images/ (PNG, 735×150):
  - `assets/img/logo.png` — dark text, for light backgrounds
  - `assets/img/logo-white.png` — white text, for navy/photo backgrounds
  - `assets/img/favicon.png` — "M" mark only (750×625)
- Still useful from the client: vector source (AI/SVG/PDF) for print and crisp scaling.

### Typography
- Headings: **Barlow** or **Montserrat** (700/800) — matches the bold geometric wordmark.
- Body: **Inter** (400/500) — clean, readable, supports small sizes.
- Bangla (if bilingual): **Hind Siliguri** or **Noto Sans Bengali**.

### Visual motifs
- Reuse the letterhead's **angled tabs and folded-corner shapes** as section dividers and card corners.
- Rounded white "sheet" panels on navy backgrounds (echoes the letterhead body area).
- Clean industrial photography: factory floor, machinery, raw materials, finished products.

## 3. Sitemap

```
/                      Home
/about                 About Us (story, mission/vision, leadership, certifications)
/products              Products overview (category grid)
/products/[category]   Category page (product list + filters)
/products/[slug]       Product detail (images, specs table, sizes, datasheet PDF, enquire CTA)
/manufacturing         Factory & Capabilities (machinery, capacity, QC process)
/quality               Quality & Certifications (ISO/BSTI, testing lab)
/industries            Industries / Applications served
/clients               Clients & Projects (logos, case studies)
/gallery               Photo/Video gallery
/news                  News & Updates (optional, phase 2)
/careers               Careers (optional, phase 2)
/contact               Contact (form, map, offices, phone, WhatsApp)
/request-quote         Request a Quote (multi-field form)
/privacy, /terms       Legal
```

## 4. Page Content Outline

### Home
1. Header: logo, nav, phone number, "Request a Quote" button.
2. Hero: bold headline + sub-line, factory/product image, 2 CTAs (View Products / Get a Quote).
3. Key stats strip: years in business, production capacity, product count, clients.
4. Product categories grid (6–8 cards).
5. Why choose us: quality materials, modern machinery, on-time delivery, competitive price.
6. Manufacturing teaser with factory photo.
7. Industries served.
8. Client logos carousel.
9. Certifications badges.
10. CTA band: "Need a bulk order? Talk to our sales team."
11. Footer: logo, quick links, products, contact block (same layout as letterhead footer).

### Contact details (from letterhead)
- Sales Department: +88 01332 853650
- Distribution Department: +88 01332 853645
- Hotline (Management & Complaints): +88 01332 853641 (also the letterhead number)
- Web: www.mithilapolymer.com
- Email: info@mithilapolymer.com
- Head Office: 177 Mahtab Center, Paltan, Dhaka, Bangladesh
- Factory: Kabila, Burichong, Cumilla, Bangladesh

## 5. Tech Stack (recommended)

| Layer        | Choice                                   | Why                                              |
|--------------|------------------------------------------|--------------------------------------------------|
| Framework    | **Next.js (App Router) + TypeScript**    | SEO-friendly, fast, static export possible       |
| Styling      | **Tailwind CSS** with brand tokens       | Fast to build, consistent with design tokens     |
| UI bits      | Headless UI / Radix, Lucide icons        | Accessible menus, dialogs, tabs                  |
| Animation    | Framer Motion (light use)                | Subtle reveals, no heavy effects                 |
| Content      | Phase 1: Markdown/JSON in repo · Phase 2: headless CMS (Sanity or Strapi) | Simple start, editable later |
| Forms        | Next.js route handler + Resend/SMTP email, or Formspree | Quote & contact enquiries to info@ |
| Images       | `next/image`, WebP/AVIF                  | Performance                                      |
| Hosting      | Vercel (or cPanel static export if client already has hosting) | Easy deploy, free SSL |
| Analytics    | Google Analytics 4 + Search Console      | Track leads and search traffic                   |

Alternative if the client wants zero build tooling: plain HTML + Tailwind CDN static site. Easier to host, harder to maintain at scale.

## 6. Project Structure

```
mithila-polymer/
├─ app/
│  ├─ layout.tsx            # header, footer, fonts, metadata
│  ├─ page.tsx              # Home
│  ├─ about/ products/ manufacturing/ quality/ industries/
│  ├─ clients/ gallery/ contact/ request-quote/
│  └─ api/contact/route.ts  # form handler
├─ components/
│  ├─ layout/ (Header, Footer, MobileNav)
│  ├─ ui/ (Button, Card, Section, Badge, AngledDivider)
│  └─ sections/ (Hero, Stats, ProductGrid, WhyUs, Clients, CTABand)
├─ content/
│  ├─ products/*.md         # one file per product
│  └─ site.ts               # contact info, nav, stats
├─ public/
│  ├─ logo/ (logo.svg, logo-white.svg, icon.svg)
│  └─ images/
├─ tailwind.config.ts       # brand colours & fonts
└─ PLAN.md
```

## 7. Features Checklist

- [ ] Responsive (mobile-first; 360px → 1440px+)
- [ ] Sticky header with mobile slide-out menu
- [ ] Product catalogue with category filter and search
- [ ] Product detail with spec table and downloadable PDF datasheet
- [ ] Request-a-quote form (name, company, phone, email, product, quantity, message)
- [ ] Floating WhatsApp / call button
- [ ] Google Map embeds for Head Office and Factory
- [ ] SEO: per-page meta, Open Graph, sitemap.xml, robots.txt, JSON-LD (Organization, LocalBusiness, Product)
- [ ] Accessibility: WCAG AA contrast, keyboard nav, alt text
- [ ] Performance: Lighthouse ≥ 90 on all categories
- [ ] Optional: English / বাংলা language toggle
- [ ] Optional: Company profile PDF download

## 8. Milestones

| Phase | Deliverable                                                   | Est.     |
|-------|---------------------------------------------------------------|----------|
| 0     | Collect content & assets (see §9), confirm sitemap            | 2–3 days |
| 1     | Project setup, design tokens, logo SVG, Header/Footer         | 1 day    |
| 2     | Home page                                                     | 2 days   |
| 3     | About, Manufacturing, Quality, Industries                     | 2 days   |
| 4     | Products catalogue + detail pages                             | 2–3 days |
| 5     | Contact, Request a Quote, form email delivery                 | 1 day    |
| 6     | SEO, performance, accessibility pass, cross-browser QA        | 1–2 days |
| 7     | Deploy to domain (mithilapolymer.com), GA4, Search Console    | 1 day    |
| 8     | Phase 2: CMS, News, Careers, Bangla version                   | later    |

## 9. Open Questions / Needed from Client

1. **Vector logo file** (AI / SVG / EPS / PDF).
2. **Product list**: categories, product names, sizes, specs, photos. (What exactly do you manufacture — pipes, fittings, household plastics, packaging, granules, etc.?)
3. Company story: founding year, capacity, number of employees, mission/vision.
4. Certifications (ISO, BSTI, etc.) and certificate scans.
5. Factory & product photos (or approve a photo shoot / stock images for launch).
6. Client logos and permission to display them.
7. WhatsApp number: currently +88 01332 853641 (management/letterhead). Should it be the Sales number instead?
8. Bilingual (English + Bangla) at launch or later?
9. Hosting: existing cPanel/hosting for mithilapolymer.com, or use Vercel?
10. Where should form enquiries go — only info@mithilapolymer.com, or also sales staff?

## 10. Progress

**Phase 1a: static HTML + Tailwind prototype (done)**
- `design-system.html`: living style guide (logo, colour, type, buttons, forms, cards, brand shapes, spacing)
- `index.html`: home page built from the design system
- `assets/js/tailwind.config.js`: brand tokens (shared by every page)
- `assets/css/styles.css`: component classes (`.btn-*`, `.input`, `.card`, `.tab-shape`, `.fold`, `.sheet`, …)
- `assets/js/main.js`: header state, mobile menu, section highlighting, scroll progress, product filter, back-to-top, scroll reveal, swatch copy
- Glass & liquid layer (v1.1): navy smoked-glass floating header, `.glass` / `.glass-dark` / `.glass-tint` panels,
  morphing `.liquid` blob backgrounds, product ticker, filter chips; solid fallbacks for no-blur, reduced transparency and reduced motion

Tailwind currently loads from the Play CDN for fast iteration. Before launch, either compile with the Tailwind CLI
(same config) or port to Next.js per §5. The token file and component CSS carry over unchanged.

**Photos & lightbox (Nov 2026)**
- Real photos in place: factory exterior (hero) and 8 uPVC product renders replace all placeholders.
- `source-images/` holds the full-size originals (git-ignored, not deployed). `python scripts/optimize-images.py`
  writes AVIF + WebP at 480/800(/1200) and a `-full.webp` into `assets/img/factory/` and `assets/img/products/`.
  Page weight: ~8–60 KB per image instead of 1.6–2.2 MB; the large file loads only when the lightbox opens.
- Hero image is eager + `fetchpriority="high"` + preloaded (LCP); all others lazy; every image has width/height and descriptive alt.
- Lightbox (`<dialog>`, vanilla JS in `main.js`): click/tap, arrow keys, swipe, Esc, backdrop click, full-screen button,
  respects the product filter. Works as a plain link without JS.
- Product list now follows the photos (Pipes / Filter pipes / Fittings / Poultry); quote form options, ticker and footer match.
  **Names and one-line descriptions are inferred from file names and need client confirmation.**

**SEO & performance audit (Nov 2026, Lighthouse on the local build)**
- Scores: Performance 97-99, Accessibility 100, Best Practices 100, SEO 100 (mobile + desktop). LCP 2.3 s mobile / 0.9 s desktop, CLS < 0.02.
- Done: unique title (52 chars) and meta description (140), canonical, Open Graph/Twitter, JSON-LD (Organization, LocalBusiness x2, WebSite, WebPage),
  robots.txt, sitemap.xml (with image entries), 404.html, AVIF/WebP responsive images, alt text + width/height everywhere, hero preloaded.
- Not done: Product structured data (needs prices/offers or Google rejects it), per-product pages, og-image still the branded graphic (not a photo),
  gzip/Brotli + long cache headers must be enabled on the host (Lighthouse flags text compression on the local test server only),
  Google Search Console / Bing Webmaster verification and sitemap submission after launch, Google Business Profile.
- If the live hostname is not https://www.mithilapolymer.com, update canonical, og:url, JSON-LD and sitemap.xml.

**Next:** inner pages (About, Products, Product detail, Contact) in the same static setup, then decide on Next.js vs static hosting.
