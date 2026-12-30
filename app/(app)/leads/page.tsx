"use client";

import { useMemo, useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Table } from "@astryxdesign/core/Table";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { TextInput } from "@astryxdesign/core/TextInput";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Grid } from "@astryxdesign/core/Grid";
import { Divider } from "@astryxdesign/core/Divider";
import { DetailDrawer, Facts, Section, Timeline, openable } from "@/components/detail";
import { leadFunnel, leadProfiles, leadSources } from "@/lib/mock-details";
import { LeadConversation } from "@/components/conversation";
import { ImportLeadsDialog } from "@/components/import-leads-dialog";
import { useLeads } from "@/lib/lead-store";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { listings, money, pipelineByStage, type Lead, type LeadStage } from "@/lib/mock-data";
import { ExternalLink } from "lucide-react";

const stageTone: Record<LeadStage, "neutral" | "info" | "success" | "warning"> = {
  New: "info",
  Contacted: "neutral",
  Qualified: "success",
  Appointment: "warning",
  Nurture: "neutral",
};

function scoreBand(score: number) {
  if (score >= 85) return { label: "Hot", variant: "success" as const };
  if (score >= 70) return { label: "Warm", variant: "warning" as const };
  return { label: "Cold", variant: "neutral" as const };
}

export default function LeadsPage() {
  const allLeads = useLeads();
  const [importOpen, setImportOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<"all" | LeadStage>("all");
  const [selected, setSelected] = useState<Lead | null>(null);

  const rows = useMemo(
    () =>
      allLeads.filter(
        (l) =>
          (stage === "all" || l.stage === stage) &&
          (query === "" || `${l.name} ${l.area} ${l.agent}`.toLowerCase().includes(query.toLowerCase()))
      ),
    [allLeads, query, stage]
  );

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Pipeline · Follow Up Boss is the system of record"
        title="Leads"
        description="Every inbound lead is scored, routed to the right agent and synced to your CRM."
        actions={<Button label="Import leads" variant="secondary" size="sm" onClick={() => setImportOpen(true)} />}
      />

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="New in the last 24 hours" value="14" change="+3 vs yesterday" changeTone="up" />
        <StatCard label="Median first response" value="7 min" change="Target under 10 min" />
        <StatCard label="Qualified this week" value="11" change="6 with a timeline under 3 months" />
        <StatCard label="Reply rate, outreach" value="38%" change="+5 pts vs last month" changeTone="up" />
      </Grid>

      <Grid columns={{ minWidth: 280, repeat: "fit" }} gap={4}>
        <Card padding={6} elevation="none">
          <VStack gap={3}>
            <Heading level={3}>Lead sources</Heading>
            <Text type="supporting" color="secondary">Last 30 days, 168 leads</Text>
            {leadSources.map(([source, count]) => (
              <ProgressBar key={source} label={source} value={count} max={leadSources[0][1]} hasValueLabel formatValueLabel={(value) => `${value}`} />
            ))}
          </VStack>
        </Card>
        <Card padding={6} elevation="none">
          <VStack gap={3}>
            <Heading level={3}>Conversion funnel</Heading>
            <Text type="supporting" color="secondary">From capture to booked appointment</Text>
            {leadFunnel.map(([step, count]) => (
              <ProgressBar key={step} label={step} value={count} max={leadFunnel[0][1]} hasValueLabel formatValueLabel={(value, max) => `${value} · ${Math.round((value / max) * 100)}%`} />
            ))}
          </VStack>
        </Card>
        <Card padding={6} elevation="none">
          <VStack gap={3}>
            <Heading level={3}>Act on these next</Heading>
            <Text type="supporting" color="secondary">Highest scores first</Text>
            {[...allLeads].sort((x, y) => y.score - x.score).slice(0, 4).map((l) => (
              <VStack key={l.id} gap={1} padding={2} {...openable(`View lead ${l.name}`, () => setSelected(l))}>
                <HStack gap={2} justify="between">
                  <Text weight="medium">{l.name}</Text>
                  <Badge label={`${l.score}`} variant={scoreBand(l.score).variant} />
                </HStack>
                <Text type="supporting" color="secondary">{leadProfiles[l.id].next}</Text>
              </VStack>
            ))}
          </VStack>
        </Card>
      </Grid>

      <Card padding={6} elevation="none">
        <VStack gap={5}>
          <HStack gap={4} justify="between" align="end">
            <VStack gap={1}>
              <Heading level={3}>Pipeline</Heading>
              <Text type="supporting" color="secondary">Lead score combines budget fit, timeline, source and replies</Text>
            </VStack>
            <TextInput
              label="Search leads"
              isLabelHidden
              value={query}
              onChange={setQuery}
              startIcon="search"
              width={260}
              hasClear
              placeholder="Search name, area or agent"
            />
          </HStack>

          <SegmentedControl label="Filter by stage" value={stage} onChange={(v) => setStage(v as "all" | LeadStage)}>
            <SegmentedControlItem value="all" label="All" />
            {pipelineByStage.map((p) => (
              <SegmentedControlItem key={p.stage} value={p.stage} label={`${p.stage} · ${p.count}`} />
            ))}
          </SegmentedControl>

          <div
            className="rows-open"
            onClick={(e) => {
              const row = (e.target as HTMLElement).closest<HTMLTableRowElement>("tbody tr");
              if (row && rows[row.sectionRowIndex]) setSelected(rows[row.sectionRowIndex]);
            }}
          >
          <Table
            data={rows}
            idKey="id"
            density="balanced"
            hasHover
            columns={[
              {
                key: "name",
                header: "Lead",
                renderCell: (l: Lead) => (
                  <VStack gap={1} align="start">
                    <Button label={l.name} variant="ghost" size="sm" onClick={() => setSelected(l)} />
                    <Text type="supporting" color="secondary">{l.id} · {l.source}</Text>
                  </VStack>
                ),
              },
              {
                key: "intent",
                header: "Intent",
                renderCell: (l: Lead) => (
                  <VStack gap={1}>
                    <Text>{l.intent} · {l.area}</Text>
                    <Text type="supporting" color="secondary">{l.budget}</Text>
                  </VStack>
                ),
              },
              {
                key: "score",
                header: "Score",
                renderCell: (l: Lead) => {
                  const band = scoreBand(l.score);
                  return (
                    <VStack gap={1}>
                      <Badge label={`${l.score} · ${band.label}`} variant={band.variant} />
                      <Text type="supporting" color="secondary">{l.timeframe}</Text>
                    </VStack>
                  );
                },
              },
              {
                key: "stage",
                header: "Stage",
                renderCell: (l: Lead) => <Badge label={l.stage} variant={stageTone[l.stage]} />,
              },
              { key: "agent", header: "Routed to", renderCell: (l: Lead) => <Text>{l.agent}</Text> },
              {
                key: "touch",
                header: "Last touch",
                renderCell: (l: Lead) => (
                  <VStack gap={1}>
                    <Text>{l.lastTouch}</Text>
                    <Text type="supporting" color="secondary">{l.replied ? "Replied" : "No reply yet"} · day {l.cadenceDay}</Text>
                    <Text type="supporting">Next: {leadProfiles[l.id].next}</Text>
                  </VStack>
                ),
              },
            ]}
          />
          </div>
        </VStack>
      </Card>

      <Card padding={6} elevation="none">
        <VStack gap={4}>
          <Heading level={3}>Routing rules</Heading>
          <Text type="supporting" color="secondary">How new leads reach an agent. Demo rules, shown for review.</Text>
          <Divider variant="subtle" />
          {[
            ["Buyers in DC, Maryland or Virginia", "Routed by the agent who covers the requested neighborhood, with a round robin for ties"],
            ["Sellers and listing requests", "Sent to the listing lead, with a same-day consultation slot offered"],
            ["Score 85 and above", "Texted to the agent within 2 minutes and flagged in Follow Up Boss"],
            ["Referrals from past clients", "Kept with the referring agent and tagged for the referral program"],
          ].map(([rule, detail]) => (
            <VStack key={rule} gap={1}>
              <Text weight="medium">{rule}</Text>
              <Text type="supporting" color="secondary">{detail}</Text>
            </VStack>
          ))}
        </VStack>
      </Card>

      <ImportLeadsDialog isOpen={importOpen} onClose={() => setImportOpen(false)} />

      <DetailDrawer isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ""} subtitle={selected ? `${selected.id} · ${selected.source}` : undefined} width={560}>
        {selected ? (
          <>
            <VStack gap={2}>
              <Text type="label" color="secondary">Qualification score</Text>
              <ProgressBar label="Lead score" value={selected.score} max={100} hasValueLabel />
            </VStack>
            <Facts items={[["Looking to", `${selected.intent} in ${selected.area}`], ["Budget", selected.budget], ["Timeframe", selected.timeframe], ["Routed to", selected.agent]]} />
            <HStack gap={2}>
              <Button label="Open in Follow Up Boss" variant="secondary" icon={<ExternalLink size={16} />} />
              <Button label="Book a showing" variant="primary" />
            </HStack>
            <Section title="Contact">
              <Facts items={[["Phone", leadProfiles[selected.id].phone], ["Email", leadProfiles[selected.id].email], ["Prefers", leadProfiles[selected.id].contactBy], ["Financing", leadProfiles[selected.id].financing]]} />
            </Section>
            <Section title="Looking for">
              <HStack gap={2} wrap="wrap">
                {leadProfiles[selected.id].wants.map((w) => <Badge key={w} label={w} variant="neutral" />)}
              </HStack>
              <Text color="secondary">{leadProfiles[selected.id].notes}</Text>
              <Text weight="medium">Next step: {leadProfiles[selected.id].next}</Text>
              {listings.filter((h) => leadProfiles[selected.id].matches.includes(h.id)).map((h) => (
                <Text key={h.id} type="supporting">Matching listing: {h.address}, {h.area} · {money(h.price)}</Text>
              ))}
            </Section>
            <Section title="Activity">
              <Timeline
                items={[
                  { title: "Lead captured", meta: `From ${selected.source}`, done: true },
                  { title: "Scored and routed", meta: `Score ${selected.score}, assigned to ${selected.agent}`, done: true },
                  { title: selected.replied ? "Replied" : "Waiting for a reply", meta: selected.lastTouch, done: selected.replied },
                  { title: "Appointment", meta: selected.stage === "Appointment" ? "Booked" : "Not booked yet", done: selected.stage === "Appointment" },
                ]}
              />
            </Section>
            <Section title="Conversation">
              <LeadConversation key={selected.id} leadId={selected.id} name={selected.name} />
            </Section>
          </>
        ) : null}
      </DetailDrawer>
    </VStack>
  );
}
