"use client";

// Demo-only, in-memory team list. A page reload restores the sample team.

import { useSyncExternalStore } from "react";
import { agents, type Agent } from "@/lib/mock-data";
import { agentDetails } from "@/lib/mock-details";

let current: Agent[] = agents;
let nextId = 100;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export type NewAgent = { name: string; role: string; market: string; email: string; volumeGoal: number };

export function addAgent({ email, ...agent }: NewAgent) {
  const id = `a${++nextId}`;
  agentDetails[id] = {
    email,
    weekly: [["Calls", 0, 80], ["Appointments set", 0, 3], ["Follow-ups sent", 0, 50]],
    pipeline: [["Active leads", "0"], ["Under contract", "0"], ["Listings", "0"], ["Referrals", "0"]],
    coaching: "New to the team. Set up the first one-on-one.",
  };
  current = [...current, { ...agent, id, volumeYTD: 0, appointments: 0, callsMade: 0, responseMinutes: 0, activityScore: 0 }];
  notify();
}

export function removeAgent(id: string) {
  current = current.filter((a) => a.id !== id);
  notify();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};

export function useAgents() {
  return useSyncExternalStore(subscribe, () => current, () => agents);
}
