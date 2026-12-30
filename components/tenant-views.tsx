"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Avatar } from "@astryxdesign/core/Avatar";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { DetailDrawer, Facts, openable } from "@/components/detail";
import { signIn, tenants, users, type Tenant } from "@/lib/tenants";

/** Home for a workspace on the Starter plan. It only ever reads that tenant's own records. */
export function TenantHome({ tenant }: { tenant: Tenant }) {
  const [open, setOpen] = useState<Tenant["leads"][number] | null>(null);
  return (
    <VStack gap={6} padding={8}>
      <PageHeader eyebrow={`${tenant.plan} plan · ${tenant.markets}`} title={tenant.name} description={`2027 sales goal: ${tenant.goal}. Only this workspace's records are shown.`} />
      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        {tenant.stats.map(([label, value, change]) => <StatCard key={label} label={label} value={value} change={change} />)}
      </Grid>
      <div className="split">
        <Card padding={6} elevation="none">
          <VStack gap={3}>
            <Heading level={3}>Leads</Heading>
            {tenant.leads.map((l) => (
              <HStack key={l.name} gap={3} justify="between" align="center" padding={2} {...openable(`View lead ${l.name}`, () => setOpen(l))}>
                <HStack gap={3} align="center">
                  <Avatar name={l.name} size="sm" tooltip={false} />
                  <VStack gap={0}>
                    <Text weight="medium">{l.name}</Text>
                    <Text type="supporting" color="secondary">{l.area} · {l.budget}</Text>
                  </VStack>
                </HStack>
                <Badge label={`${l.stage} · ${l.score}`} variant="neutral" />
              </HStack>
            ))}
          </VStack>
        </Card>
        <Card padding={6} elevation="none">
          <VStack gap={3}>
            <Heading level={3}>Team</Heading>
            {tenant.team.map(([name, role]) => (
              <HStack key={name} gap={3} justify="between">
                <Text weight="medium">{name}</Text>
                <Text type="supporting" color="secondary">{role}</Text>
              </HStack>
            ))}
          </VStack>
        </Card>
      </div>
      <DetailDrawer isOpen={!!open} onClose={() => setOpen(null)} title={open?.name ?? ""} subtitle={open ? `${open.source} · ${open.area}` : undefined}>
        {open ? (
          <>
            <Facts items={[["Stage", open.stage], ["Score", String(open.score)], ["Budget", open.budget], ["Phone", open.phone]]} />
            <Text color="secondary">{open.note}</Text>
          </>
        ) : null}
      </DetailDrawer>
    </VStack>
  );
}

/** Platform admin: every tenant at a glance. */
export function TenantDirectory() {
  return (
    <VStack gap={6} padding={8}>
      <PageHeader eyebrow="ScalePods platform" title="Workspaces" description="Each brokerage has its own users, plan and data." />
      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="Workspaces" value={String(tenants.length)} />
        <StatCard label="Seats in use" value={String(tenants.reduce((s, t) => s + t.seats, 0))} />
        <StatCard label="On Growth plan" value={String(tenants.filter((t) => t.plan === "Growth").length)} />
      </Grid>
      <Grid columns={{ minWidth: 280, repeat: "fit" }} gap={4}>
        {tenants.map((t) => (
          <Card key={t.id} padding={6} elevation="none">
            <VStack gap={3} align="start">
              <Heading level={3}>{t.name}</Heading>
              <Text type="supporting" color="secondary">{t.markets}</Text>
              <HStack gap={2}>
                <Badge label={`${t.plan} plan`} variant={t.plan === "Growth" ? "success" : "info"} />
                <Badge label={`${t.seats} seats`} variant="neutral" />
              </HStack>
              <Button label="Open workspace as owner" variant="secondary" size="sm" onClick={() => signIn(users.find((u) => u.tenantId === t.id && u.role === "Owner")!.id)} />
            </VStack>
          </Card>
        ))}
      </Grid>
    </VStack>
  );
}
