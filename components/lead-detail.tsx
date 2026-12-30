"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { ExternalLink } from "lucide-react";
import { DetailDrawer, Facts, Section, Timeline } from "@/components/detail";
import { LeadConversation } from "@/components/conversation";
import type { Channel } from "@/lib/mock-conversations";
import { listings, money, type Lead } from "@/lib/mock-data";
import { leadProfiles } from "@/lib/mock-details";

export function LeadDetail({ lead, onClose, channel }: { lead: Lead | null; onClose: () => void; channel?: Channel }) {
  return (
    <DetailDrawer isOpen={!!lead} onClose={onClose} title={lead?.name ?? ""} subtitle={lead ? `${lead.id} · ${lead.source}` : undefined} width={560}>
      {lead ? (
        <>
          {channel ? <LeadConversation key={lead.id + channel} leadId={lead.id} name={lead.name} initial={channel} /> : null}
          <VStack gap={2}>
            <Text type="label" color="secondary">Qualification score</Text>
            <ProgressBar label="Lead score" value={lead.score} max={100} hasValueLabel />
          </VStack>
          <Facts items={[["Looking to", `${lead.intent} in ${lead.area}`], ["Budget", lead.budget], ["Timeframe", lead.timeframe], ["Routed to", lead.agent]]} />
          <HStack gap={2}>
            <Button label="Open in Follow Up Boss" variant="secondary" icon={<ExternalLink size={16} />} />
            <Button label="Book a showing" variant="primary" />
          </HStack>
          <Section title="Contact">
            <Facts items={[["Phone", leadProfiles[lead.id].phone], ["Email", leadProfiles[lead.id].email], ["Prefers", leadProfiles[lead.id].contactBy], ["Financing", leadProfiles[lead.id].financing]]} />
          </Section>
          <Section title="Looking for">
            <HStack gap={2} wrap="wrap">
              {leadProfiles[lead.id].wants.map((w) => <Badge key={w} label={w} variant="neutral" />)}
            </HStack>
            <Text color="secondary">{leadProfiles[lead.id].notes}</Text>
            <Text weight="medium">Next step: {leadProfiles[lead.id].next}</Text>
            {listings.filter((h) => leadProfiles[lead.id].matches.includes(h.id)).map((h) => (
              <Text key={h.id} type="supporting">Matching listing: {h.address}, {h.area} · {money(h.price)}</Text>
            ))}
          </Section>
          <Section title="Activity">
            <Timeline
              items={[
                { title: "Lead captured", meta: `From ${lead.source}`, done: true },
                { title: "Scored and routed", meta: `Score ${lead.score}, assigned to ${lead.agent}`, done: true },
                { title: lead.replied ? "Replied" : "Waiting for a reply", meta: lead.lastTouch, done: lead.replied },
                { title: "Appointment", meta: lead.stage === "Appointment" ? "Booked" : "Not booked yet", done: lead.stage === "Appointment" },
              ]}
            />
          </Section>
          {channel ? null : (
            <Section title="Conversation">
              <LeadConversation key={lead.id} leadId={lead.id} name={lead.name} />
            </Section>
          )}
        </>
      ) : null}
    </DetailDrawer>
  );
}
