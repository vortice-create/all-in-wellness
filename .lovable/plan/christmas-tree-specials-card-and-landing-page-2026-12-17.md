# Christmas Tree Specials card and landing page

## What visitors will see

1. Add a large, branded **All In Christmas Tree Special** card on the homepage immediately after the hero and before **Why All In**.
   - Use the existing navy, mint and periwinkle styling with rounded corners and a subtle Christmas-tree detail.
   - Label it **Exclusive Offers**, show a compact preview of the four offers, and add a **View Christmas specials** button linking to `/christmas-specials`.

2. Create a dedicated `/christmas-specials` landing page listing all four offers in a responsive two-column card grid:
   - **$170 — 1 five-person private session**
   - **$200 — 5 Class “Topper”**, with the clear condition: **Must already have a Membership or Package**
   - **$99 — 3 Class “Intro Pkg.”**, including **Gift Tote Bag with Candle & Pilates Socks**
   - **$299 — 3 Month Wellness Coaching & App**, marked **A $450 value!**
   - Each offer gets its own purchase button to the existing Glofox memberships/packages portal. No expiration date will be shown because none was supplied.
   - Include a short booking note and a final Glofox call to action; do not add the generic intro-offer banner, which could confuse the two different $99 packages.

3. Give the landing page its own search title, description, social sharing metadata and canonical link. Do not add it to the main navigation or change existing pages beyond the homepage card.

## Technical details

- Add a single `christmasOffers` data collection in `src/lib/site.ts` for the offer names, prices, conditions, included gifts and Glofox destinations; both the homepage preview and landing page will read from it.
- Update only the seasonal insertion point in `src/routes/index.tsx` and add `src/routes/christmas-specials.tsx`; reuse existing site UI primitives and design tokens.
- Add focused pricing tests for each of the four offers, including the Topper eligibility requirement, intro gift contents and coaching value statement. Existing prices remain unchanged.
- Verify desktop and mobile layouts, homepage-to-landing-page navigation, every Glofox link, metadata, the build, pricing tests and an axe accessibility scan on both affected routes.
