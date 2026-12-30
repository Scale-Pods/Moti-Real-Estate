"use client";

import type { ReactNode } from "react";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { money, monthlyVolume, type Agent } from "@/lib/mock-data";

const colors = ["#2f6f6a", "#9cc7b5", "#f2c9a0", "#a9c4e4", "#c9bde8", "#e3a7a0", "#c5b48f"];
const tick = { fontSize: 12, fill: "currentColor" };
const grid = <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.12} />;

// Calls per month across the team, demo figures.
const activity = monthlyVolume.map((m, i) => ({
  month: m.month,
  calls: [118, 126, 164, 150, 158, 171, 149, 132, 152, 147, 141, 127][i],
  appointments: [9, 10, 14, 12, 13, 15, 13, 11, 13, 12, 11, 11][i],
}));

function Chart({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <Card padding={6} elevation="none">
      <VStack gap={4}>
        <VStack gap={1}>
          <Heading level={3}>{title}</Heading>
          <Text type="supporting" color="secondary">{note}</Text>
        </VStack>
        <div style={{ width: "100%", height: 260, color: "var(--color-text-secondary)" }}>
          <ResponsiveContainer>{children as React.ReactElement}</ResponsiveContainer>
        </div>
      </VStack>
    </Card>
  );
}

export function TeamCharts({ agents }: { agents: Agent[] }) {
  const data = agents.map((a) => ({
    name: a.name.split(" ")[0],
    closed: a.volumeYTD / 1_000_000,
    goal: a.volumeGoal / 1_000_000,
    calls: a.callsMade,
    appointments: a.appointments,
    response: a.responseMinutes,
  }));
  const total = agents.reduce((s, a) => s + a.volumeYTD, 0);

  return (
    <Grid columns={{ minWidth: 380, repeat: "fit" }} gap={4}>
      <Chart title="Closed volume against goal" note="By agent, in $ millions">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          {grid}
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={tick} />
          <YAxis tickLine={false} axisLine={false} tick={tick} />
          <Tooltip formatter={(v) => `$${Number(v).toFixed(2)}M`} />
          <Legend />
          <Bar dataKey="closed" name="Closed" fill="#2f6f6a" radius={[5, 5, 0, 0]} />
          <Bar dataKey="goal" name="Goal" fill="#cfe1d9" radius={[5, 5, 0, 0]} />
        </BarChart>
      </Chart>

      <Chart title="Share of team volume" note={`${money(total)} closed by the current team`}>
        <PieChart>
          <Pie data={data.filter((d) => d.closed > 0)} dataKey="closed" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={2}>
            {data.filter((d) => d.closed > 0).map((d, i) => <Cell key={d.name} fill={colors[i % colors.length]} />)}
          </Pie>
          <Tooltip formatter={(v) => `$${Number(v).toFixed(2)}M`} />
          <Legend />
        </PieChart>
      </Chart>

      <Chart title="Calls and appointments" note="By agent, 2026. Appointments use the right-hand scale.">
        <BarChart data={data} margin={{ top: 8, right: -16, left: -16, bottom: 0 }}>
          {grid}
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={tick} />
          <YAxis yAxisId="calls" tickLine={false} axisLine={false} tick={tick} />
          <YAxis yAxisId="appts" orientation="right" tickLine={false} axisLine={false} tick={tick} />
          <Tooltip />
          <Legend />
          <Bar yAxisId="calls" dataKey="calls" name="Calls" fill="#a9c4e4" radius={[5, 5, 0, 0]} />
          <Bar yAxisId="appts" dataKey="appointments" name="Appointments" fill="#f2c9a0" radius={[5, 5, 0, 0]} />
        </BarChart>
      </Chart>

      <Chart title="Median response time" note="Minutes to first reply. The dashed line is the 10 minute target.">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          {grid}
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={tick} />
          <YAxis tickLine={false} axisLine={false} tick={tick} />
          <Tooltip formatter={(v) => `${v} min`} />
          <ReferenceLine y={10} stroke="#c2703d" strokeDasharray="4 4" />
          <Bar dataKey="response" name="Response" radius={[5, 5, 0, 0]}>
            {data.map((d) => <Cell key={d.name} fill={d.response > 10 ? "#e3a7a0" : "#9cc7b5"} />)}
          </Bar>
        </BarChart>
      </Chart>

      <Chart title="Team activity by month" note="Calls logged in 2026">
        <LineChart data={activity} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          {grid}
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={tick} />
          <YAxis tickLine={false} axisLine={false} tick={tick} />
          <Tooltip />
          <Line type="monotone" dataKey="calls" name="Calls" stroke="#2f6f6a" strokeWidth={2} dot={false} />
        </LineChart>
      </Chart>

      <Chart title="Appointments by month" note="Booked across the team in 2026">
        <BarChart data={activity} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          {grid}
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={tick} />
          <YAxis tickLine={false} axisLine={false} tick={tick} />
          <Tooltip />
          <Bar dataKey="appointments" name="Appointments" fill="#c9bde8" radius={[5, 5, 0, 0]} />
        </BarChart>
      </Chart>
    </Grid>
  );
}
