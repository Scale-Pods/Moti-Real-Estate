"use client";

import { useState } from "react";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Selector } from "@astryxdesign/core/Selector";
import { addAgent, removeAgent } from "@/lib/agent-store";
import { reassignLeads, useLeads } from "@/lib/lead-store";
import type { Agent } from "@/lib/mock-data";

const empty = { name: "", email: "", role: "Agent", market: "", goal: "5" };

export function AddMemberDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [form, setForm] = useState(empty);
  const [tried, setTried] = useState(false);
  const set = (key: keyof typeof empty) => (value: string | null) => setForm((f) => ({ ...f, [key]: value ?? "" }));
  const close = () => { setForm(empty); setTried(false); onClose(); };
  const goal = Number(form.goal);
  const errors = {
    name: !form.name.trim() ? "Enter a name" : "",
    email: !/^\S+@\S+\.\S+$/.test(form.email.trim()) ? "Enter an email address" : "",
    goal: !(goal > 0) ? "Enter a goal above zero" : "",
  };
  const status = (message: string) => (tried && message ? { type: "error" as const, message } : undefined);

  const save = () => {
    setTried(true);
    if (errors.name || errors.email || errors.goal) return;
    addAgent({ name: form.name.trim(), email: form.email.trim(), role: form.role, market: form.market.trim() || "Market not set", volumeGoal: goal * 1_000_000 });
    close();
  };

  return (
    <Dialog isOpen={isOpen} onOpenChange={(open) => { if (!open) close(); }} width={520} purpose="form" padding={6}>
      <VStack gap={4}>
        <DialogHeader title="Add team member" subtitle="Demo only, no invite is sent" onOpenChange={(open) => { if (!open) close(); }} />
        <TextInput label="Full name" isRequired value={form.name} onChange={set("name")} status={status(errors.name)} />
        <TextInput label="Email" type="email" isRequired value={form.email} onChange={set("email")} status={status(errors.email)} />
        <Selector label="Role" options={["Agent", "Senior Agent", "Buyer Specialist", "Listing Specialist", "Transaction Coordinator", "Team Lead"]} value={form.role} onChange={set("role")} />
        <TextInput label="Market" placeholder="Bethesda & Chevy Chase" value={form.market} onChange={set("market")} />
        <TextInput label="2027 volume goal, $ millions" value={form.goal} onChange={set("goal")} status={status(errors.goal)} />
        <HStack gap={2} justify="end">
          <Button label="Cancel" variant="secondary" onClick={close} />
          <Button label="Add member" variant="primary" onClick={save} />
        </HStack>
      </VStack>
    </Dialog>
  );
}

export function RemoveMemberDialog({ member, team, onClose }: { member: Agent | null; team: Agent[]; onClose: () => void }) {
  const leads = useLeads();
  const [choice, setChoice] = useState("");
  const others = team.filter((a) => a.id !== member?.id);
  const target = others.find((a) => a.name === choice)?.name ?? others[0]?.name ?? "";
  const owned = leads.filter((l) => l.agent === member?.name).length;
  const close = () => { setChoice(""); onClose(); };

  const confirm = () => {
    if (!member) return;
    reassignLeads(member.name, target);
    removeAgent(member.id);
    close();
  };

  return (
    <Dialog isOpen={!!member} onOpenChange={(open) => { if (!open) close(); }} width={460} purpose="form" padding={6}>
      <VStack gap={4}>
        <DialogHeader title={`Remove ${member?.name ?? ""}?`} onOpenChange={(open) => { if (!open) close(); }} />
        <Text color="secondary">They leave the leaderboard and charts. Reload the page to restore the sample team.</Text>
        {owned > 0 ? (
          <Selector label={`Move their ${owned} lead${owned === 1 ? "" : "s"} to`} options={others.map((a) => a.name)} value={target} onChange={(v) => setChoice(v ?? "")} />
        ) : null}
        <HStack gap={2} justify="end">
          <Button label="Cancel" variant="secondary" onClick={close} />
          <Button label="Remove member" variant="destructive" onClick={confirm} />
        </HStack>
      </VStack>
    </Dialog>
  );
}
