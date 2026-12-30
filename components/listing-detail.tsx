"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { DetailDrawer, Facts, Section } from "@/components/detail";
import { HouseArt } from "@/components/house-art";
import { listings, marketingChecklist, money, type Listing } from "@/lib/mock-data";
import { listingDetails } from "@/lib/mock-details";

export function ListingDetail({ listing, onClose }: { listing: Listing | null; onClose: () => void }) {
  const extra = listing ? listingDetails[listing.id] : null;
  return (
    <DetailDrawer isOpen={!!listing} onClose={onClose} title={listing?.address ?? ""} subtitle={listing ? `${listing.id} · ${listing.area}` : undefined}>
      {listing && extra ? (
        <>
          <div className="art-frame">
            <HouseArt variant={listings.indexOf(listing)} height={220} label={`Illustration of ${listing.address}`} />
          </div>
          <HStack gap={2} justify="between" align="center">
            <Text type="display-3" weight="medium" hasTabularNumbers>{money(listing.price)}</Text>
            <Badge label={listing.status} variant={listing.status === "Active" ? "success" : listing.status === "Pending" ? "warning" : "info"} />
          </HStack>
          <Text color="secondary">{extra.description}</Text>
          <HStack gap={2} wrap="wrap">
            {extra.features.map((f) => <Badge key={f} label={f} variant="neutral" />)}
          </HStack>
          <Section title="Property">
            <Facts items={[["Beds and baths", `${listing.beds} bd · ${listing.baths} ba`], ["Size", `${listing.sqft.toLocaleString("en-US")} sq ft`], ["Listing agent", listing.agent], ["Next event", extra.nextEvent]]} />
          </Section>
          <Section title="Interest so far">
            <Facts items={[["Portal views", listing.views.toLocaleString("en-US")], ["Saves", String(extra.saves)], ["Showings", String(extra.showings)], ["Offers", String(extra.offers)]]} />
          </Section>
          <Section title="Marketing">
            <ProgressBar label="Marketing progress" value={listing.marketingDone} max={marketingChecklist.length} isLabelHidden />
            <VStack gap={2}>
              {marketingChecklist.map((item, i) => (
                <HStack key={item} gap={2} justify="between">
                  <Text>{item}</Text>
                  <Text type="supporting" color="secondary">{i < listing.marketingDone ? "Done" : "To do"}</Text>
                </HStack>
              ))}
            </VStack>
          </Section>
          <HStack gap={2}>
            <Button label="Create social post" variant="primary" href="/content" />
            <Button label="Schedule showing" variant="secondary" />
          </HStack>
        </>
      ) : null}
    </DetailDrawer>
  );
}
