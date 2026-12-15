# BASTAN Premium Storefront

A responsive React + Vite e-commerce frontend concept for the BASTAN household care brand.

## Run locally
1. Install Node.js (18+ recommended).
2. Extract the ZIP.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`, then `npm run preview`.

## Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Lucide React

## Project structure
- `src/components`: shared layout and reusable UI
- `src/pages`: route-level pages
- `src/data`: product, category, and image data
- `src/context`: lightweight cart state
- `src/styles`: global styling

## Image note
The demo uses direct Unsplash CDN image URLs for lifestyle photography. Product pack shots are illustrative placeholders, not verified official BASTAN packaging. Replace those image entries in `src/data/images.js` / `src/data/products.js` with approved BASTAN product photography before public launch.

## Scope
Frontend-only demo. Cart, search, filters, contact and newsletter interactions use local state and do not submit to a backend.


## Updated features
- All primary navigation pages are routed, including the Quality page and category-specific product pages.
- Product catalogue includes bath soap, hand wash, dishwashing liquid/bar, laundry surf, and home-cleaning items.
- `/admin` opens the product dashboard. Add or delete products; additions are saved in browser localStorage and appear in the storefront product listings.
- Hero imagery automatically transitions with a smooth animation.

## Run locally
1. Install Node.js (LTS).
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Visit `/admin` to manage the demo catalogue.

## Important production note
This is a frontend-only demo. Admin access is not authenticated, and catalogue data is stored only in the current browser. For a real client launch, connect a secure backend/database (for example Node.js + Express + MongoDB), add admin authentication and role checks, and connect checkout, order management, payment and contact-form APIs. Product imagery, prices, ingredients and claims should be replaced with BASTAN-approved information.
