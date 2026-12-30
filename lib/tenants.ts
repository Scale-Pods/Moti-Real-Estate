"use client";

// Demo-only multi-tenant sign-in. No real authentication: nothing is verified, and passwords are never stored.

import { useEffect, useState } from "react";

export type Role = "Owner" | "Agent" | "Platform admin";

export type Tenant = {
  id: string;
  name: string;
  brand: string;
  markets: string;
  plan: "Growth" | "Starter";
  seats: number;
  goal: string;
  stats: [string, string, string][];
  team: [string, string][];
  leads: { name: string; area: string; budget: string; source: string; stage: string; score: number; phone: string; note: string }[];
};

export const tenants: Tenant[] = [
  { id: "mre", name: "MRE Group", brand: "Moti Real Estate", markets: "DC · Maryland · Virginia", plan: "Growth", seats: 6, goal: "$30–35M", stats: [], team: [], leads: [] },
  {
    id: "harbor", name: "Harborline Realty", brand: "Harborline Realty", markets: "Annapolis · Baltimore", plan: "Starter", seats: 3, goal: "$12M",
    stats: [["New leads, last 24 hours", "5", "+1 vs yesterday"], ["Median first response", "12 min", "Target under 10 min"], ["Under contract", "2", "1 closing in January"], ["Closed in 2026", "$7.40M", "62% of 2027 goal"]],
    team: [["Dana Whitlock", "Owner"], ["Sam Ortiz", "Agent"], ["Lee Park", "Agent"]],
    leads: [
      { name: "Carla Jennings", area: "Eastport", budget: "$690K – $760K", source: "Website", stage: "Qualified", score: 84, phone: "(410) 555-0132", note: "Wants water access. Pre-approved." },
      { name: "Devon Mills", area: "Fells Point", budget: "$420K – $480K", source: "Zillow", stage: "Contacted", score: 71, phone: "(443) 555-0108", note: "First-time buyer, asked about closing costs." },
      { name: "Ivy Ramos", area: "Canton", budget: "$550K list", source: "Referral", stage: "Appointment", score: 89, phone: "(410) 555-0177", note: "Listing consult booked for Friday." },
    ],
  },
  {
    id: "blueridge", name: "Blue Ridge Homes", brand: "Blue Ridge Homes", markets: "Roanoke · Lynchburg", plan: "Starter", seats: 2, goal: "$8M",
    stats: [["New leads, last 24 hours", "3", "Same as yesterday"], ["Median first response", "9 min", "Target under 10 min"], ["Under contract", "1", "Closing in February"], ["Closed in 2026", "$4.10M", "51% of 2027 goal"]],
    team: [["Morgan Hale", "Owner"], ["Casey Boone", "Agent"]],
    leads: [
      { name: "Wes Carter", area: "Salem", budget: "$310K – $350K", source: "Open house", stage: "Contacted", score: 66, phone: "(540) 555-0141", note: "Looking for a yard and a garage." },
      { name: "Paula Ng", area: "Forest", budget: "$475K list", source: "Meta Ads", stage: "Qualified", score: 80, phone: "(434) 555-0119", note: "Wants to list before spring." },
    ],
  },
];

export type User = { id: string; tenantId: string | null; name: string; email: string; role: Role };

export const users: User[] = [
  { id: "moti", tenantId: "mre", name: "Moti Shiferaw", email: "moti@mre.example", role: "Owner" },
  { id: "priya", tenantId: "mre", name: "Priya Raman", email: "priya@mre.example", role: "Agent" },
  { id: "dana", tenantId: "harbor", name: "Dana Whitlock", email: "dana@harborline.example", role: "Owner" },
  { id: "morgan", tenantId: "blueridge", name: "Morgan Hale", email: "morgan@blueridge.example", role: "Owner" },
  { id: "admin", tenantId: null, name: "ScalePods Admin", email: "admin@scalepods.example", role: "Platform admin" },
];

const KEY = "demo-session-user";
const CHANGED = "demo-session-change";

export function signIn(userId: string) {
  localStorage.setItem(KEY, userId);
  window.dispatchEvent(new Event(CHANGED));
}

export function signOut() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(CHANGED));
}

export const hasSession = () => users.some((u) => u.id === localStorage.getItem(KEY));

/** undefined while loading, null when signed out. */
export function useSession() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => {
    const read = () => setUser(users.find((u) => u.id === localStorage.getItem(KEY)) ?? null);
    read();
    window.addEventListener(CHANGED, read);
    return () => window.removeEventListener(CHANGED, read);
  }, []);
  return user;
}
