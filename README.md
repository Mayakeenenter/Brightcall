# KEEN Enterprises × Brightcall.ai — Partnership Landing Page

A standalone, production-ready **React.js (Vite)** landing page dedicated to the official **KEEN Enterprises** and **Brightcall.ai** partnership, designed for deployment at:

**`https://keenenter.com/brightcall-ai/`**

---

## Key Highlights

- **Cohesive Visual Identity:** Built around KEEN Enterprises' live website design language (`keenenter.com` — sticky header, pill CTA geometry, `Geist` typography, 4-column footer with Dubai & Istanbul offices) harmonized with Brightcall.ai's official brand guidelines (`#0074FF` Signal Blue, `#00B2FF` Cyan accents, `#101B30` Ink, `#071B3D` Navy, `#F6F9FD` Soft surfaces, `#DCE7F4` borders).
- **Official Brand Assets:** Uses the provided Brightcall logo (`public/assets/brightcall-logo-provided.png`) alongside official Brightcall SVG brand assets and KEEN Enterprises' logo, preserving original proportions and clear space.
- **Complete 8-Section Conversion Architecture:**
  1. **Hero Section** with interactive AI Voice Command Console mockup and dual CTAs
  2. **Partnership Introduction** with 3-layer Connected Stack diagram
  3. **Brightcall.ai Products** (`AI Voice Agents`, `Speed To Lead`, `Smart Dialer`) with interactive *Learn More* modals
  4. **How It Works** 4-step connected workflow + sanitized Brightcall REST API reference
  5. **Business Use Cases** interactive industry switcher (`Real Estate`, `Sales Teams`, `Customer Support`, `Financial Services`, `Education`)
  6. **KEEN Integration & Implementation Services** (6 service pillars + Bitrix24 & CRM Ecosystem panel)
  7. **Why Choose KEEN Enterprises?**
  8. **Final CTA** (`Ready to Make Every Call Count?`) + Consultation Request modal & direct links to `https://keenenter.com/contact`
- **SEO & Social Metadata:** Includes canonical URL, Open Graph tags, Twitter Card metadata, and JSON-LD structured data in `index.html`.
- **Integration-Ready React Architecture:** Mount `<BrightcallLandingPage includeChrome={false} />` directly inside KEEN's existing React router whenever you're ready to merge it into the main website.

---

## Project Structure

```text
bright call/
├── index.html                        # SEO, Open Graph, JSON-LD & Geist font setup
├── preview.html                      # Zero-build browser preview (double-click to inspect)
├── package.json                      # React 18 + Vite 5 configuration
├── vite.config.js                    # Configured for /brightcall-ai/ subfolder deployment
├── public/
│   ├── .htaccess                     # Bluehost Apache SPA rewrite, caching & gzip rules
│   └── assets/
│       ├── keen-logo.png
│       ├── brightcall-logo-provided.png
│       ├── brightcall-logo-blue.svg
│       ├── brightcall-logo-white.svg
│       ├── brightcall-symbol-blue.svg
│       └── brightcall-symbol-white.svg
└── src/
    ├── main.jsx                      # App entry point
    ├── App.jsx                       # Standalone wrapper
    ├── pages/
    │   └── BrightcallLandingPage.jsx # Composable page (supports includeChrome={false})
    ├── data/
    │   └── brightcallData.js         # Centralized content, products, use cases & links
    ├── hooks/
    │   └── useReveal.js              # IntersectionObserver scroll-reveal hook
    ├── styles/
    │   ├── tokens.css                # Brand & KEEN design system tokens
    │   ├── global.css                # Typography, buttons, containers & motion rules
    │   └── sections.css              # Section layouts, UI mockups & modal styles
    └── components/
        ├── Header.jsx
        ├── HeroSection.jsx
        ├── PartnershipSection.jsx
        ├── ProductsSection.jsx
        ├── HowItWorksSection.jsx
        ├── UseCasesSection.jsx
        ├── ImplementationSection.jsx
        ├── WhyKeenSection.jsx
        ├── FinalCtaSection.jsx
        ├── Footer.jsx
        ├── ProductModal.jsx
        ├── ConsultationModal.jsx
        └── Icons.jsx
```

---

## Instant Preview (No Node.js Required)

You can open **`preview.html`** directly in Google Chrome, Microsoft Edge, or Safari to preview the complete responsive layout, animations, industry tabs, product modals, and consultation drawer immediately—even before installing Node.js.

---

## Installation & Local Development

### Prerequisites
- **Node.js 18+** (LTS recommended: https://nodejs.org/)
- **npm 9+** (bundled with Node.js)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Vite will start the dev server at `http://localhost:5173/brightcall-ai/`.

### 3. Build for Production

**For `https://keenenter.com/brightcall-ai/` (default):**
```bash
npm run build
```

**For a root domain or subdomain (e.g. `https://brightcall.keenenter.com/`):**
```bash
npm run build:root
```

**Preview the production bundle locally:**
```bash
npm run preview
```

---

## Deploying to Bluehost (cPanel / Apache)

The production bundle generated in `dist/` is 100% static HTML, CSS, JS, and assets—fully compatible with Bluehost shared hosting.

### Option A: Deploy to `https://keenenter.com/brightcall-ai/`
1. Run `npm run build`.
2. Log in to **Bluehost cPanel** → **File Manager**.
3. Open `public_html/` (or the document root for `keenenter.com`).
4. Create a new folder named **`brightcall-ai`**.
5. Upload **all contents** inside your local `dist/` folder into `public_html/brightcall-ai/` (including the hidden `.htaccess` file—enable *Show Hidden Files* in File Manager settings to confirm `.htaccess` is present).
6. Visit `https://keenenter.com/brightcall-ai/` and verify HTTPS, logos, responsive layout, and CTAs.

### Option B: Integrate into the Existing KEEN Enterprises React Website
1. Copy the following folders into your existing KEEN React project:
   - `public/assets/*` → your project's `public/assets/`
   - `src/styles/tokens.css`, `global.css`, `sections.css` → your project's styles folder
   - `src/data/brightcallData.js`, `src/hooks/useReveal.js`, `src/components/*`, and `src/pages/BrightcallLandingPage.jsx`
2. Import the stylesheets in your route or page entry.
3. Register the `/brightcall-ai` route in your existing router:
   ```jsx
   import BrightcallLandingPage from './pages/BrightcallLandingPage';

   // Use includeChrome={false} when wrapped by KEEN's global Header & Footer:
   <Route path="/brightcall-ai" element={<BrightcallLandingPage includeChrome={false} />} />
   ```
4. Update the page `<title>` and `<meta name="description">` via your router metadata or `react-helmet-async` using the SEO values defined in `index.html`.
