# SaViy Tech website — Phase 4 implementation plan

## Approved scope and constraints

Implement the approved outstanding website TODOs on the `feature/stepwise-inquiry-motion` branch based on GitHub `main`. Deliver a feature-branch preview only. Do not push to `main`, change DNS or Cloudflare production settings, alter Manus publishing configuration, or publish through Manus. The active Manus project is a static Astro site with Preview on port 3000; its saved build runs `pnpm install --frozen-lockfile && pnpm run build` and outputs `dist/`. No application server, database, email service, or form provider is enabled.

Preserve the exact brand `SaViy Tech`, primary tagline `DESIGN. DEVELOP. DELIVER.`, ethos `Simple. Effective. Efficient.`, supplied palette and typography, and full wordmark as the site logo. Use only the verified previous work: INTRU's limited-drop streetwear store, Vyra Herbals' natural hair-care store, and the Vyra Herbals Android app preview. Do not include Vipanan Studios or unsupported results, guarantees, metrics, testimonials, or client counts.

## Design direction

**Design movement:** warm editorial digital atelier. **Core principles:** understandable at a glance; calm, precise hierarchy; proof through real work; direct, low-friction next steps. **Color philosophy:** warm canvas and carbon carry most of the page, sage separates supporting sections, and vermilion marks selective actions and emphasis; use the darker vermilion for small text where contrast requires it. **Layout paradigm:** an asymmetrical hero leads to a concise need-based choice, real project cards, a four-stage route to launch, practical answers, and a clear inquiry invitation. **Signature elements:** thin editorial dividers, compact numbered labels, and a restrained vermilion rule. **Interaction philosophy:** every control is clear and reversible; motion supports orientation rather than demanding attention. **Animation:** short section reveals and gentle transitions; no scroll hijacking, autoplay, or motion when reduced motion is preferred. **Typography:** DM Sans for interface and body copy; Instrument Serif Italic used sparingly for editorial emphasis. **Brand essence:** focused design-and-engineering partner for businesses that need a useful website, store, digital product, or workflow; precise, warm, practical. **Brand voice:** plain, direct, collaborative—for example, “Tell us what you’re building” and “A clear process, from first idea to launch.” **Wordmark and logo:** retain the supplied full SaViy Tech wordmark as the page logo; use the separate SV mark only as the favicon. **Signature color:** Atelier Vermilion `#F04B2D`.

## Implementation approach

Keep the existing Astro static architecture and avoid new runtime dependencies or server features. Use the already configured Astro build and static public routes. Repair favicon and portfolio logo references by copying the supplied favicon and selected official portfolio logos into `public/`. Keep the existing full SaViy Tech wordmarks. Provide a PNG social-preview image with the exact existing wordmark and brand typography rather than relying on an SVG-only Open Graph asset.

Replace the contact form with seven sequential questions in the approved order: Name (required); Email (required); Company (optional); Service interest (multi-select); Project description (required); Budget range (optional); Desired timeline (optional). Show one step at a time. Keep all values in the form controls in the live DOM only; do not use local/session storage, cookies, a backend, or a third-party form endpoint. Allow previous/next navigation without losing answers, and allow optional steps to be skipped. Validate required fields before advancing or opening the draft.

On the final step, build a `mailto:saviytech@gmail.com` URI with every supplied answer in both a readable subject and body, then hand it to the visitor's email application. Keep a visible fallback link and update it to the prepared draft after submission. Announce preparation, handoff, and any actual JavaScript failure through an accessible status region; state that the site cannot verify that the email application opened or that the visitor sent the email. Never show a false “sent” confirmation. Update the Privacy page and nearby disclosure to explain that answers remain in the browser until the visitor chooses their email app and are not sent to or stored by the website.

Add subtle section/card reveals and one-step transitions without making content dependent on animation or JavaScript. Reuse the existing IntersectionObserver reveal behavior for the four homepage process cards: stagger a short fade-and-rise and draw a thin vermilion line segment along each step’s top edge in order as it appears, giving the entering step a restrained accent. Shorten the stagger on mobile while preserving the current layout and reading order. Keep all content visible if scripts or observation fail, disable motion when `prefers-reduced-motion` is set, and do not add sticky effects or hijack scrolling. Preserve the existing keyboard-accessible mobile menu, filters, labels, and focus treatments.

Keep SEO content static and crawlable. Retain the canonical origin `https://saviytech.com`, route-specific titles and descriptions, route manifest, accurate schema, and existing robots/sitemap behavior. Point Open Graph and Twitter image metadata to the new PNG. Do not add unsupported location, service, or outcome claims.

## Project structure and responsibilities

- `src/pages/` contains static routes for the home, services, work listing, project details, about, contact, privacy, and 404 pages.
- `src/layouts/SiteLayout.astro` supplies document metadata, canonical URLs, shared navigation/footer, and shared scripts/styles.
- `src/components/` contains the header, footer, and reusable project cards.
- `src/data/projects.js` holds verified project facts, links, and local logo paths.
- `src/scripts/site.js` owns the mobile menu, work filters, sequential form behavior/status, and progressive-enhancement motion; `src/scripts/inquiry-mailto.js` formats the email-app draft as a pure function.
- `src/styles/global.css` holds the supplied design system, responsive layouts, focus styles, wizard states, and reduced-motion behavior.
- `public/brand/` holds the exact SaViy wordmarks, selected INTRU/Vyra logos, and social-preview asset; `public/favicon.png` holds the supplied SV mark. `public/manus-routes.json`, `public/robots.txt`, and `public/sitemap.xml` remain static SEO/route files.

## Asset provenance

The favicon is copied from the user's supplied `assets_upload/logo-symbol-SaViy.png`. The INTRU logo is the official green wordmark selected from image-search catalog Position 3; the search result identified the Intru site as its source, and the brand site was opened at [https://intru.in/](https://intru.in/). The downloaded source asset is `TOYdgf9imR0e.png`. The Vyra Herbals logo is image-search catalog Position 5, visually matching the official logo; the brand site was opened at [https://vyraherbals.com/](https://vyraherbals.com/). The downloaded source asset is `zCX89xZj55mL.png`. Both selected logo files are copied into the repository before use.


## Visual reference note

The user-supplied [Santhosh Design reference](https://santhoshdesign.framer.website/) informed the decision to make the workflow read as a clear sequence. Only that general process-presentation idea is adapted; SaViy Tech keeps its own copy, four-step sequence, brand system, layout, and verified portfolio.
