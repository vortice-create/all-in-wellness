import { createFileRoute } from "@tanstack/react-router";
import { Gift, TreePine } from "lucide-react";
import { PageHero, PillLink, PriceCard, SectionHead } from "@/components/site/ui";
import { christmasOffers, glofox, photos, pageHead } from "@/lib/site";

export const Route = createFileRoute("/christmas-specials")({
  head: () =>
    pageHead({
      title: "Christmas Tree Specials | All In Health & Wellness Babylon",
      description: "Exclusive Christmas offers: a $170 five-person private session, $200 5 Class Topper, $99 intro package with gifts, and $299 three-month wellness coaching.",
      path: "https://allinhealth.net/christmas-specials",
    }),
  component: ChristmasSpecialsPage,
});

function ChristmasSpecialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Exclusive Offers"
        title={<>All In Christmas Tree <em className="font-normal italic">Special</em></>}
        intro="Four festive ways to move, give and feel your best. Choose your exclusive offer and purchase securely through Glofox."
        img={photos.reformer}
      >
        <PillLink href={glofox.memberships} variant="light">Shop offers in Glofox</PillLink>
      </PageHero>

      <section aria-labelledby="christmas-offers" className="section-y">
        <div className="container-site">
          <div className="flex items-start gap-4">
            <span className="hidden size-12 shrink-0 place-items-center rounded-full bg-mint text-navy sm:grid">
              <TreePine className="size-6" aria-hidden />
            </span>
            <SectionHead
              eyebrow="All In Christmas Tree Special"
              title="Choose your exclusive offer"
              intro="Every purchase is completed securely through our Glofox memberships and packages portal."
            />
          </div>
          <h2 id="christmas-offers" className="sr-only">Christmas Tree Special offers</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {christmasOffers.map((offer, index) => (
              <PriceCard key={offer.name} plan={offer} tone={index % 2 === 0 ? "bg-mint-tint" : "bg-sky-tint"} />
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start gap-4 rounded-[20px] border bg-peri-tint p-6 sm:flex-row sm:items-center">
            <Gift className="size-7 shrink-0 text-primary" aria-hidden />
            <p className="text-muted-foreground">
              The 5 Class “Topper” requires an existing Membership or Package. Need help choosing? <PillLink href="/contact" variant="outline" className="ml-1 px-3 py-1.5">Contact the studio</PillLink>
            </p>
          </div>
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="container-site">
          <div className="cta-gradient rounded-[22px] px-6 py-12 text-center text-navy-foreground md:px-16">
            <p className="eyebrow text-mint">Exclusive Offers</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl md:text-5xl">Ready to claim your Christmas special?</h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-foreground/85">Open Glofox to choose your offer and complete your purchase securely.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <PillLink href={glofox.memberships} variant="light">View offers in Glofox</PillLink>
              <PillLink href="/" variant="ghostLight">Back to homepage</PillLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
