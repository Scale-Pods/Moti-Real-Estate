"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Spinner } from "@astryxdesign/core/Spinner";
import { PageHeader } from "@/components/page-header";
import { HouseArt } from "@/components/house-art";
import { DetailDrawer, Facts, openable } from "@/components/detail";
import { listings } from "@/lib/mock-data";
import { Sparkles, Copy, Check } from "lucide-react";

type Format = "listing" | "reel" | "carousel" | "story";
type Output = "visuals" | "copy" | "history";

const formats: { id: Format; label: string; spec: string }[] = [
  { id: "listing", label: "Listing post", spec: "1080 × 1350 · Instagram & Facebook" },
  { id: "reel", label: "Reel", spec: "1080 × 1920 · 15 to 30 seconds" },
  { id: "carousel", label: "Carousel", spec: "5 slides · 1080 × 1350" },
  { id: "story", label: "Story", spec: "1080 × 1920 · 9:16" },
];

const history = [
  { id: "g1", title: "Open house weekend · 4418 Cordell Ave", when: "Today, 8:40 AM", status: "Published" },
  { id: "g2", title: "Market update · Bethesda Q4", when: "Yesterday", status: "Scheduled" },
  { id: "g3", title: "Buyer tip reel · Arlington", when: "Dec 26", status: "Published" },
];

export default function ContentStudioPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [format, setFormat] = useState<Format>("listing");
  const [listingId, setListingId] = useState(listings[0].id);
  const [tone, setTone] = useState("Warm and precise");
  const [offer, setOffer] = useState("Open house this Saturday, 12 to 2 PM");
  const [prompt, setPrompt] = useState(
    "Bright natural light, kitchen island in focus, a clean and calm lifestyle feel. Show the yard in golden hour."
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<Output | null>(null);
  const [copied, setCopied] = useState(false);
  const [openPost, setOpenPost] = useState<(typeof history)[number] | null>(null);

  const listing = listings.find((l) => l.id === listingId) ?? listings[0];

  const generate = () => {
    setIsGenerating(true);
    setOutput(null);
    setTimeout(() => {
      setIsGenerating(false);
      setOutput("visuals");
      setStep(3);
    }, 1400);
  };

  const headline = `${listing.address}: ${listing.beds} beds, ${listing.baths} baths, ${listing.area.split(",")[0]}`;
  const caption = `Just listed. ${listing.address} in ${listing.area} offers ${listing.sqft.toLocaleString("en-US")} square feet of room to live well. ${offer}.\n\nBook a private tour with the MRE team today.`;
  const hashtags = "#MREGroup #DCRealEstate #MarylandHomes #VirginiaHomes #JustListed";

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Marketing · AI content studio"
        title="Content studio"
        description="Turn a listing into posts, reels and ad copy in three steps. Every draft goes to review before it publishes."
      />

      <HStack gap={3} align="center">
        {[
          { n: 1, label: "Format" },
          { n: 2, label: "Listing and brief" },
          { n: 3, label: "Review and publish" },
        ].map((s) => (
          <HStack key={s.n} gap={2} align="center">
            <Badge label={`${s.n}`} variant={step >= s.n ? "info" : "neutral"} />
            <Text weight={step === s.n ? "medium" : "normal"} color={step >= s.n ? "primary" : "secondary"}>{s.label}</Text>
            {s.n < 3 ? <Divider orientation="vertical" variant="subtle" /> : null}
          </HStack>
        ))}
      </HStack>

      {step === 1 ? (
        <Card padding={6} elevation="none">
          <VStack gap={5}>
            <Heading level={3}>What are we making?</Heading>
            <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={3}>
              {formats.map((f) => (
                <Card
                  key={f.id}
                  padding={5}
                  elevation="none"
                  variant={format === f.id ? "default" : "muted"}
                >
                  <VStack gap={2}>
                    <Button label={f.label} variant={format === f.id ? "primary" : "secondary"} onClick={() => setFormat(f.id)} />
                    <Text type="supporting" color="secondary">{f.spec}</Text>
                  </VStack>
                </Card>
              ))}
            </Grid>
            <HStack gap={2} justify="end">
              <Button label="Continue to listing and brief" variant="primary" onClick={() => setStep(2)} />
            </HStack>
          </VStack>
        </Card>
      ) : null}

      {step === 2 ? (
        <Grid columns={{ minWidth: 320, repeat: "fit" }} gap={4}>
          <Card padding={6} elevation="none">
            <VStack gap={5}>
              <Heading level={3}>Listing and brief</Heading>
              <VStack gap={2}>
                <Text type="label" color="secondary">Listing</Text>
                <SegmentedControl label="Listing" value={listingId} onChange={setListingId}>
                  {listings.slice(0, 4).map((l) => (
                    <SegmentedControlItem key={l.id} value={l.id} label={l.address.split(" ").slice(0, 2).join(" ")} />
                  ))}
                </SegmentedControl>
              </VStack>
              <TextInput label="Tone" value={tone} onChange={setTone} />
              <TextInput label="Offer or event" value={offer} onChange={setOffer} />
              <TextArea label="Creative direction" value={prompt} onChange={setPrompt} rows={4} />
              <HStack gap={2} justify="between">
                <Button label="Back" variant="ghost" onClick={() => setStep(1)} />
                <Button
                  label={isGenerating ? "Generating" : "Generate creative"}
                  variant="primary"
                  icon={<Sparkles size={16} />}
                  isLoading={isGenerating}
                  onClick={generate}
                />
              </HStack>
            </VStack>
          </Card>

          <Card padding={6} elevation="none" variant="muted">
            <VStack gap={4}>
              <div className="art-frame">
                <HouseArt variant={listings.indexOf(listing)} height={200} label={`Illustration of ${listing.address}`} />
              </div>
              <Text type="label" color="secondary">Selected listing</Text>
              <Heading level={3}>{listing.address}</Heading>
              <Text color="secondary">{listing.area} · {listing.beds} beds · {listing.baths} baths · {listing.sqft.toLocaleString("en-US")} sq ft</Text>
              <Divider variant="subtle" />
              <Text type="label" color="secondary">Marketing done</Text>
              <Text>{listing.marketingDone} of 8 steps complete</Text>
            </VStack>
          </Card>
        </Grid>
      ) : null}

      {isGenerating ? (
        <Card padding={6} elevation="none">
          <HStack gap={3} align="center">
            <Spinner label="Generating creative" />
            <Text>Drafting visuals and copy for {listing.address}</Text>
          </HStack>
        </Card>
      ) : null}

      {step === 3 && output ? (
        <Card padding={6} elevation="none">
          <VStack gap={5}>
            <HStack gap={3} justify="between" align="center">
              <Heading level={3}>Review and publish</Heading>
              <SegmentedControl label="Output" value={output} onChange={(v) => setOutput(v as Output)}>
                <SegmentedControlItem value="visuals" label="Visuals" />
                <SegmentedControlItem value="copy" label="Copy deck" />
                <SegmentedControlItem value="history" label="History" />
              </SegmentedControl>
            </HStack>

            {output === "visuals" ? (
              <Grid columns={{ minWidth: 220, repeat: "fit" }} gap={4}>
                {[0, 1, 2].map((i) => (
                  <VStack key={i} gap={3}>
                    <div className="art-frame">
                      <HouseArt variant={listings.indexOf(listing)} height={format === "reel" || format === "story" ? 340 : 220} label={`Variant ${i + 1} for ${listing.address}`} />
                    </div>
                    <Text weight="medium">{["Just listed", "Open house", "Tour this week"][i]} · {listing.address}</Text>
                    <Text type="supporting" color="secondary">{prompt.slice(0, 90)}…</Text>
                    <HStack gap={2}>
                      <Button label="Use in post" variant="secondary" size="sm" />
                      <Button label="Regenerate" variant="ghost" size="sm" />
                    </HStack>
                  </VStack>
                ))}
              </Grid>
            ) : null}

            {output === "copy" ? (
              <VStack gap={4}>
                <VStack gap={1}>
                  <Text type="label" color="secondary">Headline</Text>
                  <Text weight="medium">{headline}</Text>
                </VStack>
                <VStack gap={1}>
                  <Text type="label" color="secondary">Caption</Text>
                  <Text>{caption}</Text>
                </VStack>
                <VStack gap={1}>
                  <Text type="label" color="secondary">Hashtags</Text>
                  <Text color="secondary">{hashtags}</Text>
                </VStack>
                <Button
                  label={copied ? "Copied" : "Copy full copy deck"}
                  variant="secondary"
                  icon={copied ? <Check size={16} /> : <Copy size={16} />}
                  onClick={() => {
                    navigator.clipboard.writeText(`${headline}\n\n${caption}\n\n${hashtags}`).then(() => setCopied(true));
                  }}
                />
              </VStack>
            ) : null}

            {output === "history" ? (
              <VStack gap={4}>
                {history.map((h) => (
                  <HStack key={h.id} gap={3} justify="between" align="center" padding={2} {...openable(`Open ${h.title}`, () => setOpenPost(h))}>
                    <VStack gap={1}>
                      <Text weight="medium">{h.title}</Text>
                      <Text type="supporting" color="secondary">{h.when}</Text>
                    </VStack>
                    <Badge label={h.status} variant={h.status === "Published" ? "success" : "neutral"} />
                  </HStack>
                ))}
              </VStack>
            ) : null}

            <Divider variant="subtle" />
            <HStack gap={2} justify="end">
              <Button label="Back to brief" variant="ghost" onClick={() => setStep(2)} />
              <Button label="Schedule to social" variant="primary" />
            </HStack>
          </VStack>
        </Card>
      ) : null}
      <DetailDrawer isOpen={!!openPost} onClose={() => setOpenPost(null)} title={openPost?.title ?? ""} subtitle={openPost?.when}>
        {openPost ? (
          <>
            <div className="art-frame"><HouseArt variant={history.indexOf(openPost)} height={240} label={openPost.title} /></div>
            <Facts items={openPost.status === "Published"
              ? [["Status", "Published"], ["Reach", "4,820"], ["Saves and shares", "112"], ["Leads captured", "7"]]
              : [["Status", openPost.status], ["Goes out", "Tomorrow 9:00 AM"], ["Channels", "Instagram, Facebook"], ["Approved by", "Moti Shiferaw"]]} />
          </>
        ) : null}
      </DetailDrawer>
    </VStack>
  );
}
