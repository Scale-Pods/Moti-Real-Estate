"use client";

import { useState } from "react";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import type { Channel } from "@/lib/mock-conversations";

type Template = { id: string; channel: Channel; day: string; name: string; subject?: string; body: string };

const defaults: Template[] = [
  { id: "wa-0", channel: "WhatsApp", day: "Day 0", name: "Welcome and instant value", body: "Hi {first_name}, this is {agent_name} with MRE Group. Thanks for asking about homes in {area}. Are you hoping to move soon?" },
  { id: "wa-2", channel: "WhatsApp", day: "Day 2", name: "Area market snapshot", body: "Hi {first_name}, here is what sold in {area} this month near your budget. Want me to send similar homes?" },
  { id: "em-0", channel: "Email", day: "Day 0", name: "Welcome from MRE Group", subject: "Welcome, {first_name}", body: "Hi {first_name},\n\nThanks for reaching out about {area}. I will send homes that match your budget and can set up a visit whenever suits you.\n\n{agent_name}" },
  { id: "em-5", channel: "Email", day: "Day 5", name: "Homes matched to your budget", subject: "Homes in {area} within {budget}", body: "Hi {first_name},\n\nI picked a few homes in {area} that fit {budget}. Would a tour this weekend work?\n\n{agent_name}" },
  { id: "em-7", channel: "Email", day: "Day 7", name: "Check in and offer a consult", subject: "Still looking in {area}?", body: "Hi {first_name},\n\nIs now still a good time? I can offer a 20 minute consult to plan next steps.\n\n{agent_name}" },
  { id: "vc-3", channel: "Voice", day: "Day 3", name: "Intro call, qualify timeline", body: "Hi {first_name}, this is the MRE Group assistant following up on your search in {area}. Do you have two minutes?\n\nAsk: when do you want to move, have you spoken with a lender, what price range and features matter most.\n\nOffer a showing with {agent_name}." },
  { id: "vc-4", channel: "Voice", day: "Day 4", name: "Second call, book a showing", body: "Hi {first_name}, calling back about homes in {area}. Would Thursday afternoon or Saturday morning suit you for a showing?" },
];

// Demo-only: edits live until the page is reloaded.
let saved = defaults;

export function TemplateEditor({ isOpen, initial, onClose }: { isOpen: boolean; initial: Channel; onClose: () => void }) {
  return (
    <Dialog isOpen={isOpen} onOpenChange={(open) => { if (!open) onClose(); }} width={680} maxHeight="90dvh" purpose="form" padding={6}>
      {isOpen ? <Editor initial={initial} onClose={onClose} /> : null}
    </Dialog>
  );
}

function Editor({ initial, onClose }: { initial: Channel; onClose: () => void }) {
  const [channel, setChannel] = useState<Channel>(initial);
  const [drafts, setDrafts] = useState(saved);
  const [notice, setNotice] = useState("");
  const change = (id: string, patch: Partial<Template>) => {
    setDrafts((all) => all.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    setNotice("");
  };
  const blank = drafts.some((t) => !t.body.trim() || (t.channel === "Email" && !t.subject?.trim()));

  return (
    <VStack gap={4}>
      <DialogHeader title="Outreach templates" subtitle="Words in {braces} are filled in for each lead" onOpenChange={(open) => { if (!open) onClose(); }} />
      <SegmentedControl label="Channel" value={channel} onChange={(v) => setChannel(v as Channel)}>
        <SegmentedControlItem value="WhatsApp" label="WhatsApp" />
        <SegmentedControlItem value="Email" label="Email" />
        <SegmentedControlItem value="Voice" label="AI call script" />
      </SegmentedControl>

      {drafts.filter((t) => t.channel === channel).map((t) => (
        <Card key={t.id} padding={4} elevation="none" variant="muted">
          <VStack gap={3}>
            <HStack gap={2} align="center">
              <Badge label={t.day} variant="neutral" />
              <Text weight="semibold">{t.name}</Text>
            </HStack>
            {t.channel === "Email" ? <TextInput label="Subject" value={t.subject ?? ""} onChange={(v) => change(t.id, { subject: v })} /> : null}
            <TextArea label={channel === "Voice" ? "Script" : "Message"} rows={channel === "WhatsApp" ? 3 : 6} value={t.body} onChange={(v) => change(t.id, { body: v })} />
          </VStack>
        </Card>
      ))}

      {blank ? <Text type="supporting">Fill in every subject and message before saving.</Text> : null}
      {notice ? <Text weight="medium">{notice}</Text> : null}
      <HStack gap={2} justify="end">
        <Button label="Reset to defaults" variant="ghost" onClick={() => { setDrafts(defaults); setNotice("Defaults restored. Save to keep them."); }} />
        <Button label="Close" variant="secondary" onClick={onClose} />
        <Button label="Save templates" variant="primary" isDisabled={blank} onClick={() => { saved = drafts; setNotice("Saved for this session. Demo only, nothing is sent."); }} />
      </HStack>
    </VStack>
  );
}
