# End Black Friday: intro offer back to $99, remove all deal copy

## What changes for visitors
1. **Intro offer is $99** everywhere: homepage hero card, "Your first step" banner (every page), Pricing page card, FAQ answer, and page descriptions/search data. Still "3 classes · use within 2 weeks". All "Offer ends 11/30" lines are removed.
2. **Black Friday Week Specials card** on the homepage (between the hero and "Why All In") is removed entirely.
3. **Deal lines on pricing cards are removed**: "get 3 classes free" on the 10/20-class packs, "12th month free" on the memberships (Pricing page and homepage), and the "Refer a friend" link under the class packs.
4. Regular prices stay as they are: single $45, packs $430/$790, memberships, privates, PT eval, 30-Day Reset $299.

## Technical details
- `src/lib/site.ts`: introOffer price "$99", note "3 classes · use within 2 weeks"; FAQ answer to $99 without end date; delete `blackFridayPromo`.
- `src/lib/content.ts`: confirm defaults pick up the new introOffer; also check `site_content` rows for a saved `introOffer`/`faqs` override still holding $79 and, if found, update it (needs a data change).
- `src/components/site/ui.tsx`: remove `PromoBadge` and its use in `PriceCard`; BookingCTA headline "$99." and drop "Offer ends 11/30."
- `src/routes/index.tsx`: remove `blackFridaySpecials` and its section, hero card $99 without end line, drop promo badges, meta description $99.
- `src/routes/pricing.tsx`: remove promo badge, referral link, imports; meta + JSON-LD to $99 without end date.
- `src/test/pricing.test.ts`: expect $99 and no "11/30".
- Memory `brand.md`: intro $99; remove the Black Friday line. README price mentions to $99.
- Run tests, axe check, and confirm in the preview that no "$79", "11/30" or "Black Friday" text remains.
