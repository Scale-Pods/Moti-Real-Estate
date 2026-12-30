"use client";

import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { Avatar } from "@astryxdesign/core/Avatar";
import { dataVars } from "@astryxdesign/core/theme/dataTokens.stylex";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { Skyline } from "@/components/house-art";
import { ListingCard } from "@/components/listing-card";
import { ListingDetail } from "@/components/listing-detail";
import { useState } from "react";
import { useAgents } from "@/lib/agent-store";
import {
  appointments, leads, listings, monthlyVolume, pipelineByStage, weekAppointments,
  transactions, brokerage, money, contractedVolume2027, teamTotals, type Listing,
} from "@/lib/mock-data";

const goalMid = (brokerage.goal2027.low + brokerage.goal2027.high) / 2;
const progress = Math.round((contractedVolume2027 / goalMid) * 100);
const stageTotal = pipelineByStage.reduce((s, p) => s + p.count, 0);

export default function OverviewPage() {
  const [openListing, setOpenListing] = useState<Listing | null>(null);
  const agents = useAgents();
  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Wednesday, December 30, 2026"
        title="Overview"
        description="Where the 2027 plan stands, what needs you today, and how the team is moving."
        actions={<Button label="Download report" variant="secondary" size="sm" />}
      />

      <section className="hero">
        <div className="hero-copy">
          <h2>$30–35 million in sales across DC, Maryland and Virginia in 2027</h2>
          <p>{money(contractedVolume2027)} is already under contract, {progress}% of the $32.5M midpoint.</p>
          <div className="hero-track" role="progressbar" aria-label="2027 plan progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="hero-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="hero-figures">
            <div><strong>{money(teamTotals.volumeYTD)}</strong><span>Closed in 2026</span></div>
            <div><strong>{stageTotal}</strong><span>Active leads</span></div>
            <div><strong>{weekAppointments}</strong><span>Appointments this week</span></div>
          </div>
        </div>
        <div className="hero-art"><Skyline /></div>
      </section>

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="New leads, last 24 hours" value="14" change="+3 vs yesterday" changeTone="up" />
        <StatCard label="Median first response" value="7 min" change="Target under 10 min" />
        <StatCard label="Under contract" value={String(transactions.length)} change="2 closing in January" />
        <StatCard label="Unread client mail" value="2" change="Oldest from 8:40 AM" />
      </Grid>

      <div className="split">
        <Card padding={6} elevation="none">
          <VStack gap={5}>
            <HStack gap={3} justify="between" align="start">
              <VStack gap={1}>
                <Heading level={3}>Volume against the 2027 plan</Heading>
                <Text type="supporting" color="secondary">Monthly closed volume in 2026 and the 2027 plan, in $ millions</Text>
              </VStack>
              <Badge label="2027 goal $30–35M" variant="neutral" />
            </HStack>
            <div style={{ width: "100%", height: 280, color: "var(--color-text-secondary)" }}>
              <ResponsiveContainer>
                <AreaChart data={monthlyVolume} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="actual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" style={{ stopColor: dataVars["--color-data-categorical-teal"] }} stopOpacity={0.22} />
                      <stop offset="100%" style={{ stopColor: dataVars["--color-data-categorical-teal"] }} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.12} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "currentColor" }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "currentColor" }} tickFormatter={(v) => `$${v}M`} />
                  <Tooltip formatter={(v) => `$${Number(v).toFixed(1)}M`} />
                  <Area type="monotone" dataKey="actual2026" name="2026 actual" stroke={dataVars["--color-data-categorical-teal"]} strokeWidth={2} fill="url(#actual)" />
                  <Line type="monotone" dataKey="plan2027" name="2027 plan" stroke={dataVars["--color-data-categorical-orange"]} strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </VStack>
        </Card>

        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>Today on the calendar</Heading>
            {appointments.slice(0, 4).map((a) => (
              <VStack key={a.id} gap={1}>
                <HStack gap={3} align="center" justify="between">
                  <Text weight="medium">{a.title}</Text>
                  <Text type="supporting" color="secondary">{a.time}</Text>
                </HStack>
                <Text type="supporting" color="secondary">{a.client} · {a.agent}</Text>
                <Divider variant="subtle" />
              </VStack>
            ))}
          </VStack>
        </Card>
      </div>

      <Grid columns={{ minWidth: 320, repeat: "fit" }} gap={4}>
        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <HStack gap={2} justify="between" align="center">
              <Heading level={3}>Open pipeline</Heading>
              <Button label="View leads" variant="ghost" size="sm" href="/leads" />
            </HStack>
            <HStack gap={2} align="end">
              <Text type="display-3" weight="medium" hasTabularNumbers>{stageTotal}</Text>
              <Text type="supporting" color="secondary">active leads</Text>
            </HStack>
            <div className="stack-bar" aria-hidden="true">
              {pipelineByStage.map((p, i) => (
                <i key={p.stage} className={`tone-${i}`} style={{ flexGrow: p.count }} />
              ))}
            </div>
            <Grid columns={2} gap={3}>
              {pipelineByStage.map((p, i) => (
                <HStack key={p.stage} gap={2} align="center">
                  <span className={`dot tone-${i}`} />
                  <Text type="supporting">{p.stage}</Text>
                  <Text type="supporting" weight="semibold" hasTabularNumbers>{p.count}</Text>
                </HStack>
              ))}
            </Grid>
          </VStack>
        </Card>

        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>Needs attention</Heading>
            {transactions.filter((t) => t.risk !== "On track").map((t) => (
              <HStack key={t.id} gap={3} align="center" justify="between">
                <VStack gap={1}>
                  <Text weight="medium">{t.property}</Text>
                  <Text type="supporting" color="secondary">{t.nextDeadline}</Text>
                </VStack>
                <Badge label={t.risk} variant={t.risk === "At risk" ? "error" : "warning"} />
              </HStack>
            ))}
            <Divider variant="subtle" />
            {leads.filter((l) => l.replied && l.stage !== "Nurture").slice(0, 3).map((l) => (
              <HStack key={l.id} gap={3} align="center">
                <Avatar name={l.name} size="sm" tooltip={false} />
                <VStack gap={1}>
                  <Text weight="medium">{l.name} replied</Text>
                  <Text type="supporting" color="secondary">{l.area} · score {l.score}</Text>
                </VStack>
              </HStack>
            ))}
          </VStack>
        </Card>

        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>Team pace</Heading>
            {agents.map((a) => (
              <VStack key={a.id} gap={2}>
                <HStack gap={2} justify="between">
                  <Text weight="medium">{a.name}</Text>
                  <Text type="supporting" color="secondary">{money(a.volumeYTD)} of {money(a.volumeGoal)}</Text>
                </HStack>
                <ProgressBar label={`${a.name} volume progress`} value={a.volumeYTD} max={a.volumeGoal} isLabelHidden />
              </VStack>
            ))}
          </VStack>
        </Card>
      </Grid>

      <VStack gap={4}>
        <HStack gap={3} justify="between" align="center">
          <Heading level={2}>Listings on the market</Heading>
          <Text type="supporting" color="secondary">{listings.length} in DC, Maryland and Virginia</Text>
        </HStack>
        <Grid columns={{ minWidth: 220, repeat: "fit" }} gap={4}>
          {listings.slice(0, 4).map((l, i) => (
            <ListingCard key={l.id} listing={l} variant={i} onOpen={() => setOpenListing(l)} />
          ))}
        </Grid>
      </VStack>
      <ListingDetail listing={openListing} onClose={() => setOpenListing(null)} />
    </VStack>
  );
}
