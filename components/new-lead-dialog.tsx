"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { Selector } from "@astryxdesign/core/Selector";
import { addLead } from "@/lib/lead-store";
import { useAgents } from "@/lib/agent-store";
import { type Lead, type LeadSource } from "@/lib/mock-data";

const empty = {
  name: "", phone: "", email: "", area: "", budget: "", notes: "",
  intent: "Buy", source: "Website", timeframe: "0–3 months", agent: "",
};

export function NewLeadDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const router = useRouter();
  const agents = useAgents();
  const [form, setForm] = useState(empty);
  const [tried, setTried] = useState(false);
  const set = (key: keyof typeof empty) => (value: string | null) => setForm((f) => ({ ...f, [key]: value ?? "" }));

  const close = () => { setForm(empty); setTried(false); onClose(); };
  const nameMissing = tried && !form.name.trim();
  const contactMissing = tried && !form.phone.trim() && !form.email.trim();

  const save = () => {
    setTried(true);
    if (!form.name.trim() || (!form.phone.trim() && !form.email.trim())) return;
    addLead({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
      area: form.area.trim() || "Area not set",
      budget: form.budget.trim() || "Budget not set",
      intent: form.intent as Lead["intent"],
      source: form.source as LeadSource,
      timeframe: form.timeframe,
      agent: agents.find((a) => a.name === form.agent)?.name ?? agents[0].name,
    });
    close();
    router.push("/leads");
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={(open) => { if (!open) close(); }} width={640} maxHeight="90dvh" purpose="form" padding={6}>
      <VStack gap={4}>
        <DialogHeader title="New lead" subtitle="Add the details. Demo only, nothing is sent." onOpenChange={(open) => { if (!open) close(); }} />
        <TextInput label="Full name" isRequired value={form.name} onChange={set("name")} status={nameMissing ? { type: "error", message: "Enter a name" } : undefined} />
        <Grid columns={{ minWidth: 220, repeat: "fit" }} gap={4}>
          <TextInput label="Phone" value={form.phone} onChange={set("phone")} status={contactMissing ? { type: "error", message: "Enter a phone or email" } : undefined} />
          <TextInput label="Email" value={form.email} onChange={set("email")} />
          <Selector label="Looking to" options={["Buy", "Sell", "Rent"]} value={form.intent} onChange={set("intent")} />
          <Selector label="Source" options={["Website", "Zillow", "Meta Ads", "Google Ads", "Open house", "Referral", "WhatsApp", "Voice"]} value={form.source} onChange={set("source")} />
          <TextInput label="Area" placeholder="Bethesda" value={form.area} onChange={set("area")} />
          <TextInput label="Budget" placeholder="$600K – $700K" value={form.budget} onChange={set("budget")} />
          <Selector label="Timeframe" options={["Under 1 month", "0–3 months", "3–6 months", "6+ months"]} value={form.timeframe} onChange={set("timeframe")} />
          <Selector label="Assign to" options={agents.map((a) => a.name)} value={form.agent || agents[0].name} onChange={set("agent")} />
        </Grid>
        <TextArea label="Notes" isOptional value={form.notes} onChange={set("notes")} />
        <HStack gap={2} justify="end">
          <Button label="Cancel" variant="secondary" onClick={close} />
          <Button label="Add lead" variant="primary" onClick={save} />
        </HStack>
      </VStack>
    </Dialog>
  );
}
