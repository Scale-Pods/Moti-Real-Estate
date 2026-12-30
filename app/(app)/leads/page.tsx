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
import { Drawer } from "@astryxdesign/core/Drawer";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { leads, pipelineByStage, type Lead, type LeadStage } from "@/lib/mock-data";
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
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<"all" | LeadStage>("all");
  const [selected, setSelected] = useState<Lead | null>(null);

  const rows = useMemo(
    () =>
      leads.filter(
        (l) =>
          (stage === "all" || l.stage === stage) &&
          (query === "" || `${l.name} ${l.area} ${l.agent}`.toLowerCase().includes(query.toLowerCase()))
      ),
    [query, stage]
  );

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Pipeline · Follow Up Boss is the system of record"
        title="Leads"
        description="Every inbound lead is scored, routed to the right agent and synced to your CRM."
        actions={<Button label="Import leads" variant="secondary" size="sm" />}
      />

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="New in the last 24 hours" value="14" change="+3 vs yesterday" changeTone="up" />
        <StatCard label="Median first response" value="7 min" change="Target under 10 min" />
        <StatCard label="Qualified this week" value="11" change="6 with a timeline under 3 months" />
        <StatCard label="Reply rate, outreach" value="38%" change="+5 pts vs last month" changeTone="up" />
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
                  </VStack>
                ),
              },
            ]}
          />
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

      <Drawer isOpen={selected !== null} onOpenChange={(open) => !open && setSelected(null)} label="Lead details" width={440}>
        {selected ? (
          <VStack gap={5} padding={6}>
            <VStack gap={1}>
              <Text type="label" color="secondary">{selected.id}</Text>
              <Heading level={2}>{selected.name}</Heading>
              <Text color="secondary">{selected.intent} · {selected.area} · {selected.source}</Text>
            </VStack>
            <VStack gap={2}>
              <Text type="label" color="secondary">Qualification score</Text>
              <ProgressBar label="Lead score" value={selected.score} max={100} hasValueLabel />
            </VStack>
            <Divider variant="subtle" />
            <Grid columns={2} gap={4}>
              <VStack gap={1}><Text type="label" color="secondary">Budget</Text><Text>{selected.budget}</Text></VStack>
              <VStack gap={1}><Text type="label" color="secondary">Timeframe</Text><Text>{selected.timeframe}</Text></VStack>
              <VStack gap={1}><Text type="label" color="secondary">Agent</Text><Text>{selected.agent}</Text></VStack>
              <VStack gap={1}><Text type="label" color="secondary">Cadence</Text><Text>Day {selected.cadenceDay}</Text></VStack>
            </Grid>
            <Divider variant="subtle" />
            <HStack gap={2}>
              <Button label="Open in Follow Up Boss" variant="secondary" icon={<ExternalLink size={16} />} />
              <Button label="Book a showing" variant="primary" />
            </HStack>
          </VStack>
        ) : null}
      </Drawer>
    </VStack>
  );
}
