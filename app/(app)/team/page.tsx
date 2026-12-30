"use client";

import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Grid } from "@astryxdesign/core/Grid";
import { Avatar } from "@astryxdesign/core/Avatar";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Table } from "@astryxdesign/core/Table";
import { Divider } from "@astryxdesign/core/Divider";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { DetailDrawer, Facts, Section } from "@/components/detail";
import { agentDetails } from "@/lib/mock-details";
import { useState } from "react";
import { brokerage, money, type Agent } from "@/lib/mock-data";
import { useAgents } from "@/lib/agent-store";
import { TeamCharts } from "@/components/team-charts";
import { AddMemberDialog, RemoveMemberDialog } from "@/components/member-dialogs";
import { UserPlus } from "lucide-react";

const goalMid = (brokerage.goal2027.low + brokerage.goal2027.high) / 2;
function paceTone(a: Agent): "success" | "warning" | "error" {
  const pct = a.volumeYTD / a.volumeGoal;
  if (pct >= 0.85) return "success";
  if (pct >= 0.6) return "warning";
  return "error";
}

export default function TeamPage() {
  const [open, setOpen] = useState<Agent | null>(null);
  const agents = useAgents();
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<Agent | null>(null);
  const teamGoal = agents.reduce((s, a) => s + a.volumeGoal, 0);
  const volume = agents.reduce((s, a) => s + a.volumeYTD, 0);
  const appointments = agents.reduce((s, a) => s + a.appointments, 0);
  const calls = agents.reduce((s, a) => s + a.callsMade, 0);
  const extra = open ? agentDetails[open.id] : null;
  const ranked = [...agents].sort((a, b) => b.volumeYTD - a.volumeYTD);

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Operations · Team accountability"
        title="Team"
        description="Volume, activity and response time for every agent, against the goals that set the 2027 plan."
        actions={
          <>
            <Button label="Export team report" variant="secondary" size="sm" />
            <Button label="Add member" variant="primary" size="sm" icon={<UserPlus size={16} />} onClick={() => setAdding(true)} />
          </>
        }
      />

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="Team volume, 2026" value={money(volume)} change={`${Math.round((volume / teamGoal) * 100)}% of the team goal`} />
        <StatCard label="2027 target midpoint" value={money(goalMid)} change="Range $30M to $35M" />
        <StatCard label="Appointments, 2026" value={String(appointments)} change="+12% vs last year" changeTone="up" />
        <StatCard label="Calls logged, 2026" value={calls.toLocaleString("en-US")} change="Target 80 per agent per week" />
      </Grid>

      <TeamCharts agents={agents} />

      <Card padding={6} elevation="none">
        <VStack gap={5}>
          <HStack gap={3} justify="between" align="center">
            <VStack gap={1}>
              <Heading level={3}>Leaderboard</Heading>
              <Text type="supporting" color="secondary">Ranked by closed volume. Pace shows progress against each agent's goal.</Text>
            </VStack>
            <Badge label="Demo data" variant="neutral" />
          </HStack>
          <Table
            data={ranked}
            idKey="id"
            density="balanced"
            hasHover
            columns={[
              {
                key: "rank",
                header: "#",
                renderCell: (a: Agent) => <Text hasTabularNumbers>{ranked.indexOf(a) + 1}</Text>,
              },
              {
                key: "name",
                header: "Agent",
                renderCell: (a: Agent) => (
                  <HStack gap={3} align="center">
                    <Avatar name={a.name} size="sm" tooltip={false} />
                    <VStack gap={1} align="start">
                      <Button label={a.name} variant="ghost" size="sm" onClick={() => setOpen(a)} />
                      <Text type="supporting" color="secondary" textWrap="nowrap">{a.role}</Text>
                    </VStack>
                  </HStack>
                ),
              },
              {
                key: "volume",
                header: "Volume YTD",
                align: "end",
                renderCell: (a: Agent) => (
                  <VStack gap={1} align="end">
                    <Text hasTabularNumbers>{money(a.volumeYTD)}</Text>
                    <Text type="supporting" color="secondary">of {money(a.volumeGoal)}</Text>
                  </VStack>
                ),
              },
              {
                key: "pace",
                header: "Pace",
                renderCell: (a: Agent) => (
                  <VStack gap={1}>
                    <ProgressBar label={`${a.name} pace`} value={a.volumeYTD} max={a.volumeGoal} variant={paceTone(a) === "success" ? "success" : paceTone(a) === "warning" ? "warning" : "error"} isLabelHidden />
                    <Text type="supporting" color="secondary">{Math.round((a.volumeYTD / a.volumeGoal) * 100)}% to goal</Text>
                  </VStack>
                ),
              },
              {
                key: "appts",
                header: "Appointments",
                align: "end",
                renderCell: (a: Agent) => <Text hasTabularNumbers>{a.appointments}</Text>,
              },
              {
                key: "calls",
                header: "Calls",
                align: "end",
                renderCell: (a: Agent) => <Text hasTabularNumbers>{a.callsMade}</Text>,
              },
              {
                key: "response",
                header: "Median response",
                align: "end",
                renderCell: (a: Agent) => <Text hasTabularNumbers>{a.responseMinutes ? `${a.responseMinutes} min` : "–"}</Text>,
              },
              {
                key: "score",
                header: "Activity",
                align: "end",
                renderCell: (a: Agent) => <Badge label={String(a.activityScore)} variant={a.activityScore >= 85 ? "success" : a.activityScore >= 70 ? "warning" : "neutral"} />,
              },
              {
                key: "remove",
                header: "",
                align: "end",
                renderCell: (a: Agent) => <Button label="Remove" variant="ghost" size="sm" isDisabled={agents.length === 1} onClick={() => setRemoving(a)} />,
              },
            ]}
          />
        </VStack>
      </Card>

      <Grid columns={{ minWidth: 320, repeat: "fit" }} gap={4}>
        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>Weekly accountability</Heading>
            <Text type="supporting" color="secondary">Reviewed every Monday with each agent</Text>
            <Divider variant="subtle" />
            {[
              ["Speed to lead", "Under 10 minutes for every new lead"],
              ["Activity", "80 calls and 3 appointments set per agent"],
              ["Pipeline hygiene", "Every lead has a next step and a date"],
              ["Client follow-up", "Post-closing check-in within 7 days"],
            ].map(([rule, detail]) => (
              <VStack key={rule} gap={1}>
                <Text weight="medium">{rule}</Text>
                <Text type="supporting" color="secondary">{detail}</Text>
              </VStack>
            ))}
          </VStack>
        </Card>

        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>Business dashboard</Heading>
            <Text type="supporting" color="secondary">What the owner reviews each week</Text>
            <Divider variant="subtle" />
            <HStack gap={3} justify="between"><Text>Gross commission, YTD</Text><Text hasTabularNumbers>$1.12M</Text></HStack>
            <HStack gap={3} justify="between"><Text>Average sale price</Text><Text hasTabularNumbers>$684K</Text></HStack>
            <HStack gap={3} justify="between"><Text>Referral share of closings</Text><Text hasTabularNumbers>22%</Text></HStack>
            <HStack gap={3} justify="between"><Text>Marketing spend, per closing</Text><Text hasTabularNumbers>$1,460</Text></HStack>
          </VStack>
        </Card>
      </Grid>
      <AddMemberDialog isOpen={adding} onClose={() => setAdding(false)} />
      <RemoveMemberDialog member={removing} team={agents} onClose={() => setRemoving(null)} />
      <DetailDrawer isOpen={!!open} onClose={() => setOpen(null)} title={open?.name ?? ""} subtitle={open ? `${open.role} · ${open.market}` : undefined}>
        {open && extra ? (
          <>
            <Facts items={[["Volume YTD", money(open.volumeYTD)], ["Goal", money(open.volumeGoal)], ["Median response", `${open.responseMinutes} min`], ["Email", extra.email]]} />
            <Section title="This week">
              {extra.weekly.map(([label, value, target]) => (
                <ProgressBar key={label} label={`${label}: ${value} of ${target}`} value={value} max={target} variant={value >= target ? "success" : "warning"} />
              ))}
            </Section>
            <Section title="Pipeline"><Facts items={extra.pipeline} /></Section>
            <Section title="Coaching note"><Text>{extra.coaching}</Text></Section>
            <Button label="Schedule one-on-one" variant="primary" />
          </>
        ) : null}
      </DetailDrawer>
    </VStack>
  );
}
