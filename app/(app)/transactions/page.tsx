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
import { transactions, contractMilestones, money, contractedVolume2027, type Transaction } from "@/lib/mock-data";
import { Calendar, FileText } from "lucide-react";

const riskTone = { "On track": "success", Watch: "warning", "At risk": "error" } as const;

export default function TransactionsPage() {
  const [selectedId, setSelectedId] = useState(transactions[0].id);
  const [risk, setRisk] = useState<"all" | Transaction["risk"]>("all");
  const [done, setDone] = useState<Record<string, boolean>>({ "Earnest money": true, Inspection: true });

  const rows = transactions.filter((t) => risk === "all" || t.risk === risk);
  const active = transactions.find((t) => t.id === selectedId) ?? transactions[0];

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

      <Grid columns={{ minWidth: 340, repeat: "fit" }} gap={4}>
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
                <HStack gap={3} justify="between" align="start">
                  <VStack gap={1} align="start">
                    <Button label={t.property} variant="ghost" size="sm" onClick={() => setSelectedId(t.id)} />
                    <Text type="supporting" color="secondary">{t.id} · {t.client} · {t.agent}</Text>
                  </VStack>
                  <VStack gap={1} align="end">
                    <Text hasTabularNumbers>{money(t.price)}</Text>
                    <Badge label={t.risk} variant={riskTone[t.risk]} />
                  </VStack>
                </HStack>
                <ProgressBar label={`${t.property} documents`} value={t.docsDone} max={t.docsTotal} hasValueLabel formatValueLabel={(v, m) => `${v} of ${m} docs`} />
                <Text type="supporting" color="secondary">Stage: {t.stage} · Next: {t.nextDeadline}</Text>
                <Divider variant="subtle" />
              </VStack>
            ))}
          </VStack>
        </Card>

        <Card padding={6} elevation="none">
          <VStack gap={5}>
            <VStack gap={1}>
              <Text type="label" color="secondary">{active.id}</Text>
              <Heading level={3}>{active.property}</Heading>
              <Text color="secondary">{active.client} · settlement {active.settlement}</Text>
            </VStack>
            <Divider variant="subtle" />
            <VStack gap={3}>
              <Text type="label" color="secondary">Milestones</Text>
              {contractMilestones.map((m) => (
                <CheckboxInput
                  key={m}
                  label={m}
                  value={!!done[m]}
                  onChange={(checked) => setDone((d) => ({ ...d, [m]: checked }))}
                />
              ))}
            </VStack>
            <Divider variant="subtle" />
            <HStack gap={2} align="center">
              <Calendar size={16} />
              <Text>{active.nextDeadline}</Text>
            </HStack>
            <HStack gap={2} align="center">
              <FileText size={16} />
              <Text>{active.docsDone} of {active.docsTotal} documents received</Text>
            </HStack>
            <Button label="Open file" variant="secondary" />
          </VStack>
        </Card>
      </Grid>

      <Text type="supporting" color="secondary">
        2027 contracted volume across the pipeline: {money(contractedVolume2027)}. Demo data.
      </Text>
    </VStack>
  );
}
