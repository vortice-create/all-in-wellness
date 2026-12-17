import { describe, it, expect } from "vitest";
import { introOffer, packages, memberships, privates, coachingReset, christmasOffers, glofox, cancellationPolicy } from "@/lib/site";

describe("published prices", () => {
  it("intro offer is 3 classes for $99 within 2 weeks", () => {
    expect(introOffer.price).toBe("$99");
    expect(introOffer.note).toContain("3 classes");
    expect(introOffer.note).toContain("2 weeks");
    expect(introOffer.note).not.toContain("11/30");
  });
  it("class packages", () => {
    expect(packages.map((p) => p.price)).toEqual(["$45", "$430", "$790"]);
  });
  it("memberships monthly / annual", () => {
    expect(memberships.map((m) => [m.monthly, m.annual])).toEqual([["$160", "$140"], ["$300", "$270"], ["$360", "$330"]]);
  });
  it("30-Day Reset coaching is $299", () => {
    expect(coachingReset.price).toBe("$299");
    expect(coachingReset.note).toContain("1st of each month");
    expect(coachingReset.href).toContain("6800273ac38efe7c330bf920");
  });
  it("private sessions and evaluation", () => {
    expect(privates.map((p) => p.price)).toEqual(["$130", "$336", "$250"]);
  });
  it("cancellation policy: 5 hours notice, $20 fee, credit lost", () => {
    expect(cancellationPolicy).toContain("5 hours");
    expect(cancellationPolicy).toContain("$20");
    expect(cancellationPolicy).toContain("lose the credit");
  });
  it("purchases go to the studio's Glofox branch", () => {
    for (const p of [introOffer, ...packages, ...privates, ...memberships]) expect(p.href).toContain("6800273ac38efe7c330bf920");
    expect(glofox.schedule).toContain("classes-week-view");
  });
});

describe("Christmas Tree Specials", () => {
  it("offers one five-person private session for $170", () => {
    const offer = christmasOffers.find((o) => o.name === "5-Person Private Session");
    expect(offer).toMatchObject({ price: "$170", note: "1 session for 5 people" });
    expect(offer?.href).toContain("6800273ac38efe7c330bf920");
  });
  it("offers the $200 5 Class Topper only to existing members or package holders", () => {
    const offer = christmasOffers.find((o) => o.name === "5 Class “Topper”");
    expect(offer?.price).toBe("$200");
    expect(offer?.detail).toBe("Must already have a Membership or Package.");
  });
  it("offers the $99 intro package with the specified gift tote contents", () => {
    const offer = christmasOffers.find((o) => o.name === "3 Class “Intro Pkg.”");
    expect(offer?.price).toBe("$99");
    expect(offer?.detail).toBe("Includes Gift Tote Bag with Candle & Pilates Socks.");
  });
  it("offers three months of wellness coaching and app access for $299, a $450 value", () => {
    const offer = christmasOffers.find((o) => o.name === "3 Month Wellness Coaching & App");
    expect(offer?.price).toBe("$299");
    expect(offer?.note).toBe("A $450 value!");
  });
});
