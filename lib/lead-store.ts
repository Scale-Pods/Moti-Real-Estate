"use client";

// Demo-only, in-memory list of leads. A page reload restores the sample data.

import { useSyncExternalStore } from "react";
import { leads, type Lead } from "@/lib/mock-data";
import { leadProfiles } from "@/lib/mock-details";

let current: Lead[] = leads;
let nextNumber = 10500;
const listeners = new Set<() => void>();

export type NewLead = Omit<Lead, "id" | "score" | "stage" | "lastTouch" | "cadenceDay" | "replied"> & {
  phone: string;
  email: string;
  notes: string;
};

export function addLead({ phone, email, notes, ...lead }: NewLead) {
  const id = `FUB-${++nextNumber}`;
  leadProfiles[id] = {
    phone: phone || "Not provided",
    email: email || "Not provided",
    contactBy: "Not set",
    financing: "Not discussed yet",
    wants: [],
    notes: notes || "No notes yet.",
    next: "Make first contact",
    matches: [],
  };
  current = [{ ...lead, id, score: 60, stage: "New", lastTouch: "Just now", cadenceDay: 0, replied: false }, ...current];
  listeners.forEach((notify) => notify());
}

export function reassignLeads(from: string, to: string) {
  current = current.map((l) => (l.agent === from ? { ...l, agent: to } : l));
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
};

export function useLeads() {
  return useSyncExternalStore(subscribe, () => current, () => leads);
}
