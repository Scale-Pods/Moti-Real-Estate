"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Divider } from "@astryxdesign/core/Divider";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { PageHeader } from "@/components/page-header";
import { emails, type Email } from "@/lib/mock-data";
import { Reply, Forward, Archive, Tag, Sparkles } from "lucide-react";

const labelTone: Record<Email["label"], "info" | "success" | "neutral" | "warning"> = {
  Lead: "info",
  Client: "success",
  Vendor: "neutral",
  Transaction: "warning",
};

export default function InboxPage() {
  const [filter, setFilter] = useState<"all" | "unread" | Email["label"]>("all");
  const [activeId, setActiveId] = useState(emails[0].id);

  const list = emails.filter((e) =>
    filter === "all" ? true : filter === "unread" ? e.unread : e.label === filter
  );
  const active = emails.find((e) => e.id === activeId) ?? emails[0];

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Client care · Email management"
        title="Inbox"
        description="Client, lead, vendor and transaction mail in one place, tied to the lead it belongs to."
        actions={<Button label="Compose" variant="primary" size="sm" />}
      />

      <SegmentedControl label="Filter inbox" value={filter} onChange={(v) => setFilter(v as typeof filter)}>
        <SegmentedControlItem value="all" label="All" />
        <SegmentedControlItem value="unread" label={`Unread · ${emails.filter((e) => e.unread).length}`} />
        <SegmentedControlItem value="Lead" label="Leads" />
        <SegmentedControlItem value="Client" label="Clients" />
        <SegmentedControlItem value="Transaction" label="Transactions" />
        <SegmentedControlItem value="Vendor" label="Vendors" />
      </SegmentedControl>

      <HStack gap={4} align="start">
        <Card padding={0} elevation="none" width="38%">
          <VStack gap={0}>
            {list.map((e) => (
              <VStack key={e.id} gap={0}>
                <VStack
                  gap={2}
                  padding={4}
                  onClick={() => setActiveId(e.id)}
                  style={{ cursor: "pointer", background: e.id === active.id ? "var(--color-overlay-hover)" : undefined }}
                >
                  <HStack gap={2} align="center" justify="between">
                    <HStack gap={2} align="center">
                      {e.unread ? <span aria-label="Unread" style={{ width: 8, height: 8, borderRadius: 8, background: "var(--color-accent)" }} /> : null}
                      <Text weight={e.unread ? "semibold" : "normal"}>{e.from}</Text>
                    </HStack>
                    <Text type="supporting" color="secondary">{e.time}</Text>
                  </HStack>
                  <Text weight={e.unread ? "medium" : "normal"}>{e.subject}</Text>
                  <Text type="supporting" color="secondary" maxLines={1}>{e.preview}</Text>
                </VStack>
                <Divider variant="subtle" />
              </VStack>
            ))}
          </VStack>
        </Card>

        <Card padding={6} elevation="none" width="62%">
          <VStack gap={5}>
            <HStack gap={3} align="center" justify="between">
              <HStack gap={3} align="center">
                <Avatar name={active.from} size="md" tooltip={false} />
                <VStack gap={1}>
                  <Heading level={3}>{active.from}</Heading>
                  <Text type="supporting" color="secondary">{active.email}</Text>
                </VStack>
              </HStack>
              <Badge label={active.label} variant={labelTone[active.label]} />
            </HStack>
            <Divider variant="subtle" />
            <Text weight="medium">{active.subject}</Text>
            <Text color="secondary">{active.preview} Thanks for the quick turnaround. Let me know what time works and I will confirm with the team.</Text>

            <Card padding={4} variant="muted" elevation="none">
              <VStack gap={2}>
                <HStack gap={2} align="center">
                  <Sparkles size={16} />
                  <Text type="label" color="secondary">Suggested reply</Text>
                </HStack>
                <Text>Saturday at 10:00 works. I will send both addresses and parking details today. Would you like the Cordell Ave listing at 11:30?</Text>
              </VStack>
            </Card>

            <HStack gap={2}>
              <Button label="Reply" variant="primary" icon={<Reply size={16} />} />
              <Button label="Forward" variant="secondary" icon={<Forward size={16} />} />
              <Button label="Link to lead" variant="secondary" icon={<Tag size={16} />} />
              <Button label="Archive" variant="ghost" icon={<Archive size={16} />} />
            </HStack>
          </VStack>
        </Card>
      </HStack>
    </VStack>
  );
}
