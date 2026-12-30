"use client";

import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Grid } from "@astryxdesign/core/Grid";
import { Divider } from "@astryxdesign/core/Divider";
import { Avatar } from "@astryxdesign/core/Avatar";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { cadence, leads, type Lead } from "@/lib/mock-data";
import { conversations, type Channel } from "@/lib/mock-conversations";
import { LeadConversation } from "@/components/conversation";
import { DetailDrawer, openable } from "@/components/detail";
import { useState } from "react";
import { TabList, Tab } from "@astryxdesign/core/TabList";
import { TemplateEditor } from "@/components/template-editor";
import { ChannelPanel } from "@/components/channel-panel";
import { MessageCircle, Mail, Phone } from "lucide-react";

const channelIcon = { WhatsApp: MessageCircle, Email: Mail, Voice: Phone } as const;

export default function OutreachPage() {
  const [selected, setSelected] = useState<Lead | null>(null);
  const [tab, setTab] = useState("all");
  const [editing, setEditing] = useState(false);
  const inCadence = leads.filter((l) => l.stage !== "Nurture");

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Outreach · Seven-day lead journey"
        title="Outreach"
        description="Every new lead follows the same cadence across WhatsApp, email and calls until they reply or book."
        actions={<Button label="Edit templates" variant="secondary" size="sm" onClick={() => setEditing(true)} />}
      />

      <TabList value={tab} onChange={setTab} hasDivider>
        <Tab value="all" label="All channels" />
        <Tab value="WhatsApp" label="WhatsApp" icon={<MessageCircle size={16} />} />
        <Tab value="Email" label="Email" icon={<Mail size={16} />} />
        <Tab value="Voice" label="AI calls" icon={<Phone size={16} />} />
      </TabList>

      {tab !== "all" ? (
        <ChannelPanel key={tab} channel={tab as Channel} />
      ) : (
        <VStack gap={6}>
      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="Leads in a cadence" value={String(inCadence.length)} change="Across 5 active loops" />
        <StatCard label="Replied in this cadence" value="38%" change="+5 pts vs last month" changeTone="up" />
        <StatCard label="Calls connected" value="61%" change="Best window: 5 to 7 PM" />
        <StatCard label="Unsubscribes" value="0.4%" change="Below the 1% limit" changeTone="up" />
      </Grid>

      <Card padding={6} elevation="none">
        <VStack gap={5}>
          <VStack gap={1}>
            <Heading level={3}>The seven-day journey</Heading>
            <Text type="supporting" color="secondary">The steps below run for each lead. Replies pause the journey and alert the agent.</Text>
          </VStack>
          <Grid columns={{ minWidth: 160, repeat: "fit" }} gap={3}>
            {cadence.map((step) => (
              <VStack key={step.day} gap={3} paddingBlock={4} paddingInline={4}>
                <Text type="label" color="secondary">{step.day}</Text>
                <HStack gap={2}>
                  {step.channels.map((c) => {
                    const Icon = channelIcon[c as keyof typeof channelIcon];
                    return <Badge key={c} label={c} icon={<Icon size={14} />} variant="neutral" />;
                  })}
                </HStack>
                <Text>{step.note}</Text>
              </VStack>
            ))}
          </Grid>
        </VStack>
      </Card>

      <Card padding={6} elevation="none">
        <VStack gap={4}>
          <HStack gap={3} justify="between" align="center">
            <Heading level={3}>Conversations</Heading>
            <Text type="supporting" color="secondary">Select a lead to open the chat, email or call</Text>
          </HStack>
          {[...leads]
            .sort((a, b) => Number(b.replied) - Number(a.replied) || b.score - a.score)
            .map((l) => (
              <VStack key={l.id} gap={3}>
                <HStack gap={3} align="center" justify="between" padding={2} {...openable(`Open conversation with ${l.name}`, () => setSelected(l))}>
                  <HStack gap={3} align="center">
                    <Avatar name={l.name} size="sm" tooltip={false} />
                    <VStack gap={1}>
                      <Text weight="medium">{l.name}</Text>
                      <Text type="supporting" color="secondary">{l.area} · {l.agent}</Text>
                    </VStack>
                  </HStack>
                  <HStack gap={3} align="center">
                    {conversations[l.id] ? <Badge label={conversations[l.id].primary === "Voice" ? "Voice call" : conversations[l.id].primary} variant="info" icon={(() => { const Icon = channelIcon[conversations[l.id].primary]; return <Icon size={14} />; })()} /> : null}
                    <Text type="supporting" color="secondary">Day {l.cadenceDay} of 7</Text>
                    <Badge label={l.replied ? "Replied" : "Waiting"} variant={l.replied ? "success" : "neutral"} />
                  </HStack>
                </HStack>
                <Divider variant="subtle" />
              </VStack>
            ))}
        </VStack>
      </Card>
      <DetailDrawer isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ""} subtitle={selected ? `${selected.intent} · ${selected.area} · ${selected.agent}` : undefined} width={560}>
        {selected ? <LeadConversation key={selected.id} leadId={selected.id} name={selected.name} /> : null}
      </DetailDrawer>
        </VStack>
      )}
      <TemplateEditor isOpen={editing} initial={tab === "all" ? "WhatsApp" : (tab as Channel)} onClose={() => setEditing(false)} />
    </VStack>
  );
}
