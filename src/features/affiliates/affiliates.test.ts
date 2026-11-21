import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AffiliateModule } from "@/features/affiliates/components/affiliate-module";
import {
  AFFILIATE_DISCLOSURE,
  AFFILIATE_OFFERS,
  getLiveOffers,
  type AffiliateOffer,
  type AffiliateOffersBySlug,
} from "@/features/affiliates/offers";

const emptyOffer: AffiliateOffer = {
  provider: "Viator",
  label: "Book Paris tours on Viator",
  blurb: "Guided tours and attraction tickets in Paris.",
  url: "",
};

const liveOffer: AffiliateOffer = {
  provider: "Viator",
  label: "Book Paris tours on Viator",
  blurb: "Guided tours and attraction tickets in Paris.",
  url: "https://example.com/viator-paris",
};

const fixture: AffiliateOffersBySlug = {
  "paris-3-days": [
    emptyOffer,
    liveOffer,
    { ...emptyOffer, provider: "Booking.com", url: "   " },
  ],
  "rome-3-days": [emptyOffer],
};

describe("getLiveOffers", () => {
  it("returns nothing when every URL is empty", () => {
    expect(getLiveOffers("rome-3-days", fixture)).toEqual([]);
  });

  it("returns nothing for a slug with no offers configured", () => {
    expect(getLiveOffers("no-such-page", fixture)).toEqual([]);
  });

  it("returns only the offers whose URL has been filled in", () => {
    expect(getLiveOffers("paris-3-days", fixture)).toEqual([liveOffer]);
  });

  it("never returns an empty-URL offer from the real config", () => {
    for (const slug of Object.keys(AFFILIATE_OFFERS)) {
      for (const offer of getLiveOffers(slug)) {
        expect(offer.url.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("configures complete offers for every slot", () => {
    for (const offers of Object.values(AFFILIATE_OFFERS)) {
      expect(offers.length).toBeGreaterThan(0);
      for (const offer of offers) {
        expect(offer.provider).not.toBe("");
        expect(offer.label).not.toBe("");
        expect(offer.blurb).not.toBe("");
        expect(typeof offer.url).toBe("string");
      }
    }
  });
});

describe("AffiliateModule", () => {
  it("renders nothing when there are no offers", () => {
    const html = renderToStaticMarkup(
      createElement(AffiliateModule, { slug: "paris-3-days", offers: [] }),
    );
    expect(html).toBe("");
  });

  it("renders nothing when every offer URL is still empty", () => {
    const html = renderToStaticMarkup(
      createElement(AffiliateModule, {
        slug: "paris-3-days",
        offers: [emptyOffer],
      }),
    );
    expect(html).toBe("");
  });

  it("renders nothing for a slug with no configured offers", () => {
    const html = renderToStaticMarkup(
      createElement(AffiliateModule, { slug: "no-such-page" }),
    );
    expect(html).toBe("");
  });

  it("renders the disclosure and a sponsored link for live offers", () => {
    const html = renderToStaticMarkup(
      createElement(AffiliateModule, {
        slug: "paris-3-days",
        offers: [emptyOffer, liveOffer],
      }),
    );
    expect(html).toContain(AFFILIATE_DISCLOSURE);
    expect(html).toContain('href="https://example.com/viator-paris"');
    expect(html).toContain('rel="sponsored nofollow noopener"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain("Book Paris tours on Viator");
    // The still-empty Booking.com slot must not render a second link.
    expect(html.match(/<a /g)).toHaveLength(1);
  });
});
