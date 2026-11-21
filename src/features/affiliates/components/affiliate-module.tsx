import { Card } from "@/components/ui/card";
import { ContentSection } from "@/features/content/components/blocks";
import {
  AFFILIATE_DISCLOSURE,
  getLiveOffers,
  type AffiliateOffer,
} from "@/features/affiliates/offers";

/**
 * Booking links for a content page, with the affiliate disclosure.
 *
 * Renders nothing until at least one of the page's offers has a real URL
 * filled in (see offers.ts). Every link is marked sponsored, per search
 * engine and advertising rules for paid links. `offers` exists so tests
 * can exercise the rendered state without touching the live config.
 */
export function AffiliateModule({
  slug,
  offers,
}: {
  slug: string;
  offers?: readonly AffiliateOffer[];
}) {
  const live = offers
    ? offers.filter((offer) => offer.url.trim().length > 0)
    : getLiveOffers(slug);
  if (live.length === 0) return null;

  return (
    <ContentSection id="book-this-trip" title="Book this trip">
      <p className="text-sm text-muted-foreground">{AFFILIATE_DISCLOSURE}</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {live.map((offer) => (
          <li key={`${offer.provider}-${offer.label}`}>
            <Card className="flex h-full flex-col gap-2 p-4">
              <a
                href={offer.url}
                rel="sponsored nofollow noopener"
                target="_blank"
                className="font-medium text-primary hover:underline"
              >
                {offer.label}
              </a>
              <p className="text-sm leading-6 text-muted-foreground">
                {offer.blurb}
              </p>
              <p className="text-xs text-muted-foreground">
                via {offer.provider}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </ContentSection>
  );
}
