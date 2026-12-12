# White Background — Color Change Log

Scope: switched the page background from warm cream to white, kept the
olive / terracotta / gold scheme as accents. Everything below is local and
**not committed or pushed**. Use this file to revert just these color edits.

## Edited files

1. `tailwind.config.js`
   - `colors.cream`: `#F6F1E6` -> `#FFFFFF`
   - Effect: every `bg-cream` renders white and every `text-cream` renders
     white. Reverting this single token restores the cream surfaces/text.
   - Revert to: `#F6F1E6`

2. `src/index.css`
   - `body`: `bg-cream` -> `bg-white`
   - Removed the two radial-gradient layers in `background-image` (warm
     ember/green glows) and `background-attachment: fixed`.
   - Revert: restore `bg-cream` + the `background-image` block.

3. `src/Components/Home/Home.jsx`
   - Page wrapper: `bg-cream` -> `bg-white`

4. `src/Components/Banner/Banner.jsx`
   - Macro chips: `bg-cream` -> `bg-brand-50 text-brand` (2 chips)
   - "Add to bag" resting state: `bg-cream text-ink` -> `bg-brand-50 text-brand`

5. `src/Components/Testimonials/Testimonials.jsx`
   - Rating summary box: `bg-cream` -> `bg-brand-50`
   - Quote card: `bg-cream` -> `bg-white`

6. `src/Components/Cart/CartDrawer.jsx`
   - Cart line item: `bg-cream/60` -> `bg-brand-50/60`

## Not edited (changed automatically via the `cream` token)

These still say `bg-cream/*`, `text-cream`, `border-cream` in the code but now
render white because of change #1. Reverting #1 restores them:
Navbar, Hero, HowItWorks, WhyChoose, Plans, Footer, TrustStrip, AboutUs.

## Kept intentionally

- `paper` token stays `#FDFBF5` (near-white) so cards/sections keep a subtle
  warm separation on the white canvas.
- Dark brand sections (marquee, How It Works, footer) unchanged.
- Accent scheme (olive `#3A5A40`, terracotta `#D9633B`, gold `#E9B34A`) unchanged.
