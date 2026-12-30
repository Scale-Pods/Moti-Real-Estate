"use client";

import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Grid } from "@astryxdesign/core/Grid";
import { Divider } from "@astryxdesign/core/Divider";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Table } from "@astryxdesign/core/Table";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { DetailDrawer, Facts, Section, Timeline, openable } from "@/components/detail";
import { ListingCard } from "@/components/listing-card";
import { ListingDetail } from "@/components/listing-detail";
import { useState } from "react";
import { listings, marketingChecklist, referrals, money, type Listing, type Referral } from "@/lib/mock-data";

const statusTone = { Active: "success", Pending: "warning", "Coming soon": "info" } as const;

const referralTone: Record<Referral["stage"], "neutral" | "info" | "warning" | "success"> = {
  Received: "neutral",
  Contacted: "info",
  "Under contract": "warning",
  Closed: "success",
};

export default function ListingsPage() {
  const [openListing, setOpenListing] = useState<Listing | null>(null);
  const [openReferral, setOpenReferral] = useState<Referral | null>(null);
  const referredValue = referrals.reduce((s, r) => s + r.value, 0);

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Marketing · Listings and client referrals"
        title="Listings & referrals"
        description="Every listing has a marketing checklist. Every referral has an owner and a next step."
        actions={<Button label="New listing" variant="primary" size="sm" />}
      />

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="Active listings" value={String(listings.filter((l) => l.status !== "Coming soon").length)} change="3 with showings this week" />
        <StatCard label="Median days on market" value="16" change="−4 days vs Q3" changeTone="up" />
        <StatCard label="Referrals this quarter" value={String(referrals.length)} change="2 under contract or closed" />
        <StatCard label="Referral value" value={money(referredValue)} change="Commission tracked, demo" changeTone="up" />
      </Grid>

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        {listings.map((l, i) => (
          <ListingCard key={l.id} listing={l} variant={i} onOpen={() => setOpenListing(l)} />
        ))}
      </Grid>

      <Card padding={6} elevation="none">
        <VStack gap={5}>
          <Heading level={3}>Marketing progress</Heading>
          <Table
            data={listings}
            idKey="id"
            density="balanced"
            hasHover
            columns={[
              {
                key: "address",
                header: "Property",
                renderCell: (l: Listing) => (
                  <VStack gap={1} align="start">
                    <Button label={l.address} variant="ghost" size="sm" onClick={() => setOpenListing(l)} />
                    <Text type="supporting" color="secondary">{l.id} · {l.area}</Text>
                  </VStack>
                ),
              },
              {
                key: "price",
                header: "Price",
                align: "end",
                renderCell: (l: Listing) => (
                  <VStack gap={1} align="end">
                    <Text hasTabularNumbers>{money(l.price)}</Text>
                    <Text type="supporting" color="secondary">{l.beds} bd · {l.baths} ba · {l.sqft.toLocaleString("en-US")} sq ft</Text>
                  </VStack>
                ),
              },
              {
                key: "status",
                header: "Status",
                renderCell: (l: Listing) => <Badge label={l.status} variant={statusTone[l.status]} />,
              },
              {
                key: "dom",
                header: "Days on market",
                align: "end",
                renderCell: (l: Listing) => <Text hasTabularNumbers>{l.dom}</Text>,
              },
              {
                key: "views",
                header: "Portal views",
                align: "end",
                renderCell: (l: Listing) => <Text hasTabularNumbers>{l.views.toLocaleString("en-US")}</Text>,
              },
              {
                key: "marketing",
                header: "Marketing",
                renderCell: (l: Listing) => (
                  <VStack gap={1}>
                    <ProgressBar label={`${l.address} marketing`} value={l.marketingDone} max={8} isLabelHidden />
                    <Text type="supporting" color="secondary">{l.marketingDone} of 8 steps</Text>
                  </VStack>
                ),
              },
            ]}
          />
        </VStack>
      </Card>

      <Grid columns={{ minWidth: 320, repeat: "fit" }} gap={4}>
        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>Marketing checklist</Heading>
            <Text type="supporting" color="secondary">Applied to every new listing before it goes live</Text>
            <Divider variant="subtle" />
            {marketingChecklist.map((item, i) => (
              <HStack key={item} gap={3} align="center" justify="between">
                <Text>{item}</Text>
                <Badge label={i < 5 ? "Done" : "Next"} variant={i < 5 ? "success" : "neutral"} />
              </HStack>
            ))}
          </VStack>
        </Card>

        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>Client referrals</Heading>
            <Text type="supporting" color="secondary">Every referral gets a first call within 24 hours</Text>
            <Divider variant="subtle" />
            {referrals.map((r) => (
              <HStack key={r.id} gap={3} align="center" justify="between" {...openable(`Open referral ${r.referred}`, () => setOpenReferral(r))}>
                <VStack gap={1}>
                  <Text weight="medium">{r.referred}</Text>
                  <Text type="supporting" color="secondary">From {r.referrer} · {r.date}</Text>
                </VStack>
                <Badge label={r.stage} variant={referralTone[r.stage]} />
              </HStack>
            ))}
          </VStack>
        </Card>
      </Grid>
      <ListingDetail listing={openListing} onClose={() => setOpenListing(null)} />

      <DetailDrawer isOpen={!!openReferral} onClose={() => setOpenReferral(null)} title={openReferral?.referred ?? ""} subtitle={openReferral ? `Referred by ${openReferral.referrer}` : undefined}>
        {openReferral ? (
          <>
            <Facts items={[["Stage", openReferral.stage], ["Received", openReferral.date], ["Referral value", openReferral.value ? money(openReferral.value) : "Not set yet"], ["Program", "Past client referral"]]} />
            <Section title="Progress">
              <Timeline items={(["Received", "Contacted", "Under contract", "Closed"] as const).map((stage, i, all) => ({ title: stage, meta: i <= all.indexOf(openReferral.stage) ? "Completed" : "Upcoming", done: i <= all.indexOf(openReferral.stage) }))} />
            </Section>
            <Button label="Send thank-you note" variant="primary" />
          </>
        ) : null}
      </DetailDrawer>
    </VStack>
  );
}
