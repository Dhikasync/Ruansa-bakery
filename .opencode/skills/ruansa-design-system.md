# Ruansa --- Design System & Technical Plan

> **Project:** ELORA Digital Business --- Dummy Portfolio\
> **Project type:** Modern local bakery website\
> **Status:** Concept and planning (revision 2)\
> **Scope:** Responsive multi-page storefront with a frontend-only cart
> and WhatsApp ordering\
> **Brand name:** Ruansa\
> **UI language:** Indonesian (code, routes, and token names in English)

------------------------------------------------------------------------

## 1. Product direction

### Brand concept

Ruansa is a fictional Indonesian neighborhood bakery brand built around
everyday freshness, warmth, and approachable quality.

**Brand idea:** Modern bakery for everyday moments.

**Working tagline:** *Hangatnya Roti, Dekatnya Cerita.*

All content (name, address, hours, phone number, prices) is demo content.
The footer must carry a visible "Demo project" label so the site is never
mistaken for a real business.

### Brand personality

-   Warm and welcoming
-   Modern, but not overly minimal or cold
-   Quality-focused, without feeling exclusive or expensive
-   Friendly and familiar to a broad Indonesian audience
-   Simple, clear, and easy to navigate

### Target audience

A broad everyday audience in Indonesia: people looking for bread,
pastries, cakes, or drinks for breakfast, snacks, sharing, and small
celebrations.

### Experience principles

1.  Make products easy to discover.
2.  Make prices and product information easy to understand.
3.  Keep ordering straightforward, especially on mobile.
4.  Use lifestyle photography to communicate warmth and appetite.
5.  Keep the interface visually distinctive without adding unnecessary
    effects.

------------------------------------------------------------------------

## 2. Visual design system

### 2.1 Color palette

Use warm, food-inspired neutrals. Cream is the main canvas; brown is
used for text emphasis and important actions.

**Brand tokens**

  Token                  Hex         Intended use
  ---------------------- ----------- ----------------------------------------------
  `color-cream`          `#F5F0E7`   Main page background
  `color-beige`          `#E5D5C1`   Secondary sections, subtle surfaces
  `color-toast`          `#B98256`   Decorative accent (non-text only, see rules)
  `color-brown`          `#79543C`   Primary buttons, selected states, emphasis
  `color-brown-dark`     `#664630`   Primary button hover / pressed
  `color-dark`           `#302B27`   Main text, footer, focus ring
  `color-white`          `#FFFFFF`   Cards and clean content surfaces
  `color-muted`          `#5F574F`   Secondary text
  `color-border`         `#E4DBD0`   Decorative dividers only
  `color-border-strong`  `#8C7F72`   Input borders and UI component boundaries

**Status tokens** (kept separate from the brand palette)

  Token                Hex         Use
  -------------------- ----------- ------------------------------
  `color-success`      `#2E6B3E`   Success text and icon
  `color-success-bg`   `#E6F1E8`   Success message background
  `color-error`        `#B3261E`   Error text, icon, field border
  `color-error-bg`     `#FBE9E7`   Error message background
  `color-warning`      `#8A5A00`   Warning text and icon
  `color-warning-bg`   `#FBF0D9`   Warning message background

Status messages always combine color with an icon and text, never color
alone.

**Contrast reference** (approximate ratios; re-verify with a contrast
checker after any color change)

  Foreground                Background          Ratio    Verdict
  ------------------------- ------------------- -------- ---------------------
  `dark`                    `cream`             \~12:1   Pass
  `brown`                   `cream`             \~5.9:1  Pass
  `white`                   `brown`             \~6.7:1  Pass
  `white`                   `brown-dark`        \~8.5:1  Pass
  `muted`                   `cream`             \~6.2:1  Pass
  `muted`                   `beige`             \~4.9:1  Pass
  `muted`                   `white`             \~7:1    Pass
  `error`                   `white` / `cream`   \~6:1    Pass
  `border-strong`           `cream` / `white`   \~3.4:1  Pass (UI components)
  `white` on `toast`        ---                 \~3.3:1  **Fail for text**
  `dark` on `toast`         ---                 \~4.3:1  **Avoid for small text**
  `toast`                   `cream`             \~2.9:1  **Not enough alone**

**Usage rules**

-   Keep body text high-contrast against its background.
-   `color-toast` is decorative only: underlines, icons, badges with
    large text, illustrations. Never put small text on it and never rely
    on it alone to mark a selected state or a component boundary.
-   Selected states (active category filter, current nav item) use
    `brown` background with white text, or `brown` text with an
    underline.
-   Do not use `brown` for long paragraphs.
-   Use cream as the default page background, not every individual card.
-   Use beige sparingly to separate sections.
-   Avoid gradients as a default visual treatment.

### 2.2 Typography

**Pairing**

-   Display / selected headings: `DM Serif Display` (single weight, 400)
-   Body / UI: `Plus Jakarta Sans` (400, 500, 600, 700)

Load fonts through Fontsource (`@fontsource/dm-serif-display` and
`@fontsource-variable/plus-jakarta-sans`) so they are bundled with the
site and need no external request. Use `font-display: swap`.

Use the serif display face selectively to add personality. Navigation,
product details, buttons, prices, and body copy use the sans-serif
family. Never apply `font-bold` to `DM Serif Display`; it only ships one
weight and the browser would fake a bold.

Type scale (matches Tailwind defaults):

  Token         Size   Line height   Usage
  ------------- ------ ------------- ----------------------------------
  `text-xs`     12px   1.5           Labels, metadata
  `text-sm`     14px   1.5           Supporting text
  `text-base`   16px   1.6           Body text
  `text-lg`     18px   1.6           Lead paragraphs
  `text-xl`     20px   1.4           Small section headings
  `text-2xl`    24px   1.3           Section headings
  `text-3xl`    30px   1.25          Large headings
  `text-4xl`    36px   1.2           Hero heading on smaller screens
  `text-5xl`    48px   1.1           Hero heading on larger screens

Weights: body 400, UI labels and prices 500--600, buttons 600, sans
headings 600--700.

Use responsive sizing where needed. Avoid using large display text for
every section.

### 2.3 Spacing and layout

Use a consistent spacing scale based on 4px (identical to Tailwind's
default scale):

  Token        Value
  ------------ -------
  `space-1`    4px
  `space-2`    8px
  `space-3`    12px
  `space-4`    16px
  `space-6`    24px
  `space-8`    32px
  `space-10`   40px
  `space-12`   48px
  `space-16`   64px
  `space-20`   80px

Layout guidance:

-   Mobile page gutters: 20px--24px
-   Desktop page gutters: 32px--48px
-   Main content max-width: approximately 1200px
-   Section spacing: 64px--96px on desktop, 40px--64px on mobile
-   Minimum touch target: 44 × 44px for every button, icon button, link
    in navigation, filter chip, and quantity control
-   Use whitespace to create hierarchy; do not fill every available area

**Product grid breakpoints**

  Viewport       Columns   Notes
  -------------- --------- ------------------------------------------------
  \< 380px       1         Prevents cramped names, prices, and buttons
  380px--767px   2         Use the compact card (see section 3)
  768px--1023px  3
  ≥ 1024px       4

### 2.4 Shape, borders, and shadows

-   Buttons: medium rounded corners, approximately 8px--12px
-   Product cards: approximately 12px--16px radius
-   Inputs: approximately 8px--10px radius
-   Decorative borders: thin, `color-border`
-   Input and control borders: 1px, `color-border-strong`
-   Shadows: soft and rare; prefer contrast and spacing over heavy
    elevation
-   Avoid excessive pill-shaped components

### 2.5 Photography direction

The photography should feel like real bakery moments, not luxury food
advertising.

**Preferred imagery**

-   Friends or family sharing bread and drinks
-   Hands preparing, cutting, or serving baked goods
-   Fresh bread and pastries on a table
-   Cozy bakery counter or shop atmosphere
-   Close-up textures that make products feel appetizing

**Art direction**

-   Warm natural daylight
-   Wood, linen, ceramic, and other natural textures
-   Warm but believable color grading
-   A mix of wide lifestyle images and close-up product images
-   Keep the product recognizable and visually clear

**Avoid**

-   Overly dark, dramatic luxury styling
-   Excessive white studio backgrounds
-   Inconsistent image temperatures
-   Busy compositions that compete with the product

**Sourcing and delivery**

-   Use free-license stock (for example Unsplash or Pexels). Check the
    license of each image and keep a list of credits in the README.
-   Export as WebP, with a JPEG fallback only if needed.
-   Crop consistently: 4:5 or 1:1 for product images, 16:9 or 3:2 for
    lifestyle images.
-   Always set `width` and `height` (or CSS `aspect-ratio`) to avoid
    layout shift.
-   Hero image is eager-loaded; all other images use `loading="lazy"`.
-   Every informative image has meaningful alt text, stored with the
    product data. Decorative images use `alt=""`.

------------------------------------------------------------------------

## 3. UI component guidelines

### Buttons

**Primary**

-   `brown` background, white text
-   Hover / pressed: `brown-dark`
-   Clear action label, e.g. "Lihat Menu" or "Pesan Sekarang"

**Secondary**

-   Transparent or cream background
-   `brown` text and a 1px `brown` border

**Text action**

-   Low-emphasis links such as "Lihat semua"
-   `brown` text, underline on hover and focus

**Interaction rules**

-   Focus ring on every interactive element: 2px solid `color-dark` with
    a 2px offset (never remove the outline without replacing it)
-   Transition around 150--200ms on color and background only
-   Disabled: 50% opacity, `cursor: not-allowed`, and
    `aria-disabled` / `disabled` set correctly; the label should still be
    readable
-   Minimum 44px touch target on mobile

### Product card

Each product card contains:

1.  Product image (fixed aspect ratio)
2.  Product name
3.  Short description, if useful (hidden in the compact card)
4.  Price in Indonesian rupiah
5.  Add-to-cart or view-detail action

Two variants:

-   **Standard card** (3--4 column grid): image, name, one-line
    description, price, add-to-cart button.
-   **Compact card** (2 column grid on small phones): image, name
    (max 2 lines), price, icon-sized add button (still 44px).

Keep card layouts consistent. Do not show too much copy in the catalog
grid. An unavailable product keeps its card, shows a text label
"Habis", and disables the add button.

### Form fields

-   Always show a visible label
-   Use placeholder text only as supporting guidance
-   Show validation feedback near the relevant field, with icon and text
    (not color alone), linked via `aria-describedby`
-   Visible focus states
-   Fields are full-width on mobile
-   Border uses `color-border-strong`; invalid state uses `color-error`
    border plus an error message

### Navigation

Labels are in Indonesian:

-   Brand wordmark: **Ruansa**
-   Beranda (`/`)
-   Menu (`/menu`)
-   Tentang (`/about`)
-   Kontak (`/contact`)
-   Cart indicator with item count (`/cart`)

On mobile, use a compact pattern: wordmark, cart icon with count badge,
and a clearly labelled menu button that opens a full-width panel. The
cart stays visible outside the menu panel. Mark the current page with
`aria-current="page"`.

### Feedback states

Design the following states, not just the default state:

-   Loading (only where asynchronous work exists)
-   Empty cart
-   Product added to cart (inline confirmation, announced to screen
    readers with `aria-live="polite"`; no blocking modal)
-   Invalid form input
-   WhatsApp message prepared (see section 5)
-   Unavailable product ("Habis")
-   Product not found (invalid slug)
-   Page not found (404)
-   `localStorage` unavailable (cart works in memory for the session)

------------------------------------------------------------------------

## 4. Sitemap and page requirements

Each page sets its own `<title>` (for example "Menu --- Ruansa") and meta
description.

### Home (`/`)

Suggested sections:

1.  Header and navigation
2.  Lifestyle hero with a clear menu CTA
3.  Product categories
4.  Best sellers
5.  Short brand story
6.  Bakery atmosphere / lifestyle section
7.  Ordering CTA
8.  Footer with contact, social links, and "Demo project" label

### Menu (`/menu`)

-   Product grid
-   Category filters (Semua, Roti, Pastry, Kue, Minuman); the active
    filter is reflected in the URL (`/menu?kategori=pastry`) so it
    survives refresh and can be shared
-   Product search only if it improves the experience
-   Clear product prices
-   Add-to-cart or product-detail action
-   Empty result state if a filter returns nothing

### Product detail (`/menu/:slug`)

-   Product image
-   Product name and price
-   Description
-   Optional `details` text (ingredients, size, allergen note)
-   Quantity selector (1--99)
-   Add-to-cart action
-   Related products from the same category (optional)
-   "Produk tidak ditemukan" state with a link back to the menu

### About (`/about`)

-   Brand story
-   Bakery values
-   Lifestyle imagery
-   Keep the copy concise and believable

### Contact (`/contact`)

-   WhatsApp contact CTA
-   Address / opening hours as clearly fictional demo content
-   Social links
-   Optional contact form only if it has a clear purpose

### Cart (`/cart`)

-   Selected products
-   Quantity controls
-   Remove item
-   Subtotal, with the note "Belum termasuk ongkir. Total akhir
    dikonfirmasi lewat WhatsApp."
-   Optional fields: customer name, order note
-   Two separate actions:
    -   **Pesan via WhatsApp** (primary)
    -   **Kosongkan keranjang** (text action, asks for confirmation)
-   Empty-cart state with a link to the menu

### Not found (`*`)

-   Short friendly message and links to Beranda and Menu

------------------------------------------------------------------------

## 5. Ordering flow

### Recommended demo flow

1.  Visitor opens the menu.
2.  Visitor filters or browses products.
3.  Visitor adds products to the cart.
4.  Cart state updates immediately.
5.  Visitor opens the cart and checks quantities.
6.  Visitor optionally enters a name and note.
7.  Visitor selects "Pesan via WhatsApp".
8.  The site prepares a readable order summary and opens WhatsApp with a
    prefilled message.
9.  The cart is **not** cleared automatically; the visitor decides.

The WhatsApp number and all demo business details must be clearly marked
as placeholders until replaced with approved details.

**Important:** This is a demo ordering flow, not a real payment or
order-management backend. Do not claim that an order is confirmed merely
because WhatsApp opens. Use wording such as "Pesan siap dikirim.
Periksa dan kirim lewat WhatsApp. Pesanan dikonfirmasi setelah penjual
membalas."

### WhatsApp message format

Generated in `src/lib/whatsapp.ts`:

``` text
Halo Ruansa, saya ingin memesan:

1. Croissant Butter x2 - Rp 36.000
2. Roti Tawar Gandum x1 - Rp 32.000

Subtotal: Rp 68.000 (belum termasuk ongkir)

Nama: Budi
Catatan: Diambil sore ini

Pesan ini dibuat dari website demo Ruansa.
```

Rules:

-   Build the link as `https://wa.me/<number>?text=<encoded message>`,
    using `encodeURIComponent` on the whole message.
-   The number is stored in one constant (or `VITE_WHATSAPP_NUMBER`),
    uses international format without `+` or leading zero (62...), and is
    marked as a placeholder in a code comment and in the README.
-   Currency formatting comes from the shared rupiah formatter, so the
    cart and the message always match.
-   Open the link in a new tab with `rel="noopener noreferrer"`.

### Cart behavior

-   Store cart state in React Context with `useReducer`.
-   Persist the cart in `localStorage` under the key `ruansa-cart-v1`,
    saved as `{ "version": 1, "items": CartItem[] }`.
-   Store product IDs and quantities only; derive product details and
    totals from the product catalogue.
-   On load, parse defensively:
    -   wrap `JSON.parse` and storage access in `try/catch`
    -   ignore the data if the version does not match
    -   drop items whose product ID no longer exists or is unavailable
    -   clamp quantities to 1--99
-   If `localStorage` is unavailable (for example private mode), keep
    the cart in memory and continue without errors.
-   Handle quantity changes and item removal; decreasing from 1 asks to
    remove the item instead of deleting silently.
-   Validate that the cart is not empty before preparing an order
    message.

------------------------------------------------------------------------

## 6. Recommended technology stack

### Recommended stack: React + Vite

  -----------------------------------------------------------------------
  Area                    Choice                  Why
  ----------------------- ----------------------- -----------------------
  App                     React                   Enough for a small
                                                  interactive storefront

  Build tool              Vite                    Fast development and
                                                  simple setup

  Language                TypeScript              Safer product and cart
                                                  data structures

  Styling                 Tailwind CSS v4         Tokens live in CSS via
                          (`@tailwindcss/vite`)   `@theme`; fast,
                                                  consistent responsive
                                                  styling

  Routing                 React Router            Only needed for
                                                  distinct page URLs

  Icons                   Lucide React            Consistent lightweight
                                                  icon set

  Fonts                   Fontsource              Bundled fonts, no
                                                  external requests

  Cart state              React Context +         Enough for this
                          `useReducer`            project's small shared
                                                  state

  Persistence             `localStorage`          Keeps demo cart between
                                                  refreshes

  Animation               CSS transitions         No animation library
                                                  needed initially

  Deployment              Netlify                 Simple static frontend
                                                  deployment
  -----------------------------------------------------------------------

### Design tokens in Tailwind v4

Define tokens in `src/index.css`:

``` css
@import "tailwindcss";

@theme {
  --color-cream: #F5F0E7;
  --color-beige: #E5D5C1;
  --color-toast: #B98256;
  --color-brown: #79543C;
  --color-brown-dark: #664630;
  --color-dark: #302B27;
  --color-white: #FFFFFF;
  --color-muted: #5F574F;
  --color-border: #E4DBD0;
  --color-border-strong: #8C7F72;

  --color-success: #2E6B3E;
  --color-success-bg: #E6F1E8;
  --color-error: #B3261E;
  --color-error-bg: #FBE9E7;
  --color-warning: #8A5A00;
  --color-warning-bg: #FBF0D9;

  --font-display: "DM Serif Display", Georgia, serif;
  --font-sans: "Plus Jakarta Sans Variable", system-ui, sans-serif;
}

@layer base {
  body {
    background-color: var(--color-cream);
    color: var(--color-dark);
    font-family: var(--font-sans);
  }

  :focus-visible {
    outline: 2px solid var(--color-dark);
    outline-offset: 2px;
  }
}
```

### Why not Next.js for this project?

Next.js is a good framework, but its server-side and full-stack
capabilities are not needed for this particular demo. The project has no
authentication, database, server actions, payment integration, or
content-management requirement.

Use Next.js later if a real project needs server-rendered pages, more
advanced SEO requirements, backend endpoints, or a larger integrated
application.

### Why not add more libraries?

Avoid adding dependencies unless a real requirement appears.

-   No Redux or Zustand: the cart is small enough for Context +
    `useReducer`.
-   No Framer Motion: CSS transitions are enough for subtle
    interactions.
-   No component library required: build a small set of branded
    components.
-   No database: product data can live in a local TypeScript file.
-   No backend: WhatsApp handles the demo order handoff.
-   No payment gateway: outside the scope of this portfolio demo.

### Netlify configuration

Because this is a single-page app, direct visits and refreshes on routes
such as `/menu/croissant-butter` need a rewrite. Add
`public/_redirects`:

``` text
/*    /index.html   200
```

Build command: `npm run build`. Publish directory: `dist`.

------------------------------------------------------------------------

## 7. Suggested project structure

``` text
ruansa/
├── public/
│   ├── images/
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── products/
│   │   └── ui/
│   ├── data/
│   │   └── products.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── MenuPage.tsx
│   │   ├── ProductPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── CartPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── lib/
│   │   ├── format.ts
│   │   └── whatsapp.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

Keep the structure small. Do not create folders for abstractions that
are not yet used (add `hooks/` only when a real custom hook appears).

------------------------------------------------------------------------

## 8. Data model

Keep demo product data in a local TypeScript file.

``` ts
export type Category = "bread" | "pastry" | "cake" | "drink";

export const CATEGORY_LABELS: Record<Category, string> = {
  bread: "Roti",
  pastry: "Pastry",
  cake: "Kue",
  drink: "Minuman",
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  details?: string;       // ingredients, size, allergen note
  price: number;          // whole rupiah, e.g. 18000
  category: Category;
  image: string;
  imageAlt: string;
  featured?: boolean;
  available?: boolean;    // defaults to true when omitted
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type OrderDetails = {
  customerName?: string;
  note?: string;
};
```

Variants are out of scope for version 1. If one is needed later, add it
to the product model and the cart item together.

Format rupiah through one shared helper in `src/lib/format.ts`:

``` ts
export const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
```

### Seed catalogue (placeholder content)

  Name                         Category   Price
  ---------------------------- ---------- ----------
  Roti Tawar Susu              bread      Rp 28.000
  Roti Tawar Gandum            bread      Rp 32.000
  Roti Sobek Cokelat           bread      Rp 25.000
  Sourdough Loaf               bread      Rp 45.000
  Croissant Butter             pastry     Rp 18.000
  Pain au Chocolat             pastry     Rp 22.000
  Danish Apel Kayu Manis       pastry     Rp 24.000
  Roti Abon Pedas              pastry     Rp 15.000
  Banana Cake (potong)         cake       Rp 20.000
  Brownies Panggang            cake       Rp 22.000
  Bolu Pandan Mini             cake       Rp 12.000
  Chiffon Pandan (utuh)        cake       Rp 55.000
  Es Kopi Susu Gula Aren       drink      Rp 22.000
  Teh Melati Dingin            drink      Rp 14.000
  Cokelat Panas                drink      Rp 20.000

Mark 4--6 items as `featured` for Best Sellers, and set one item as
`available: false` to exercise the "Habis" state.

------------------------------------------------------------------------

## 9. Responsive and accessibility requirements

-   Design mobile-first.
-   Ensure navigation, filters, cart controls, and buttons work with
    touch (44px minimum targets).
-   Use semantic HTML elements (`header`, `nav`, `main`, `footer`,
    `section`, `ul` for product lists).
-   Use buttons for actions and links for navigation.
-   Provide a "Lewati ke konten utama" skip link.
-   Provide keyboard focus indicators and a logical tab order; the
    mobile menu is operable by keyboard and closes with Escape.
-   Add useful alt text to informative images.
-   Maintain readable text contrast (4.5:1 for body text, 3:1 for large
    text and UI components).
-   Do not communicate product availability or validation status through
    color alone.
-   Announce cart updates to screen readers (`aria-live="polite"`).
-   Avoid layout shifts by reserving image aspect ratios.
-   Respect `prefers-reduced-motion` by disabling non-essential
    transitions.
-   Test at narrow mobile (320px), tablet, and desktop widths.

------------------------------------------------------------------------

## 10. Scope boundaries

### In scope

-   Responsive multi-page storefront
-   Local product catalogue
-   Category filtering (URL-based)
-   Product detail pages
-   Cart interactions
-   Cart persistence in local storage
-   WhatsApp order message handoff
-   About and contact pages
-   404 and not-found states
-   Subtle interaction states

### Out of scope for this dummy project

-   User accounts and authentication
-   Admin dashboard
-   Database or CMS
-   Real order processing
-   Online payment gateway
-   Inventory synchronization
-   Delivery tracking and shipping-cost calculation
-   Product variants
-   Automated email or WhatsApp API integration
-   Complex analytics

These can be considered only if the project later becomes a real client
product with validated requirements.

------------------------------------------------------------------------

## 11. Implementation sequence

1.  Set up Vite, React, TypeScript, and Tailwind CSS v4.
2.  Define design tokens (`@theme`), fonts, and global styles.
3.  Build shared layout: header, footer, page container, skip link.
4.  Build reusable product card (standard and compact) and product grid.
5.  Add local product data and menu filtering with URL query.
6.  Build product detail route and not-found states.
7.  Implement cart context, quantity controls, and `localStorage`
    persistence with validation.
8.  Implement WhatsApp order-message generation.
9.  Build About and Contact pages.
10. Add per-page titles, meta descriptions, and Open Graph image.
11. Refine responsive behavior, accessibility, and visual polish.
12. Add `_redirects`, deploy to Netlify, and prepare portfolio
    screenshots.

Build only what is needed for the next step. Avoid speculative
abstractions.

------------------------------------------------------------------------

## 12. Definition of done

The portfolio project is ready when:

-   All primary pages are navigable, including a working 404.
-   Direct visits and refreshes on `/menu/:slug` work on Netlify.
-   The layout works at 320px, tablet, and desktop widths.
-   Product catalogue and URL-based filters work.
-   Product detail pages show the correct product, and invalid slugs show
    a clear message.
-   Add, remove, and quantity controls work.
-   Cart survives a page refresh and recovers cleanly from corrupted or
    outdated stored data.
-   WhatsApp handoff produces a clear order summary and never claims the
    order is confirmed.
-   Empty and basic error states are handled.
-   Images are optimized (WebP, fixed aspect ratios) and have
    appropriate alt text, and image credits are listed in the README.
-   Text and UI contrast meet the ratios in section 9.
-   Lighthouse scores: Accessibility, Best Practices, and SEO ≥ 90;
    Performance ≥ 90 on desktop and ≥ 80 on mobile.
-   There are no obvious console errors.
-   The footer shows the "Demo project" label and all business details
    are marked as placeholders.
-   The live demo and screenshots are ready for the ELORA portfolio.

------------------------------------------------------------------------

## Final recommendation

For this project, **React + Vite + TypeScript + Tailwind CSS** is the
practical choice. It covers the required UI and cart interactions
without introducing backend or framework complexity.

Keep the first version frontend-only. The goal is to demonstrate ELORA's
ability to create a polished, responsive, usable website for an
Indonesian UMKM---not to build a full bakery-commerce platform.
