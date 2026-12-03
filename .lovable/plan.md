# Homepage "Ways to join": intro offer + memberships only

## What changes for visitors
1. In the homepage "Ways to join" area, the **Class packages** and **Private & evaluation** cards are removed.
2. The area becomes two larger side-by-side panels (stacked on phones):
   - **Intro offer**: "New client intro offer", $99, "3 classes · use within 2 weeks", a short line about trying Total Body Reformer and Interval Training, and a "Claim intro offer" button to Glofox.
   - **Memberships**: each membership (Wellness Starter, Signature, Elite) with how often per month, monthly price and the lower annual price, the "Most popular" tag on the featured one, and a "View memberships" button to the Pricing page.
3. The intro line under the heading stays "Start with the intro offer, then choose what fits your week."
4. The Pricing page is unchanged and still lists packages and private sessions. No prices change.

## Technical details
- Only `src/routes/index.tsx` pricing section changes: grid becomes `lg:grid-cols-2`; intro panel reuses `PriceCard` (or a larger mint-tint card) fed by `introOffer` from `useContent()`; memberships panel maps `memberships` (name, freq, monthly, annual, featured).
- Remove now-unused `packages`, `privates` from the `useContent()` destructure.
- Prices keep coming from content data, so admin edits still apply.
- Check: build log, axe on `/`, screenshot at desktop and mobile.
