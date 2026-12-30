"use client";

import { useState } from "react";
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
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { DetailDrawer, Facts, Section, Timeline, openable } from "@/components/detail";
import { transactionDetails } from "@/lib/mock-details";
import { transactions, contractMilestones, money, contractedVolume2027, type Transaction } from "@/lib/mock-data";
import { FileText } from "lucide-react";

const riskTone = { "On track": "success", Watch: "warning", "At risk": "error" } as const;

export default function TransactionsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [risk, setRisk] = useState<"all" | Transaction["risk"]>("all");
  const [done, setDone] = useState<Record<string, boolean>>({
    "T-0931:Earnest money": true, "T-0931:Inspection": true, "T-0931:Appraisal": true, "T-0931:Financing": true,
    "T-0926:Earnest money": true, "T-0926:Inspection": true, "T-0919:Earnest money": true,
  });

  const rows = transactions.filter((t) => risk === "all" || t.risk === risk);
  const active = transactions.find((t) => t.id === selectedId);
  const extra = active ? transactionDetails[active.id] : null;

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Operations · Transaction coordination"
        title="Transactions"
        description="Every contract, deadline and document in one view. Deadlines show up on the schedule and in reminders."
        actions={<Button label="New transaction" variant="primary" size="sm" />}
      />

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="Under contract" value={String(transactions.length)} change="Worth $2.79M in 2027" />
        <StatCard label="Closing in January" value="2" change="Jan 6 and Jan 14" />
        <StatCard label="Documents outstanding" value={String(transactions.reduce((s, t) => s + (t.docsTotal - t.docsDone), 0))} change="Across 4 files" />
        <StatCard label="At risk" value={String(transactions.filter((t) => t.risk === "At risk").length)} change="Inspection response overdue" changeTone="down" />
      </Grid>

        <Card padding={6} elevation="none">
          <VStack gap={5}>
            <HStack gap={3} justify="between" align="center">
              <Heading level={3}>Pipeline</Heading>
              <SegmentedControl label="Filter by risk" value={risk} onChange={(v) => setRisk(v as typeof risk)}>
                <SegmentedControlItem value="all" label="All" />
                <SegmentedControlItem value="On track" label="On track" />
                <SegmentedControlItem value="Watch" label="Watch" />
                <SegmentedControlItem value="At risk" label="At risk" />
              </SegmentedControl>
            </HStack>
            {rows.map((t) => (
              <VStack key={t.id} gap={3}>
                <VStack gap={3} padding={2} {...openable(`Open ${t.property}`, () => setSelectedId(t.id))}>
                <HStack gap={3} justify="between" align="start">
                  <VStack gap={1}>
                    <Text weight="semibold">{t.property}</Text>
                    <Text type="supporting" color="secondary">{t.id} · {t.client} · {t.agent}</Text>
                  </VStack>
                  <VStack gap={1} align="end">
                    <Text hasTabularNumbers>{money(t.price)}</Text>
                    <Badge label={t.risk} variant={riskTone[t.risk]} />
                  </VStack>
                </HStack>
                <ProgressBar label={`${t.property} documents`} value={t.docsDone} max={t.docsTotal} hasValueLabel formatValueLabel={(v, m) => `${v} of ${m} docs`} />
                <Text type="supporting" color="secondary">Stage: {t.stage} · Next: {t.nextDeadline}</Text>
                </VStack>
                <Divider variant="subtle" />
              </VStack>
            ))}
          </VStack>
        </Card>

      <DetailDrawer isOpen={!!active} onClose={() => setSelectedId(null)} title={active?.property ?? ""} subtitle={active ? `${active.id} · ${active.client}` : undefined} width={560}>
        {active && extra ? (
          <>
            <HStack gap={2} justify="between" align="center">
              <Text type="display-3" weight="medium" hasTabularNumbers>{money(active.price)}</Text>
              <Badge label={active.risk} variant={riskTone[active.risk]} />
            </HStack>
            <Text color="secondary">{extra.note}</Text>
            <Facts items={[["Stage", active.stage], ["Settlement", active.settlement], ["Agent", active.agent], ["Next deadline", active.nextDeadline]]} />
            <Section title="Parties"><Facts items={extra.parties} /></Section>
            <Section title="Money"><Facts items={extra.money} /></Section>
            <Section title="Key dates"><Timeline items={extra.activity} /></Section>
            <Section title={`Documents · ${active.docsDone} of ${active.docsTotal} received`}>
              {extra.documents.map((doc) => (
                <HStack key={doc.name} gap={2} justify="between" align="center">
                  <HStack gap={2} align="center"><FileText size={16} /><Text>{doc.name}</Text></HStack>
                  <Badge label={doc.received ? "Received" : "Outstanding"} variant={doc.received ? "success" : "warning"} />
                </HStack>
              ))}
            </Section>
            <Section title="Milestones">
              {contractMilestones.map((m) => (
                <CheckboxInput key={m} label={m} value={!!done[`${active.id}:${m}`]} onChange={(checked) => setDone((d) => ({ ...d, [`${active.id}:${m}`]: checked }))} />
              ))}
            </Section>
            <HStack gap={2}>
              <Button label="Request missing documents" variant="primary" />
              <Button label="Message client" variant="secondary" />
            </HStack>
          </>
        ) : null}
      </DetailDrawer>

      <Text type="supporting" color="secondary">
        2027 contracted volume across the pipeline: {money(contractedVolume2027)}. Demo data.
      </Text>
    </VStack>
  );
}
