# Property-Sapphire – Comprehensive React Migration & Development Plan

**Project Name:** Property-Sapphire  
**Root Path:** `C:\Users\SMPM2\Desktop\desktop_documents\Project 5886\syed\Property-Sapphire`  
**Target Application Location:** `Property-Sapphire/frontend`  
**Date of Audit & Architecture Plan:** November 2026  
**Document Status:** Final & Implementation-Ready  

---

## 1. Executive Summary & Objective

The objective of this project is to migrate the existing single-page luxury real estate web application, **Property-Sapphire**, from a static HTML5, Tailwind CDN, vanilla CSS3, and vanilla JavaScript architecture into a production-grade, highly performant, modular, and maintainable **React.js + Vite** single-page application (SPA).

The new React application will be developed completely inside the `frontend` subfolder of the existing repository:
```
C:\Users\SMPM2\Desktop\desktop_documents\Project 5886\syed\Property-Sapphire\frontend
```

### Core Principles of Migration:
1. **Preserve Visual & Brand Fidelity:** Maintain 100% visual consistency with the original luxury sapphire-and-gold design aesthetic, typography, card layouts, hover animations, and responsive breakpoints.
2. **Preserve 100% of Existing Customer Functionality:** Retain all client-side logic including interactive card image carousels, smooth navigation scrolling, hero search filtering, YouTube video modal player, automatic/manual testimonial carousel, recurring 2-minute luxury enquiry popup with smart focus detection, comprehensive enquiry form with Indian mobile number validation, unique reference ID generation, direct WhatsApp consultation linking, toast notifications, and global keyboard shortcuts.
3. **No Unwarranted Backend Assumptions:** The website operates as a pure customer-facing frontend web application. The React migration delivers a clean, responsive client-facing experience while architecting data access layers (`services/leadService.js`, `services/propertyData.js`) so that a real backend API can be plugged in seamlessly in the future.
4. **Zero Destruction Policy:** The original files (`index.html`, `css/styles.css`, `js/app.js`, `js/data.js`, `assets/`) remain untouched as historical reference and source of truth throughout the development process.

---

## 2. Existing Project Analysis & Audit

A recursive inspection of the repository directory (`C:\Users\SMPM2\Desktop\desktop_documents\Project 5886\syed\Property-Sapphire`) reveals the following file inventory:

| File Path | Size | Line Count | Purpose & Description |
| :--- | :--- | :--- | :--- |
| `index.html` | 76,386 bytes | 1,165 lines | Master HTML5 document containing all 13 primary UI sections, modals (Enquiry Modal, Video Player Modal), floating callback button, toast container, Google Fonts preconnects, and Tailwind CDN configuration. |
| `css/styles.css` | 9,448 bytes | 413 lines | Custom master stylesheet declaring CSS custom variables (`:root`), luxury typography styling, gradients, `@keyframes` animations (`elegant-pulse`, `pulse-ring`, `marquee-scroll`, `play-pulse`), card carousel transitions, modal blur transitions, and custom scrollbars. |
| `js/data.js` | 49,933 bytes | 1,126 lines | Master static dataset defined on `PROPERTY_DATA` containing 14 real estate developers, 6 ongoing flats, 6 luxury villas, 6 commercial office spaces, 6 plotted land developments, 4 video walkthrough configurations, and 5 client testimonials. |
| `js/app.js` | 60,099 bytes | 1,337 lines | Master vanilla JavaScript controller IIFE. Encapsulates state management (`state`), event listeners, DOM rendering methods (`renderFlats`, `renderVillas`, etc.), carousel index controls, video modal iframe injector, testimonial slider timer, modal form validation, and keyboard shortcuts. |
| `assets/favicon.png` | 5,155 bytes | - | Browser tab favicon in PNG format (sapphire emblem). |
| `assets/favicon.svg` | 1,951 bytes | - | Scalable vector favicon for high-DPI displays. |
| `assets/logo-mark.png` | 99,086 bytes | - | Property Sapphire monogram / emblem mark (used in modal headers and Apple touch icons). |
| `assets/logo-mark.svg` | 132,316 bytes | - | SVG vector version of the monogram mark. |
| `assets/logo.png` | 185,834 bytes | - | Full horizontal brand logo with navy/dark sapphire text and gold mark (used on light header). |
| `assets/logo.svg` | 247,982 bytes | - | SVG vector format of the full horizontal primary logo. |
| `assets/logo-white.png`| 137,974 bytes | - | Full horizontal logo optimized for dark backgrounds (used in footer). |
| `assets/logo-white.svg`| 184,170 bytes | - | SVG vector format of the dark-background logo. |
| `assets/logo-original.png`| 185,834 bytes| - | High-resolution master asset reference. |
| `README.md` | 40 bytes | 2 lines | Project repository description text. |
| `.gitattributes` | 68 bytes | 2 lines | Git repository line-ending and binary tracking configuration. |
| `.git/` | - | - | Git version control repository directory. |

*Audit Confirmation:* All 14 files and directories in the workspace were inspected directly without truncation or errors. No external uninspected files exist in the project workspace.

---

## 3. Website Structure & Functional Analysis

The existing website is structured into distinct, cohesive visual sections and floating interactive layers:

```mermaid
graph TD
    A[Top Announcement Bar] --> B[Sticky Header & Navigation]
    B --> C[Hero Section with Search Filter]
    C --> D[Trusted Builders Marquee]
    D --> E[Residential Flats Section]
    E --> F[Luxury Villas Section]
    F --> G[Commercial Office Space Section]
    G --> H[Plots & Land Section]
    H --> I[Video Showcase Section]
    I --> J[Customer Testimonials Section]
    J --> K[Why Choose Property Sapphire]
    K --> L[Enquiry Callout Banner]
    L --> M[Footer Section]

    subgraph Overlay Layers
      N[Enquiry & Lead Modal]
      O[YouTube Video Player Modal]
      Q[Floating Callback Trigger]
      R[Toast Notification Container]
    end
```

### Detailed Functional Breakdown:

1. **Top Announcement & Contact Bar (`index.html:58-85`)**
   - Displays advisory direct telephone line (`+91 80 4920 7000`) and contact email (`enquiries@propertysapphire.com`).
   - "RERA Verified Properties Only" trust badge with pulsing emerald dot animation.
   - Hidden on small mobile screens (`hidden md:block`).

2. **Fixed / Sticky Navigation Header (`index.html:87-135`)**
   - Contains primary horizontal brand logo linking to `#`.
   - Desktop navigation anchors: "Flats" (`#flats-section`), "Plots" (`#plots-section`), "Office Space" (`#office-section`), "Villas" (`#villas-section`).
   - Distinct gold pulsating "Enquiry" CTA button with dual-ring CSS animation (`enquiry-pulse-btn`).
   - Dynamic scroll detection (`scrollY > 40px`): adds `.scrolled` class providing `rgba(255, 255, 255, 0.96)` background blur, bottom border, and shadow.
   - Mobile hamburger toggle icon button and compact Enquiry button.

3. **Mobile Navigation Drawer & Backdrop (`index.html:137-187`)**
   - Slide-out drawer from right side (`translate-x-full` to `translate-x-0`).
   - Semi-transparent backdrop overlay with blur (`bg-slate-900/60 backdrop-blur-sm`).
   - Navigation links with chevron icons and Instant Property Enquiry CTA.
   - Automatically closes when an anchor link or backdrop is clicked.

4. **Hero Section (`index.html:189-311`)**
   - High-resolution architectural background image with deep sapphire gradient overlays (`bg-gradient-to-r from-[#102B50]/95 via-[#102B50]/80 to-[#174A85]/75`).
   - Luxury trust pill with golden pulsing dot: *"India's Premier Luxury Real Estate Marketplace"*.
   - Display typography heading with golden gradient text clip (`text-gold-gradient`).
   - Action buttons: "Explore Properties" (smooth scrolls to `#flats-section`) and "Enquire Now" (triggers modal).

5. **Hero Property Search Bar (`index.html:236-308`)**
   - Glassmorphic floating card (`hero-search-glass`) with backdrop filter blur (`16px`).
   - Three filter dropdowns:
     - **Property Type:** All Property Types, Residential Flats, Luxury Villas, Commercial Offices, Residential Plots.
     - **Location:** All Major Cities, Bengaluru, Mumbai, Delhi NCR, Pune, Hyderabad.
     - **Budget Range:** Any Budget, ₹50 Lakhs - ₹1.5 Cr, ₹1.5 Cr - ₹3.0 Cr, ₹3.0 Cr - ₹7.0 Cr, ₹7.0 Cr+ (Ultra Luxury).
   - "Search Now" button: scrolls smoothly with 90px offset to the corresponding property section and displays a toast notification with the applied criteria.

6. **Trusted Builders Section (`index.html:313-336`)**
   - Continuous horizontal scrolling marquee (`marquee-container` & `marquee-track`) with linear animation.
   - Pauses on mouse hover (`animation-play-state: paused`).
   - Renders 14 developer cards duplicated twice for seamless infinite looping.
   - Displays developer initials monogram in custom brand gradient, established year, and luxury badge.

7. **Ongoing Residential Flats Section (`index.html:338-372`)**
   - Header with custom luxury divider (`.luxury-divider`) featuring gold diamond star and fading gradient lines.
   - 3-column responsive grid rendering 6 verified flat listings (`#flats-grid`).
   - Cards feature interactive multi-image carousel with prev/next navigation, active pagination dots, and image counter (`1/4`).
   - Details: builder name, ready/ongoing status badge, title, location with icon, BHK badges, square footage, summary, key highlights, starting price, and "Get Best Price" button.
   - Bottom CTA: "Request Custom Apartment Comparison & Price Sheet".

8. **Exclusive Luxury Villas Section (`index.html:374-408`)**
   - Light gray background (`#F5F7FA`) separating sections.
   - 6 luxury villa listings (`#villas-grid`) displaying plot area, built-up area, configurations, facilities, price ranges (e.g., ₹6.50 Cr - ₹14.0 Cr), and "Arrange Private In-Person Villa Viewing" CTA.

9. **Premium Commercial & Office Spaces Section (`index.html:410-444`)**
   - 6 Grade-A commercial listings (`#commercial-grid`) featuring floor plate sizes, dedicated parking ratios, LEED certifications, lease/sale pricing, and "Request Commercial Floor-Efficiency & Leasing Deck" CTA.

10. **Plots & Land Developments Section (`index.html:446-480`)**
    - 6 plotted developments (`#plots-grid`) displaying dimensions, available plot sizes, statutory approvals (BMRDA / BDA / DTCP), gated community infrastructure, and dossier download CTA.

11. **Property Video Showcase & Modal Player (`index.html:482-600` & `1030-1047`)**
    - Dark sapphire section with subtle geometric SVG background grid.
    - Large featured 4K walkthrough video player card (7 columns) with pulsing gold play icon.
    - 3 secondary video thumbnail cards (5 columns) with video duration badges and descriptions.
    - Video Player Modal (`#video-modal`): embeds YouTube nocookie iframe player with autoplay, title, description, and smooth backdrop animation.

12. **Customer Testimonials & Reviews (`index.html:602-656`)**
    - Single active review slider with gold quote SVG watermark, 5-star rating, client quote, author photo, name, role, and property acquired.
    - 6-second auto-sliding interval (`setupTestimonialAutoSlide`).
    - Manual previous/next circle buttons and pill pagination indicators.

13. **Why Choose Property Sapphire? (`index.html:658-734`)**
    - 4-card value proposition grid:
      1. *Verified Property Information* (RERA validation, legal due diligence).
      2. *Transparent Property Guidance* (no hidden charges, clear disclosure).
      3. *Wide Range of Options* (apartments, villas, plots, corporate parks).
      4. *Dedicated Customer Assistance* (personal Senior Relationship Manager).

14. **Enquiry Callout Banner (`index.html:736-757`)**
    - Sapphire gradient banner with personalized consultation copy and gold enquiry button.

15. **Footer Section (`index.html:759-871`)**
    - 5-column layout on desktop: Company summary with white logo, Social icons (Instagram, Facebook, LinkedIn, YouTube), Quick Links, Property Categories, and Contact Details.
    - Legal copyright, RERA disclaimer, and policy links.

16. **Enquiry & Lead Generation Modal (`index.html:874-1027`)**
    - Two-step state view:
      - **View 1 (Form):** Full Name, Email, Phone (+91 with Indian mobile validation `/^(?:91)?[6789]\d{9}$/`), Category dropdown, Preferred Location, Auto-populated Property Name, Message, and submit button with spinner animation.
      - **View 2 (Success Screen):** Checkmark icon, unique tracking reference ID (e.g., `PS-LEAD-2026-8341`), lead summary, WhatsApp direct inquiry button with pre-filled message, and "Submit Another Enquiry" button.

17. **Recurring 2-Minute Enquiry Popup Engine (`js/app.js:848-885`)**
    - Runs on an interval of `2 * 60 * 1000` ms (120,000 ms).
    - Smart detection: skips triggering if any modal is already active or if the user is focused on an input/textarea/select element.
    - Automatically re-arms timer whenever an enquiry modal is manually opened or closed.

18. **Floating Quick Callback Button & Toast Notification System (`index.html:1149-1159`, `styles.css:311-341`, `js/app.js:1249-1282`)**
    - Fixed bottom-left button triggering advisory callback.
    - Fixed bottom-right toast notification queue with gold/emerald accent borders, slide-in animation, and 4.5s auto-dismiss.

---

## 4. Design System & Visual Identity Specifications

During migration to React, the visual system must be completely preserved. Below are the extracted design tokens from `styles.css` and the inline Tailwind configuration in `index.html`:

### Color Palette

| Token Name | Hex Code | Primary Usage |
| :--- | :--- | :--- |
| `--sapphire-dark` / `sapphire-dark` | `#0A1D36` / `#102B50` | Primary brand background, top bar, hero background, footer, buttons, dark text |
| `--sapphire-royal` / `sapphire-royal`| `#174A85` | Primary hover states, headers, active accents, gradients |
| `--sapphire-blue` / `sapphire-blue` | `#1A5FC2` / `#1B589F` | Secondary links, badges, focus states |
| `--sapphire-light` | `#2B72CA` | Accents and borders |
| `--sapphire-ice` | `#EBF3FC` | Badge backgrounds, light highlight tint |
| `--gold` / `gold.DEFAULT` | `#C6A15B` | Primary luxury accent, pulse buttons, dividers, active carousel dots, borders |
| `--gold-light` | `#E5C378` | Gradient highlight, hover states |
| `--gold-pale` | `#FDF8ED` | Luxury badge background, subtle pill containers |
| `--gold-dark` | `#9D7B38` | Deep gradient endpoint, text borders |
| `--charcoal` / `charcoal.DEFAULT` | `#202A35` | Primary body typography color |
| `--charcoal-light` | `#334155` | Secondary text, subheadings, labels |
| `--light-grey` | `#F5F7FA` | Alternating section background (Villas, Plots, Why Choose Us) |
| `--border-grey` | `#E2E8F0` | Subtle card borders, dividers, inputs |
| `--white` | `#FFFFFF` | Card backgrounds, pure white elements |
| `status-ready` (Green) | `#DEF7EC` / `#03543F` | Ready-to-move status badge background and text |
| `status-ongoing` (Blue) | `#E1EFFE` / `#1E429F` | Under-construction / ongoing badge background and text |
| `status-new` (Yellow) | `#FEF08A` / `#854D0E` | New-launch badge background and text |

### Typography & Font Hierarchy

The project utilizes five distinct Google Fonts linked in `index.html`:
1. **Marcellus:** Primary brand luxury serif font (used in navigation accents, branding, luxury headings).
2. **Playfair Display:** Main display heading font (`font-heading-display` / `font-heading`, italic & bold weights).
3. **Cormorant Garamond:** Secondary classic luxury serif (headings, quotes).
4. **Outfit:** Primary clean modern sans-serif body typography.
5. **Plus Jakarta Sans:** UI typography for inputs, badges, data tables, and metadata.

| Typography Role | CSS Class / Property | Font Family | Size Range | Weight |
| :--- | :--- | :--- | :--- | :--- |
| Display Headings (H1) | `.font-heading-display`, `h1` | 'Playfair Display', Georgia, serif | 32px – 60px (2rem – 3.75rem) | 800 (Extrabold) |
| Section Headings (H2) | `.font-heading-display`, `h2` | 'Playfair Display', Georgia, serif | 24px – 36px (1.5rem – 2.25rem) | 800 (Extrabold) |
| Card Titles (H3) | `.font-heading-display`, `h3` | 'Playfair Display', Georgia, serif | 20px (1.25rem) | 700 (Bold) |
| Brand Subheadings | `.font-serif-brand` | 'Marcellus', 'Cormorant Garamond' | 14px – 18px | 600 (Semibold) |
| Body Text | `html, body, p` | 'Outfit', 'Plus Jakarta Sans', sans-serif | 14px – 16px (0.875rem – 1rem) | 300, 400 |
| Badges & Tags | `span, .badge` | 'Plus Jakarta Sans', sans-serif | 10px – 12px (0.625rem – 0.75rem) | 600, 700 |
| Monospace Reference IDs| `code, font-mono` | ui-monospace, Menlo, Consolas | 12px – 14px | 700 (Bold) |

### Shadows & Elevation

```css
--shadow-sm: 0 2px 4px rgba(16, 43, 80, 0.04);
--shadow-md: 0 6px 18px rgba(16, 43, 80, 0.08);
--shadow-lg: 0 14px 34px rgba(16, 43, 80, 0.12);
--shadow-xl: 0 24px 50px rgba(16, 43, 80, 0.18);
--shadow-gold: 0 10px 25px rgba(198, 161, 91, 0.35);
```

### Key Animation Keyframes to Port
- `@keyframes elegant-pulse`: Dual box-shadow pulse applied to `.enquiry-pulse-btn`.
- `@keyframes pulse-ring`: Expanding pseudo-element ring scaling from 0.97 to 1.15.
- `@keyframes marquee-scroll`: Continuous smooth translateX from `0` to `-50%` over 45s.
- `@keyframes play-pulse`: Pulsing gold glow for the video play button.

---

## 5. Asset Inventory & Usage Analysis

All static graphic assets are currently located in `Property-Sapphire/assets/`. In the React project, these will be copied directly to `frontend/public/assets/` and referenced cleanly via `/assets/...`.

### Local Repository Assets

| File Name | File Type | Dimensions / File Size | Usage in Existing Site | Target React Path |
| :--- | :--- | :--- | :--- | :--- |
| `favicon.png` | PNG | 5.15 KB | Standard browser tab favicon (`<link rel="icon">`) | `/assets/favicon.png` |
| `favicon.svg` | SVG | 1.95 KB | Modern vector favicon | `/assets/favicon.svg` |
| `logo.png` | PNG | 185.83 KB | Primary header logo on desktop and mobile drawer | `/assets/logo.png` |
| `logo.svg` | SVG | 247.98 KB | Crisp vector logo for high-DPI displays | `/assets/logo.svg` |
| `logo-white.png` | PNG | 137.97 KB | White contrast logo used in the dark footer | `/assets/logo-white.png` |
| `logo-white.svg` | SVG | 184.17 KB | Vector format of dark footer logo | `/assets/logo-white.svg` |
| `logo-mark.png` | PNG | 99.08 KB | Monogram badge in modals (Enquiry header) & Apple Touch Icon | `/assets/logo-mark.png` |
| `logo-mark.svg` | SVG | 132.31 KB | Vector monogram mark | `/assets/logo-mark.svg` |
| `logo-original.png` | PNG | 185.83 KB | High-resolution master source logo | `/assets/logo-original.png` |

### External Media & Image Assets (From `data.js` and `index.html`)

All external photography originates from verified Unsplash CDN endpoints optimized with query parameters (`auto=format&fit=crop&q=80`). No broken links exist.

- **Hero Background:** `https://images.unsplash.com/photo-1600585154340-be6161a56a0c`
- **Flats Photography:** 24 unique curated URLs across 6 projects (4 images per project for carousel navigation).
- **Villas Photography:** 24 unique curated URLs across 6 luxury estate projects.
- **Commercial Photography:** 24 unique curated URLs across 6 corporate campuses and tech parks.
- **Plots Photography:** 24 unique curated URLs across 6 plotted developments.
- **Video Thumbnails:** 4 high-res architectural photos.
- **Client Testimonial Avatars:** 5 verified portrait photographs.
- **YouTube Embed IDs:**
  - `vid-1` (Featured Penthouse): `8a7iUjGZ3G0`
  - `vid-2` (Golf Villa Tour): `6bFqB_J6v8A`
  - `vid-3` (Commercial Campus): `b4o4G8rZ0Z4`
  - `vid-4` (Plotted Layout Tour): `7oBfT3sM2K8`

---

## 6. React Technology Stack

The React frontend will be built with modern, battle-tested tooling providing lightning-fast Hot Module Replacement (HMR) and optimized build bundles:

- **Core Framework:** React 18.3+ (or React 19)
- **Build Tool & Dev Server:** Vite 5.x / 6.x
- **Language / Syntax:** JavaScript (ESNext) with JSX
- **Styling Architecture:**
  - Tailwind CSS 3.4+ configured with the exact Property Sapphire theme extensions (`sapphire`, `gold`, `charcoal`, custom font families).
  - PostCSS & Autoprefixer.
  - Component-scoped CSS modules or a clean `src/styles/custom.css` preserving master animations (`marquee-scroll`, `pulse-ring`, `elegant-pulse`, scrollbar styling).
- **Icons:** `lucide-react` (for clean, tree-shakeable modern SVG icons matching existing SVG paths) + embedded SVG primitives where exact match is required.
- **Routing:** React Router (`react-router-dom`) configured to support multi-page routes (`/`, `/flats`, `/villas`, `/commercial`, `/plots`, `/about`, `/contact`, `/property/:id`).
- **State Management:** React Built-in Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`, `useRef`, custom hooks) + Context API for Global Leads & Modal State.

---

## 7. Proposed React Folder Structure

The React project will reside inside `Property-Sapphire/frontend`. The directory structure is meticulously organized for modularity, clean separation of concerns, and ease of maintenance:

```
Property-Sapphire/
├── .git/
├── assets/                          # Original assets preserved
├── css/                             # Original CSS preserved
├── js/                              # Original JS preserved
├── index.html                       # Original HTML preserved
├── REACT_DEVELOPMENT_PLAN.md        # This master architecture guide
└── frontend/                        # NEW: Complete React Application
    ├── public/
    │   ├── assets/                  # Ported logos, favicon, and brand marks
    │   │   ├── favicon.png
    │   │   ├── favicon.svg
    │   │   ├── logo.png
    │   │   ├── logo.svg
    │   │   ├── logo-white.png
    │   │   ├── logo-white.svg
    │   │   ├── logo-mark.png
    │   │   └── logo-mark.svg
    │   └── vite.svg
    ├── src/
    │   ├── assets/                  # Component-importable assets if needed
    │   ├── components/
    │   │   ├── common/              # Reusable UI primitives
    │   │   │   ├── Button.jsx       # Standard & pulse animated buttons
    │   │   │   ├── LuxuryDivider.jsx# Gold diamond accent divider
    │   │   │   ├── StatusBadge.jsx  # Ready / Ongoing / New status badges
    │   │   │   ├── CardCarousel.jsx # Multi-image card slider with dots & counter
    │   │   │   ├── Toast.jsx        # Notification alert item
    │   │   │   └── ToastContainer.jsx# Fixed bottom-right toast queue
    │   │   ├── layout/              # Structural wrappers
    │   │   │   ├── TopBar.jsx       # Announcement & contact phone bar
    │   │   │   ├── Header.jsx       # Sticky luxury navigation header
    │   │   │   ├── MobileDrawer.jsx # Slide-out navigation drawer
    │   │   │   ├── Footer.jsx       # 5-column footer with disclaimer
    │   │   │   └── FloatingCallback.jsx # Floating bottom-left callback CTA
    │   │   ├── sections/            # Feature-specific landing sections
    │   │   │   ├── HeroSection.jsx  # Hero title, trust pill, and CTAs
    │   │   │   ├── HeroSearch.jsx   # Glassmorphic search filter card
    │   │   │   ├── BuildersMarquee.jsx# Continuous scrolling developer ribbon
    │   │   │   ├── FlatsSection.jsx # Residential flats grid & CTA
    │   │   │   ├── VillasSection.jsx# Luxury villas grid & CTA
    │   │   │   ├── CommercialSection.jsx# Commercial office spaces & CTA
    │   │   │   ├── PlotsSection.jsx # Plotted developments & CTA
    │   │   │   ├── VideoShowcase.jsx# 4K walkthrough video feature grid
    │   │   │   ├── TestimonialsSection.jsx# Auto-sliding customer review slider
    │   │   │   ├── WhyChooseUs.jsx  # 4-card value proposition
    │   │   │   └── EnquiryCallout.jsx# Full-width sapphire gradient banner
    │   │   ├── cards/               # Property card variations
    │   │   │   ├── FlatCard.jsx     # Apartment card layout
    │   │   │   ├── VillaCard.jsx    # Villa card layout with plot specs
    │   │   │   ├── CommercialCard.jsx# Commercial card with parking & floor specs
    │   │   │   └── PlotCard.jsx     # Plotted land card with approvals
    │   │   └── modals/              # Interactive dialog overlays
    │   │       ├── EnquiryModal.jsx # Lead form & submission confirmation view
    │   │       └── VideoModal.jsx   # YouTube responsive player modal
    │   ├── context/
    │   │   ├── LeadContext.jsx      # Global customer enquiry state & submission handling
    │   │   ├── ModalContext.jsx     # Controls Enquiry and Video modals
    │   │   └── ToastContext.jsx     # Manages toast notification triggers
    │   ├── hooks/
    │   │   ├── useScrollHeader.js   # Detects window scroll to apply header styling
    │   │   ├── useSmoothScroll.js   # Handles anchor scrolling with offset
    │   │   ├── useEnquiryTimer.js   # 2-minute recurring popup logic with checks
    │   │   └── useKeyboardShortcuts.js# Listens for Escape key dismissals
    │   ├── services/
    │   │   ├── propertyData.js      # Clean ES module export of PROPERTY_DATA
    │   │   └── leadService.js       # Customer enquiry registration & duplicate prevention
    │   ├── styles/
    │   │   ├── index.css            # Tailwind directives & CSS variables
    │   │   └── animations.css       # Custom keyframes & luxury effects
    │   ├── App.jsx                  # Main application orchestrator
    │   └── main.jsx                 # Vite React DOM root entrypoint
    ├── index.html                   # HTML template with Google Fonts & metadata
    ├── package.json                 # Project dependencies and build scripts
    ├── postcss.config.js            # PostCSS configuration for Tailwind
    ├── tailwind.config.js           # Tailwind theme configuration
    └── vite.config.js               # Vite build and server settings
```

---

## 8. Component Architecture & Props Mapping

Every section of the existing HTML maps to a dedicated, single-responsibility React component:

```mermaid
classDiagram
    class App {
      +LeadProvider
      +ModalProvider
      +ToastProvider
    }
    class Layout {
      +TopBar
      +Header
      +MobileDrawer
      +Footer
      +FloatingCallback
    }
    class MainContent {
      +HeroSection
      +HeroSearch
      +BuildersMarquee
      +FlatsSection
      +VillasSection
      +CommercialSection
      +PlotsSection
      +VideoShowcase
      +TestimonialsSection
      +WhyChooseUs
      +EnquiryCallout
    }
    class Modals {
      +EnquiryModal
      +VideoModal
    }
    App --> Layout
    App --> MainContent
    App --> Modals
```

### Component Breakdown & Specifications:

#### 1. `TopBar.jsx`
- **Existing HTML:** `index.html:58-85`
- **Props:** None.
- **Features:** Direct phone helpline, enquiries email, and RERA verified trust badge.

#### 2. `Header.jsx`
- **Existing HTML:** `index.html:87-135`
- **State & Hooks:** Uses `useScrollHeader(40)` to dynamically apply background blur and border.
- **Interactions:**
  - Navigation links trigger `smoothScrollTo(targetId)`.
  - "Enquiry" button calls `openEnquiryModal('', 'Flats')`.
  - Hamburger button toggles `isMobileDrawerOpen`.

#### 3. `MobileDrawer.jsx`
- **Existing HTML:** `index.html:137-187`
- **Props:** `isOpen` (boolean), `onClose` (function).
- **Interactions:** Backdrop click or close button closes the drawer. Anchor clicks navigate and close drawer.

#### 4. `HeroSearch.jsx`
- **Existing HTML:** `index.html:236-308`
- **State:** Local state for `propertyType`, `location`, `budget`.
- **Interactions:** "Search Now" determines corresponding section anchor (`#flats-section`, `#villas-section`, etc.), invokes `smoothScrollTo()`, and calls `showToast()`.

#### 5. `BuildersMarquee.jsx`
- **Existing HTML:** `index.html:313-336`
- **Props:** `builders` (array from `propertyData.js`).
- **Features:** Renders developer badges twice in a continuous flex container; hover pauses marquee.

#### 6. Property Section Components (`FlatsSection`, `VillasSection`, `CommercialSection`, `PlotsSection`)
- **Existing HTML:** Lines 338-372, 374-408, 410-444, 446-480.
- **Components:**
  - Map over items from `propertyData`.
  - Render dedicated card components (`FlatCard`, `VillaCard`, `CommercialCard`, `PlotCard`).
  - Provide section headers with `LuxuryDivider`.
  - Action buttons to open enquiry modal pre-filled with the category name.

#### 7. `CardCarousel.jsx` (Core Reusable Card Element)
- **Existing HTML:** `js/app.js:201-244`
- **Props:** `images` (array of strings), `projectName` (string).
- **State:** `currentIndex` (integer, default 0).
- **Interactions:**
  - Left / Right chevron buttons (stops propagation so clicking does not trigger parent card clicks).
  - Dot indicators for direct image jumps.
  - Active counter badge (`${currentIndex + 1}/${images.length}`).

#### 8. `VideoShowcase.jsx` & `VideoModal.jsx`
- **Existing HTML:** `index.html:482-600` & `1030-1047`
- **State:** `activeVideo` in `ModalContext`.
- **Interactions:** Clicking featured or secondary thumbnail triggers `openVideoModal(video)`. The modal renders a responsive YouTube iframe with `autoplay=1` and `rel=0`. Pressing `Escape` or clicking backdrop closes modal.

#### 9. `TestimonialsSection.jsx`
- **Existing HTML:** `index.html:602-656` & `js/app.js:646-746`
- **State:** `currentIndex` (integer).
- **Features:** Automatic sliding every 6000ms using a clean `useEffect` timer. Manual navigation resets timer.

#### 10. `EnquiryModal.jsx`
- **Existing HTML:** `index.html:874-1027`
- **Context:** Managed via `useModalContext()` (`isOpen`, `prefilledProperty`, `prefilledCategory`).
- **State:** Form inputs (`fullName`, `email`, `phone`, `category`, `location`, `propertyName`, `message`), `isSubmitting` (boolean), `errors` (object), `submittedLead` (object or null).
- **Validation:**
  - Full Name: `>= 3` chars.
  - Email: standard RFC regex.
  - Phone: Indian mobile regex (`/^(?:91)?[6789]\d{9}$/`).
- **Actions:** Upon valid submission, generates `PS-LEAD-2026-XXXX`, commits lead to `LeadContext` (which syncs to `localStorage`), displays success view with WhatsApp link, and triggers toast.

---

## 9. CSS & Styling Migration Strategy

### 1. Tailwind CSS Configuration (`tailwind.config.js`)
The inline `tailwind.config` in `index.html` will be ported into a formal `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sapphire: {
          dark: '#0A1D36',
          royal: '#174A85',
          blue: '#1A5FC2',
          light: '#2B72CA',
          ice: '#EBF3FC'
        },
        gold: {
          DEFAULT: '#C6A15B',
          light: '#E5C378',
          pale: '#FDF8ED',
          dark: '#9D7B38'
        },
        charcoal: {
          DEFAULT: '#202A35',
          light: '#334155'
        }
      },
      fontFamily: {
        serifBrand: ['Marcellus', 'Cormorant Garamond', 'Playfair Display', 'serif'],
        heading: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Outfit', 'Plus Jakarta Sans', 'sans-serif']
      },
      boxShadow: {
        'sapphire-sm': '0 2px 4px rgba(16, 43, 80, 0.04)',
        'sapphire-md': '0 6px 18px rgba(16, 43, 80, 0.08)',
        'sapphire-lg': '0 14px 34px rgba(16, 43, 80, 0.12)',
        'sapphire-xl': '0 24px 50px rgba(16, 43, 80, 0.18)',
        'gold': '0 10px 25px rgba(198, 161, 91, 0.35)',
      }
    },
  },
  plugins: [],
}
```

### 2. Custom CSS & Keyframes (`src/styles/animations.css`)
Custom keyframes from `styles.css` that cannot be purely expressed via Tailwind utilities will be preserved in a dedicated stylesheet:
- Marquee infinite scroll track (`.marquee-track`)
- Enquiry button pulse & outer ring (`.enquiry-pulse-btn`, `elegant-pulse`, `pulse-ring`)
- Video play button pulse (`play-pulse`)
- Modal backdrop blur and scale-up transitions (`.modal-backdrop`, `.modal-content-box`)
- Toast slide-in/out transitions
- Custom luxury webkit scrollbars

### 3. Font Integration (`frontend/index.html`)
The Google Fonts preconnect and `<link>` elements will be embedded into `frontend/index.html` to ensure zero font flickering or layout shift during initial load.

---

## 10. Functional & State Management Requirements

All existing interactive behaviors will be migrated faithfully:

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Browsing : User scrolls & explores
    Browsing --> ModalOpen : User clicks Enquiry CTA
    Browsing --> AutoPopup : 2-min timer triggers (if idle)
    ModalOpen --> Submitting : Form validated & submitted
    Submitting --> SuccessView : Unique lead reference ID generated
    SuccessView --> Idle : Modal closed
```

1. **Client Enquiry Handling & Reference Generation:**
   - On valid customer enquiry submission, generates a unique tracking reference ID (e.g. `PS-LEAD-2026-XXXX`).
   - Summarizes enquiry details and triggers direct WhatsApp consultation link pre-populated with customer context.
   - Prevents duplicate submissions within the current session.
2. **Recurring 2-Minute Popup Safeguards:**
   - Timer interval: 120,000 ms.
   - Guard condition: Never trigger if `isEnquiryModalOpen` or `isVideoModalOpen` is true, or if `document.activeElement` is an `INPUT`, `TEXTAREA`, or `SELECT`.
   - Opening or closing the modal automatically restarts the 2-minute counter.
3. **Form Validation Logic:**
   - Strict Indian mobile phone verification: cleans whitespace/hyphens and checks regex `/^(?:91)?[6789]\d{9}$/`.
   - Real-time inline field error highlighting with red border and error message.
   - Button disables during simulation with loading spinner to prevent double submissions.
4. **Keyboard Shortcuts:**
   - `Escape`: Closes any currently active modal and mobile drawer.

---

## 11. Responsive Design Specifications

The React application must provide a responsive experience across all screen sizes:

| Breakpoint | Width Range | Layout & Navigation Behavior |
| :--- | :--- | :--- |
| **Mobile** | `< 640px` (sm) | Top announcement bar hidden; compact header with hamburger toggle; 1-column property cards; full-width search dropdowns; single-column footer; modal width 95vw. |
| **Tablet** | `640px – 1023px` (md) | Top announcement bar visible; 2-column property card grids; search bar in 2x2 grid; 2-column footer. |
| **Desktop** | `1024px – 1279px` (lg) | Full horizontal navigation bar; 3-column property card grids; 4-column search bar layout; 5-column footer; 7-to-5 video showcase split. |
| **Wide Desktop**| `>= 1280px` (xl/2xl) | Max-width container constrained to `max-w-7xl` (1280px) with centered auto-margins and padding. |

---

## 12. Performance, Optimization & Code Quality

### Essential Migration Improvements:
1. **Component Decomposition:** Split monolithic 1,165-line HTML and 1,337-line JS into focused, single-purpose components (< 200 lines each).
2. **Native Image Lazy Loading:** All carousel and thumbnail images will include `loading="lazy"` and `decoding="async"`.
3. **Clean Memory Management:** All timers (`setInterval` for marquee, testimonials, and 2-minute popup) will be strictly cleaned up in `useEffect` return functions to eliminate memory leaks.
4. **Accessible Semantics (a11y):** ARIA attributes for carousel buttons (`aria-label="Previous Image"`), modal dialog roles (`role="dialog"`, `aria-modal="true"`), and accessible form labels.
5. **Tree-Shaking:** Vite's Rollup bundler will tree-shake unused code and bundle assets with hashed filenames for aggressive caching.

### Optional Future Enhancements (Post-Migration):
- Real backend API integration (Node.js/Express or Supabase) replacing `localStorage`.
- Detail routes (`/flats/:id`, `/villas/:id`) with dynamic metadata via React Router.
- WebP/AVIF image format conversion for local assets.

---

## 13. Step-by-Step Implementation Roadmap

The migration will be executed methodically across 10 sequential phases:

```mermaid
flowchart TD
    P1[Phase 1: Project Setup & Vite Initialization] --> P2[Phase 2: Asset Migration]
    P2 --> P3[Phase 3: Design System & Styling Setup]
    P3 --> P4[Phase 4: Data Layer & Services]
    P4 --> P5[Phase 5: Global Contexts & Custom Hooks]
    P5 --> P6[Phase 6: Reusable UI & Card Components]
    P6 --> P7[Phase 7: Main Landing Page Sections]
    P7 --> P8[Phase 8: Customer Modals & Overlays]
    P8 --> P9[Phase 9: App Integration & Wiring]
    P9 --> P10[Phase 10: Testing, Verification & Visual Audit]
```

### Phase 1: Vite & React Setup
- Initialize Vite React project inside `Property-Sapphire/frontend`.
- Install dependencies: `react`, `react-dom`, `lucide-react`, `tailwindcss`, `postcss`, `autoprefixer`.
- Configure `vite.config.js` and `package.json` scripts (`dev`, `build`, `preview`).

### Phase 2: Asset Migration
- Copy all files from `Property-Sapphire/assets/` to `Property-Sapphire/frontend/public/assets/`.
- Validate that all SVGs, logos, and favicons are accessible.

### Phase 3: Design System & Styling Setup
- Create `tailwind.config.js` with exact colors, font families, and shadows.
- Create `src/styles/index.css` with `@tailwind` directives and CSS root variables.
- Create `src/styles/animations.css` with custom `@keyframes`.
- Configure Google Fonts in `frontend/index.html`.

### Phase 4: Data Layer & Services
- Port `js/data.js` into a clean ES Module: `src/services/propertyData.js`.
- Create `src/services/leadService.js` with functions: `registerEnquiry()`, `isDuplicateSubmission()`.
- Create `src/services/validation.js` with Indian phone and email validators.

### Phase 5: Global Contexts & Custom Hooks
- Implement `LeadContext.jsx` for enquiry submission and reference tracking.
- Implement `ModalContext.jsx` for managing modal open/close states and pre-filled data.
- Implement `ToastContext.jsx` for queuing notifications.
- Implement `useScrollHeader.js`, `useSmoothScroll.js`, `useEnquiryTimer.js`, and `useKeyboardShortcuts.js`.

### Phase 6: Reusable UI & Card Components
- Develop `Button.jsx`, `LuxuryDivider.jsx`, `StatusBadge.jsx`, `CardCarousel.jsx`.
- Develop `FlatCard.jsx`, `VillaCard.jsx`, `CommercialCard.jsx`, `PlotCard.jsx`.

### Phase 7: Main Landing Page Sections
- Build `TopBar.jsx`, `Header.jsx`, `MobileDrawer.jsx`, `Footer.jsx`, `FloatingCallback.jsx`.
- Build `HeroSection.jsx` and `HeroSearch.jsx`.
- Build `BuildersMarquee.jsx`.
- Build `FlatsSection.jsx`, `VillasSection.jsx`, `CommercialSection.jsx`, `PlotsSection.jsx`.
- Build `VideoShowcase.jsx`.
- Build `TestimonialsSection.jsx`.
- Build `WhyChooseUs.jsx` and `EnquiryCallout.jsx`.

### Phase 8: Customer Modals & Overlays
- Build `EnquiryModal.jsx` (Form view and Confirmation view with WhatsApp link).
- Build `VideoModal.jsx` (YouTube nocookie iframe embed).

### Phase 9: App Integration & Wiring
- Connect all sections and modals in `App.jsx`.
- Wrap the tree in `ToastProvider`, `LeadProvider`, and `ModalProvider`.
- Verify smooth scrolling, popup timers, and hotkeys.

### Phase 10: Testing, Debugging & Visual Audit
- Run Vite production build (`npm run build`).
- Verify zero console errors, zero broken assets, and 100% responsive fidelity.

---

## 14. Testing & Quality Assurance Strategy

To ensure zero regressions from the original static website, the following verification checklist must be executed:

| Test Category | Verification Item | Expected Behavior |
| :--- | :--- | :--- |
| **Visual Fidelity** | Header & Sticky Scroll | Header becomes translucent with blur and border upon scrolling past 40px. |
| **Visual Fidelity** | Luxury Branding & Gold Accent | All gold gradients, badges, divider stars, and buttons render identically to original. |
| **Interactive** | Card Image Carousels | Clicking next/prev advances image; dots update; counter (`1/4`) updates; stopPropagation prevents card click. |
| **Interactive** | Hero Search Bar | Selecting type/location/budget and clicking "Search Now" scrolls to target section and fires toast. |
| **Interactive** | Video Player Modal | Clicking featured video or secondary cards opens modal with corresponding YouTube video playing. Esc closes. |
| **Interactive** | Testimonials Auto-Slide | Slides advance automatically every 6 seconds. Manual arrow click pauses and resets the timer. |
| **Lead Generation** | Enquiry Validation | Form rejects invalid emails and non-Indian phone numbers (must be 10 digits starting with 6-9). |
| **Lead Generation** | Submission Flow | 700ms simulation displays spinner; generates `PS-LEAD-2026-XXXX`; reveals confirmation screen with WhatsApp link. |
| **Lead Generation** | Recurring 2-Min Popup | Opens enquiry modal after 2 minutes of idle browsing. Does not trigger if user is typing or if another modal is open. |
| **Responsiveness** | Mobile Navigation | Hamburger button opens drawer; drawer closes on link click or backdrop tap; body scroll is locked when open. |
| **Build Verification**| Production Build | `npm run build` runs with zero warnings or errors; output in `frontend/dist/` is optimized. |

---

## 15. Conclusion & Next Steps

This development plan provides the complete, authoritative blueprint for migrating **Property-Sapphire** into a modern React application within `Property-Sapphire/frontend`.

### Immediate Actions for Development Team:
1. Ensure Node.js (v18+) and npm are available in the development environment.
2. Navigate to `C:\Users\SMPM2\Desktop\desktop_documents\Project 5886\syed\Property-Sapphire`.
3. Create the `frontend` folder and initialize the Vite React project following **Phase 1** of the roadmap.
4. Execute phases 2 through 10 systematically using this document as the definitive technical reference.
