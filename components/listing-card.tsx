import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { HouseArt } from "@/components/house-art";
import { money, type Listing } from "@/lib/mock-data";
import { openable } from "@/components/detail";

const statusTone = { Active: "success", Pending: "warning", "Coming soon": "info" } as const;

export function ListingCard({ listing, variant, onOpen }: { listing: Listing; variant: number; onOpen: () => void }) {
  return (
    <div {...openable(`Open ${listing.address}`, onOpen)} className="lift rowopen">
    <Card padding={0} elevation="none">
      <VStack gap={0}>
        <HouseArt variant={variant} height={160} label={`Illustration of ${listing.address}`} />
        <VStack gap={2} padding={4}>
          <HStack gap={2} justify="between" align="center">
            <Text type="large" weight="semibold" hasTabularNumbers>{money(listing.price)}</Text>
            <Badge label={listing.status} variant={statusTone[listing.status]} />
          </HStack>
          <Text weight="medium">{listing.address}</Text>
          <Text type="supporting" color="secondary">{listing.area}</Text>
          <Text type="supporting" color="secondary">
            {listing.beds} bd · {listing.baths} ba · {listing.sqft.toLocaleString("en-US")} sq ft
          </Text>
        </VStack>
      </VStack>
    </Card>
    </div>
  );
}
