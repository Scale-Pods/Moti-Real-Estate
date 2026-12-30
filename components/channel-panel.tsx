"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Avatar } from "@astryxdesign/core/Avatar";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { StatCard } from "@/components/stat-card";
import { LeadDetail } from "@/components/lead-detail";
import { openable } from "@/components/detail";
import { channelStats } from "@/lib/mock-channels";
import type { Channel } from "@/lib/mock-conversations";
import { leads, type Lead } from "@/lib/mock-data";

export function ChannelPanel({ channel }: { channel: Channel }) {
  const [selected, setSelected] = useState<Lead | null>(null);
  const data = channelStats[channel];

  return (
    <VStack gap={6}>
      <Text color="secondary">{data.intro}</Text>
      <Grid columns={{ minWidth: 280, repeat: "fit" }} gap={4}>
        {data.cards.map(([label, value, change]) => <StatCard key={label} label={label} value={value} change={change} />)}
      </Grid>

      <div className="split">
        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>{data.chartTitle}</Heading>
            <div style={{ width: "100%", height: 240, color: "var(--color-text-secondary)" }}>
              <ResponsiveContainer>
                <BarChart data={data.daily} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.12} />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "currentColor" }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "currentColor" }} />
                  <Tooltip />
                  <Bar dataKey="sent" name={data.series[0]} fill="#9cc7b5" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="replied" name={data.series[1]} fill="#2f6f6a" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </VStack>
        </Card>
        <Card padding={6} elevation="none">
          <VStack gap={4}>
            <Heading level={3}>{data.breakdownTitle}</Heading>
            {data.breakdown.map(([label, value]) => (
              <ProgressBar key={label} label={label} value={value} max={100} hasValueLabel />
            ))}
          </VStack>
        </Card>
      </div>

      <Card padding={6} elevation="none">
        <VStack gap={3}>
          <HStack gap={3} justify="between" align="center">
            <Heading level={3}>Recent leads</Heading>
            <Text type="supporting" color="secondary">Select a lead to see the conversation and details</Text>
          </HStack>
          {data.leads.map(([id, status]) => {
            const l = leads.find((x) => x.id === id)!;
            return (
              <HStack key={id} gap={3} justify="between" align="center" padding={2} {...openable(`Open ${channel} details for ${l.name}`, () => setSelected(l))}>
                <HStack gap={3} align="center">
                  <Avatar name={l.name} size="sm" tooltip={false} />
                  <VStack gap={0}>
                    <Text weight="medium">{l.name}</Text>
                    <Text type="supporting" color="secondary">{l.intent} · {l.area} · {l.agent}</Text>
                  </VStack>
                </HStack>
                <HStack gap={3} align="center">
                  <Text type="supporting" color="secondary">{status}</Text>
                  <Badge label={`Score ${l.score}`} variant={l.score >= 85 ? "success" : "neutral"} />
                </HStack>
              </HStack>
            );
          })}
        </VStack>
      </Card>
      <LeadDetail lead={selected} channel={channel} onClose={() => setSelected(null)} />
    </VStack>
  );
}
