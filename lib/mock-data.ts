// Demo data for MRE Group (Moti Real Estate). No endpoints: every page reads from here.

export const brokerage = {
  name: "MRE Group",
  brand: "Moti Real Estate",
  owner: "Moti Shiferaw",
  markets: ["Washington DC", "Maryland", "Virginia"],
  goal2027: { low: 30_000_000, high: 35_000_000 },
};

export type Agent = {
  id: string;
  name: string;
  role: string;
  market: string;
  volumeYTD: number;
  volumeGoal: number;
  appointments: number;
  callsMade: number;
  responseMinutes: number;
  activityScore: number;
};

export const agents: Agent[] = [
  { id: "a1", name: "Danielle Brooks", role: "Senior Agent", market: "Bethesda & Chevy Chase", volumeYTD: 7_840_000, volumeGoal: 9_000_000, appointments: 34, callsMade: 412, responseMinutes: 6, activityScore: 92 },
  { id: "a2", name: "Marcus Ellery", role: "Team Lead", market: "Capitol Hill & Navy Yard", volumeYTD: 6_910_000, volumeGoal: 8_000_000, appointments: 29, callsMade: 388, responseMinutes: 9, activityScore: 88 },
  { id: "a3", name: "Priya Raman", role: "Buyer Specialist", market: "Arlington & Alexandria", volumeYTD: 5_120_000, volumeGoal: 7_000_000, appointments: 41, callsMade: 366, responseMinutes: 4, activityScore: 95 },
  { id: "a4", name: "Jordan Okafor", role: "Agent", market: "Silver Spring & Rockville", volumeYTD: 2_460_000, volumeGoal: 5_000_000, appointments: 18, callsMade: 271, responseMinutes: 14, activityScore: 71 },
  { id: "a5", name: "Hannah Lind", role: "Agent", market: "Reston & Falls Church", volumeYTD: 3_180_000, volumeGoal: 5_000_000, appointments: 22, callsMade: 298, responseMinutes: 11, activityScore: 79 },
];

export const monthlyVolume = [
  { month: "Jan", actual2026: 1.3, plan2027: 2.5 },
  { month: "Feb", actual2026: 1.6, plan2027: 2.5 },
  { month: "Mar", actual2026: 2.5, plan2027: 2.6 },
  { month: "Apr", actual2026: 2.2, plan2027: 2.6 },
  { month: "May", actual2026: 2.5, plan2027: 2.7 },
  { month: "Jun", actual2026: 2.7, plan2027: 2.7 },
  { month: "Jul", actual2026: 2.5, plan2027: 2.8 },
  { month: "Aug", actual2026: 2.0, plan2027: 2.8 },
  { month: "Sep", actual2026: 2.4, plan2027: 2.8 },
  { month: "Oct", actual2026: 2.3, plan2027: 2.9 },
  { month: "Nov", actual2026: 1.9, plan2027: 2.9 },
  { month: "Dec", actual2026: 1.6, plan2027: 2.9 },
];

export type LeadStage = "New" | "Contacted" | "Qualified" | "Appointment" | "Nurture";
export type LeadSource = "Website" | "Zillow" | "Meta Ads" | "Google Ads" | "Open house" | "Referral" | "WhatsApp" | "Voice";

export type Lead = {
  id: string;
  name: string;
  source: LeadSource;
  score: number;
  intent: "Buy" | "Sell" | "Rent";
  budget: string;
  timeframe: string;
  area: string;
  stage: LeadStage;
  agent: string;
  lastTouch: string;
  cadenceDay: number;
  replied: boolean;
};

export const leads: Lead[] = [
  { id: "FUB-10482", name: "Aisha Rahman", source: "Meta Ads", score: 92, intent: "Buy", budget: "$950K – $1.1M", timeframe: "0–3 months", area: "Bethesda", stage: "Appointment", agent: "Danielle Brooks", lastTouch: "12 min ago", cadenceDay: 3, replied: true },
  { id: "FUB-10477", name: "Tom Halvorsen", source: "Zillow", score: 86, intent: "Sell", budget: "$1.4M list", timeframe: "3–6 months", area: "Arlington", stage: "Qualified", agent: "Priya Raman", lastTouch: "42 min ago", cadenceDay: 5, replied: true },
  { id: "FUB-10469", name: "Grace Kim", source: "Open house", score: 78, intent: "Buy", budget: "$620K – $700K", timeframe: "3–6 months", area: "Silver Spring", stage: "Contacted", agent: "Jordan Okafor", lastTouch: "2 h ago", cadenceDay: 2, replied: false },
  { id: "FUB-10455", name: "Luis Ortega", source: "Google Ads", score: 74, intent: "Buy", budget: "$480K – $540K", timeframe: "Under 1 month", area: "Alexandria", stage: "Qualified", agent: "Priya Raman", lastTouch: "3 h ago", cadenceDay: 4, replied: true },
  { id: "FUB-10441", name: "Nadia Solis", source: "Website", score: 61, intent: "Rent", budget: "$3,200 / mo", timeframe: "1–2 months", area: "Capitol Hill", stage: "New", agent: "Marcus Ellery", lastTouch: "Just now", cadenceDay: 0, replied: false },
  { id: "FUB-10432", name: "Ben Whitfield", source: "Referral", score: 88, intent: "Sell", budget: "$2.1M list", timeframe: "Next spring", area: "McLean", stage: "Nurture", agent: "Hannah Lind", lastTouch: "Yesterday", cadenceDay: 7, replied: true },
  { id: "FUB-10419", name: "Sofia Marin", source: "WhatsApp", score: 69, intent: "Buy", budget: "$780K – $850K", timeframe: "3–6 months", area: "Rockville", stage: "Contacted", agent: "Jordan Okafor", lastTouch: "5 h ago", cadenceDay: 3, replied: false },
  { id: "FUB-10406", name: "Eric Dahl", source: "Voice", score: 54, intent: "Buy", budget: "$400K – $450K", timeframe: "6+ months", area: "Falls Church", stage: "Nurture", agent: "Hannah Lind", lastTouch: "2 days ago", cadenceDay: 7, replied: false },
];

export const cadence = [
  { day: "Day 0", channels: ["WhatsApp", "Email"], note: "Welcome and instant value" },
  { day: "Day 2", channels: ["WhatsApp"], note: "Area market snapshot" },
  { day: "Day 3", channels: ["Voice"], note: "Intro call, qualify timeline" },
  { day: "Day 4", channels: ["Voice"], note: "Second call, book a showing" },
  { day: "Day 5", channels: ["Email"], note: "Listings matched to budget" },
  { day: "Day 7", channels: ["Email"], note: "Check in and offer a consult" },
];

export const pipelineByStage: { stage: LeadStage; count: number; value: number }[] = [
  { stage: "New", count: 46, value: 0 },
  { stage: "Contacted", count: 31, value: 0 },
  { stage: "Qualified", count: 18, value: 9_400_000 },
  { stage: "Appointment", count: 9, value: 5_100_000 },
  { stage: "Nurture", count: 64, value: 0 },
];

export type Email = {
  id: string;
  from: string;
  email: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  lead?: string;
  label: "Lead" | "Client" | "Vendor" | "Transaction";
};

export const emails: Email[] = [
  { id: "e1", from: "Aisha Rahman", email: "aisha.r@example.com", subject: "Re: Bethesda 3-bed tours", preview: "Saturday works. Can we also see the Cordell Ave listing?", time: "9:12 AM", unread: true, lead: "FUB-10482", label: "Lead" },
  { id: "e2", from: "Tom Halvorsen", email: "tom.h@example.com", subject: "Pricing question for Ballston condo", preview: "What did the comps from last month close at?", time: "8:40 AM", unread: true, lead: "FUB-10477", label: "Lead" },
  { id: "e3", from: "Title Co. – Eastgate", email: "settlements@eastgate.example", subject: "Clear-to-close checklist: 1420 Oak Ridge Dr", preview: "Please upload the signed addendum before Thursday.", time: "Yesterday", unread: false, label: "Transaction" },
  { id: "e4", from: "Grace Kim", email: "grace.kim@example.com", subject: "Open house follow-up", preview: "Thanks for the walkthrough. We are leaning toward the townhome.", time: "Yesterday", unread: false, lead: "FUB-10469", label: "Lead" },
  { id: "e5", from: "Coastline Photo", email: "bookings@coastline.example", subject: "Photo session confirmed for Monday", preview: "Photographer arrives 10:00. Twilight shoot booked for 5:30.", time: "Mon", unread: false, label: "Vendor" },
  { id: "e6", from: "Ben Whitfield", email: "ben.w@example.com", subject: "Spring listing timeline", preview: "Let's set a time to talk about pricing before March.", time: "Mon", unread: false, lead: "FUB-10432", label: "Client" },
];

export type Appointment = {
  id: string;
  time: string;
  day: string;
  title: string;
  client: string;
  agent: string;
  location: string;
  kind: "Showing" | "Consult" | "Closing" | "Call" | "Inspection";
  reminders: ("24h" | "1h" | "SMS")[];
  confirmed: boolean;
};

export const appointments: Appointment[] = [
  { id: "ap1", time: "10:00 AM", day: "Today", title: "Showing: 4 bed colonial", client: "Aisha Rahman", agent: "Danielle Brooks", location: "Bethesda, MD", kind: "Showing", reminders: ["24h", "1h", "SMS"], confirmed: true },
  { id: "ap2", time: "1:30 PM", day: "Today", title: "Buyer consult", client: "Grace Kim", agent: "Jordan Okafor", location: "Office, Silver Spring", kind: "Consult", reminders: ["1h"], confirmed: true },
  { id: "ap3", time: "4:00 PM", day: "Today", title: "Home inspection", client: "Eastgate Buyers", agent: "Marcus Ellery", location: "Capitol Hill, DC", kind: "Inspection", reminders: ["24h", "1h"], confirmed: false },
  { id: "ap4", time: "9:00 AM", day: "Tomorrow", title: "Closing: 1420 Oak Ridge Dr", client: "Lindqvist family", agent: "Priya Raman", location: "Title office, Arlington", kind: "Closing", reminders: ["24h", "1h", "SMS"], confirmed: true },
  { id: "ap5", time: "11:15 AM", day: "Thu", title: "Seller listing presentation", client: "Ben Whitfield", agent: "Hannah Lind", location: "McLean, VA", kind: "Consult", reminders: ["24h"], confirmed: false },
];

export type ListingStatus = "Active" | "Pending" | "Coming soon";

export type Listing = {
  id: string;
  address: string;
  area: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  status: ListingStatus;
  dom: number;
  views: number;
  marketingDone: number;
  agent: string;
};

export const listings: Listing[] = [
  { id: "MRE-2741", address: "4418 Cordell Ave", area: "Bethesda, MD", price: 1_095_000, beds: 4, baths: 3, sqft: 2_680, status: "Active", dom: 9, views: 1_842, marketingDone: 5, agent: "Danielle Brooks" },
  { id: "MRE-2736", address: "1420 Oak Ridge Dr", area: "Arlington, VA", price: 749_000, beds: 3, baths: 2, sqft: 1_930, status: "Pending", dom: 22, views: 1_205, marketingDone: 6, agent: "Priya Raman" },
  { id: "MRE-2750", address: "218 Maple St NE", area: "Capitol Hill, DC", price: 1_320_000, beds: 3, baths: 3, sqft: 2_150, status: "Coming soon", dom: 0, views: 0, marketingDone: 2, agent: "Marcus Ellery" },
  { id: "MRE-2729", address: "903 Fairview Rd", area: "Silver Spring, MD", price: 618_000, beds: 3, baths: 2, sqft: 1_640, status: "Active", dom: 34, views: 960, marketingDone: 4, agent: "Jordan Okafor" },
  { id: "MRE-2755", address: "12 Lakeside Ct", area: "Reston, VA", price: 884_000, beds: 4, baths: 3, sqft: 2_420, status: "Active", dom: 4, views: 411, marketingDone: 3, agent: "Hannah Lind" },
];

export const marketingChecklist = [
  "Professional photos",
  "Drone or twilight video",
  "Listing description",
  "MLS and portal syndication",
  "Open house scheduled",
  "Social posts scheduled",
  "Email blast to buyers",
  "Print flyer ready",
];

export type Referral = {
  id: string;
  referrer: string;
  referred: string;
  value: number;
  stage: "Received" | "Contacted" | "Under contract" | "Closed";
  date: string;
};

export const referrals: Referral[] = [
  { id: "r1", referrer: "Lindqvist family", referred: "Mark & Ellen Shaw", value: 12_400, stage: "Closed", date: "Dec 12" },
  { id: "r2", referrer: "Dr. Samira Hadi", referred: "Owen Price", value: 9_800, stage: "Under contract", date: "Dec 18" },
  { id: "r3", referrer: "Ben Whitfield", referred: "Carla Reyes", value: 0, stage: "Contacted", date: "Dec 26" },
  { id: "r4", referrer: "Grace Kim", referred: "Jonas Pike", value: 0, stage: "Received", date: "Dec 29" },
];

export type Transaction = {
  id: string;
  property: string;
  client: string;
  price: number;
  stage: "Under contract" | "Inspection" | "Appraisal" | "Clear to close" | "Closed";
  agent: string;
  settlement: string;
  nextDeadline: string;
  docsDone: number;
  docsTotal: number;
  risk: "On track" | "Watch" | "At risk";
};

export const transactions: Transaction[] = [
  { id: "T-0931", property: "1420 Oak Ridge Dr", client: "Lindqvist family", price: 749_000, stage: "Clear to close", agent: "Priya Raman", settlement: "Jan 6, 2027", nextDeadline: "Signed addendum due Thu", docsDone: 17, docsTotal: 18, risk: "On track" },
  { id: "T-0926", property: "77 Brookside Ln", client: "Omar & Nia Haddad", price: 562_000, stage: "Appraisal", agent: "Jordan Okafor", settlement: "Jan 14, 2027", nextDeadline: "Appraisal due Jan 3", docsDone: 9, docsTotal: 16, risk: "Watch" },
  { id: "T-0919", property: "305 Ellicott St", client: "Dana Vaughn", price: 1_040_000, stage: "Inspection", agent: "Marcus Ellery", settlement: "Jan 22, 2027", nextDeadline: "Inspection response Jan 2", docsDone: 6, docsTotal: 16, risk: "At risk" },
  { id: "T-0914", property: "9 Hollis Way", client: "Rahul Desai", price: 438_000, stage: "Under contract", agent: "Hannah Lind", settlement: "Feb 3, 2027", nextDeadline: "Earnest money Jan 2", docsDone: 3, docsTotal: 16, risk: "On track" },
];

export const contractMilestones = ["Earnest money", "Inspection", "Appraisal", "Financing", "Final walkthrough", "Settlement"];

export const contractedVolume2027 = transactions.reduce((s, t) => s + t.price, 0);

export const teamTotals = {
  volumeYTD: agents.reduce((s, a) => s + a.volumeYTD, 0),
  appointments: agents.reduce((s, a) => s + a.appointments, 0),
  calls: agents.reduce((s, a) => s + a.callsMade, 0),
};

export const money = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : n >= 1_000 ? `$${Math.round(n / 1_000)}K` : `$${n.toLocaleString("en-US")}`;

export const weekAppointments = 14;
