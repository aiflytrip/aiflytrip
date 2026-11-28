/**
 * Affiliate offers shown at the foot of English content pages.
 *
 * Every `url` starts empty on purpose: an offer only renders once its real
 * affiliate link has been pasted in here. Fill the URLs from each provider's
 * affiliate dashboard after signup (Viator, GetYourGuide, Booking.com,
 * Airalo, SafetyWing, Travelpayouts) — never guess, shorten or construct a
 * link. Until at least one URL for a page is non-empty, that page renders
 * no affiliate module at all.
 */

export type AffiliateProvider =
  | "Viator"
  | "GetYourGuide"
  | "Booking.com"
  | "Airalo"
  | "SafetyWing"
  | "Travelpayouts";

export type AffiliateOffer = {
  provider: AffiliateProvider;
  /** Link text shown on the offer card. */
  label: string;
  /** One honest sentence about what the link leads to. No prices, no ratings. */
  blurb: string;
  /** Real affiliate URL from the provider's dashboard; empty until filled. */
  url: string;
};

export type AffiliateOffersBySlug = Readonly<
  Record<string, readonly AffiliateOffer[]>
>;

/** Shown above every rendered affiliate module, exactly as worded here. */
export const AFFILIATE_DISCLOSURE =
  "This page contains affiliate links — if you book through them, AIFlyTrip may earn a commission at no extra cost to you.";

export const AFFILIATE_OFFERS: AffiliateOffersBySlug = {
  // ---- Itineraries -------------------------------------------------------
  "paris-3-days": [
    {
      provider: "Viator",
      label: "Book Paris tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Paris, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Paris tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Paris, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Paris on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Paris, bookable through Booking.com.",
      url: "",
    },
  ],
  "rome-3-days": [
    {
      provider: "Viator",
      label: "Book Rome tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Rome, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Rome tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Rome, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Rome on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Rome, bookable through Booking.com.",
      url: "",
    },
  ],
  "lisbon-3-days": [
    {
      provider: "Viator",
      label: "Book Lisbon tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Lisbon, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Lisbon tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Lisbon, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Lisbon on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Lisbon, bookable through Booking.com.",
      url: "",
    },
  ],
  "tokyo-5-days": [
    {
      provider: "Viator",
      label: "Book Tokyo tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Tokyo, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Tokyo tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Tokyo, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Tokyo on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Tokyo, bookable through Booking.com.",
      url: "",
    },
  ],
  "spain-7-days": [
    {
      provider: "Viator",
      label: "Book Spain tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Spain, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Spain tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Spain, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Spain on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Spain, bookable through Booking.com.",
      url: "",
    },
  ],

  // ---- Destination countries ---------------------------------------------
  france: [
    {
      provider: "Viator",
      label: "Book France tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in France, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book France tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in France, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in France on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in France, bookable through Booking.com.",
      url: "",
    },
  ],
  italy: [
    {
      provider: "Viator",
      label: "Book Italy tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Italy, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Italy tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Italy, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Italy on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Italy, bookable through Booking.com.",
      url: "",
    },
  ],
  japan: [
    {
      provider: "Viator",
      label: "Book Japan tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Japan, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Japan tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Japan, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Japan on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Japan, bookable through Booking.com.",
      url: "",
    },
  ],
  portugal: [
    {
      provider: "Viator",
      label: "Book Portugal tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Portugal, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Portugal tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Portugal, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Portugal on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Portugal, bookable through Booking.com.",
      url: "",
    },
  ],
  spain: [
    {
      provider: "Viator",
      label: "Book Spain tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Spain, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Spain tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Spain, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Spain on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Spain, bookable through Booking.com.",
      url: "",
    },
  ],

  // ---- Destination cities --------------------------------------------------
  paris: [
    {
      provider: "Viator",
      label: "Book Paris tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Paris, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Paris tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Paris, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Paris on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Paris, bookable through Booking.com.",
      url: "",
    },
  ],
  rome: [
    {
      provider: "Viator",
      label: "Book Rome tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Rome, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Rome tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Rome, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Rome on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Rome, bookable through Booking.com.",
      url: "",
    },
  ],
  lisbon: [
    {
      provider: "Viator",
      label: "Book Lisbon tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Lisbon, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Lisbon tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Lisbon, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Lisbon on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Lisbon, bookable through Booking.com.",
      url: "",
    },
  ],
  tokyo: [
    {
      provider: "Viator",
      label: "Book Tokyo tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Tokyo, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Tokyo tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Tokyo, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Tokyo on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Tokyo, bookable through Booking.com.",
      url: "",
    },
  ],
  madrid: [
    {
      provider: "Viator",
      label: "Book Madrid tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Madrid, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Madrid tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Madrid, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Madrid on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Madrid, bookable through Booking.com.",
      url: "",
    },
  ],
  barcelona: [
    {
      provider: "Viator",
      label: "Book Barcelona tours on Viator",
      blurb:
        "Guided tours, day trips and attraction tickets in Barcelona, bookable through Viator.",
      url: "",
    },
    {
      provider: "GetYourGuide",
      label: "Book Barcelona tours on GetYourGuide",
      blurb:
        "Tours, experiences and attraction tickets in Barcelona, bookable through GetYourGuide.",
      url: "",
    },
    {
      provider: "Booking.com",
      label: "Find places to stay in Barcelona on Booking.com",
      blurb:
        "Hotels, apartments and guesthouses in Barcelona, bookable through Booking.com.",
      url: "",
    },
  ],

  // ---- Blog guides ---------------------------------------------------------
  "using-your-phone-abroad": [
    {
      provider: "Airalo",
      label: "Get a travel eSIM on Airalo",
      blurb:
        "Prepaid data eSIMs for the country you are visiting, available through Airalo — set one up before you fly instead of paying roaming charges.",
      url: "",
    },
  ],
  "travel-insurance-basics": [
    {
      provider: "SafetyWing",
      label: "Get travel insurance from SafetyWing",
      blurb:
        "Travel medical insurance for trips abroad, available through SafetyWing.",
      url: "",
    },
  ],
  "how-to-find-cheap-flights": [
    {
      provider: "Travelpayouts",
      label: "Search flights on Travelpayouts",
      blurb:
        "Compare flight options across airlines and booking sites through Travelpayouts.",
      url: "",
    },
  ],
  "cheap-flight-tips": [
    {
      provider: "Travelpayouts",
      label: "Search flights on Travelpayouts",
      blurb:
        "Compare flight options across airlines and booking sites through Travelpayouts.",
      url: "",
    },
  ],
  "how-airline-pricing-works": [
    {
      provider: "Travelpayouts",
      label: "Search flights on Travelpayouts",
      blurb:
        "Compare flight options across airlines and booking sites through Travelpayouts.",
      url: "",
    },
  ],
  "airport-to-city-paris-rome-tokyo-lisbon": [
    {
      provider: "Viator",
      label: "Book airport transfers and tours on Viator",
      blurb:
        "Pre-booked airport transfers, tours and attraction tickets, bookable through Viator.",
      url: "",
    },
  ],
};

/**
 * The offers for a page that are ready to show: those whose URL has been
 * filled in. Returns an empty array when the slug has no offers configured
 * or none of them have a URL yet.
 */
export function getLiveOffers(
  slug: string,
  source: AffiliateOffersBySlug = AFFILIATE_OFFERS,
): AffiliateOffer[] {
  return (source[slug] ?? []).filter((offer) => offer.url.trim().length > 0);
}
