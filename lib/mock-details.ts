// Extra demo detail shown when a record is opened.

export const transactionDetails: Record<string, {
  parties: [string, string][];
  money: [string, string][];
  documents: { name: string; received: boolean }[];
  activity: { title: string; meta: string; done?: boolean }[];
  note: string;
}> = {
  "T-0931": {
    parties: [["Side", "Buyer"], ["Lender", "Harborview Lending"], ["Title company", "Eastgate Title"], ["Co-op agent", "R. Mendel"]],
    money: [["Earnest money", "$15,000"], ["Loan amount", "$599,200"], ["Commission", "$18,725"], ["Closing costs est.", "$11,400"]],
    documents: [{ name: "Ratified contract", received: true }, { name: "Inspection report", received: true }, { name: "Appraisal", received: true }, { name: "Loan commitment", received: true }, { name: "Signed addendum", received: false }],
    activity: [{ title: "Contract ratified", meta: "Nov 28", done: true }, { title: "Inspection cleared", meta: "Dec 8", done: true }, { title: "Appraisal at value", meta: "Dec 19", done: true }, { title: "Addendum signature", meta: "Due Thursday" }, { title: "Settlement", meta: "Jan 6, 2027" }],
    note: "Clear to close. Only the addendum signature is outstanding.",
  },
  "T-0926": {
    parties: [["Side", "Buyer"], ["Lender", "Capital Home Loans"], ["Title company", "Eastgate Title"], ["Co-op agent", "L. Ferris"]],
    money: [["Earnest money", "$10,000"], ["Loan amount", "$449,600"], ["Commission", "$14,050"], ["Closing costs est.", "$9,200"]],
    documents: [{ name: "Ratified contract", received: true }, { name: "Inspection report", received: true }, { name: "Appraisal", received: false }, { name: "Loan commitment", received: false }, { name: "HOA resale packet", received: true }],
    activity: [{ title: "Contract ratified", meta: "Dec 9", done: true }, { title: "Inspection cleared", meta: "Dec 17", done: true }, { title: "Appraisal", meta: "Due Jan 3" }, { title: "Financing contingency", meta: "Jan 8" }, { title: "Settlement", meta: "Jan 14, 2027" }],
    note: "Watch the appraisal. Recent comps in the block are thin.",
  },
  "T-0919": {
    parties: [["Side", "Seller"], ["Buyer lender", "Union Mortgage"], ["Title company", "Federal Title"], ["Co-op agent", "A. Osei"]],
    money: [["Earnest money", "$25,000"], ["Sale price", "$1,040,000"], ["Commission", "$26,000"], ["Repair request", "$8,500"]],
    documents: [{ name: "Ratified contract", received: true }, { name: "Seller disclosure", received: true }, { name: "Inspection report", received: true }, { name: "Repair response", received: false }, { name: "Condo documents", received: false }],
    activity: [{ title: "Contract ratified", meta: "Dec 20", done: true }, { title: "Inspection completed", meta: "Dec 27", done: true }, { title: "Inspection response", meta: "Due Jan 2" }, { title: "Appraisal", meta: "Jan 9" }, { title: "Settlement", meta: "Jan 22, 2027" }],
    note: "Buyer asked for $8,500 in repairs. Seller has not replied yet.",
  },
  "T-0914": {
    parties: [["Side", "Buyer"], ["Lender", "Harborview Lending"], ["Title company", "Federal Title"], ["Co-op agent", "P. Nair"]],
    money: [["Earnest money", "$8,000"], ["Loan amount", "$350,400"], ["Commission", "$10,950"], ["Closing costs est.", "$7,600"]],
    documents: [{ name: "Ratified contract", received: true }, { name: "Pre-approval letter", received: true }, { name: "Earnest money receipt", received: false }, { name: "Inspection report", received: false }],
    activity: [{ title: "Contract ratified", meta: "Dec 28", done: true }, { title: "Earnest money", meta: "Due Jan 2" }, { title: "Inspection", meta: "Jan 7" }, { title: "Settlement", meta: "Feb 3, 2027" }],
    note: "New file. Inspector still to be booked.",
  },
};

export const listingDetails: Record<string, { description: string; features: string[]; showings: number; saves: number; offers: number; nextEvent: string }> = {
  "MRE-2741": { description: "Renovated colonial on a quiet block, with an open kitchen, a finished lower level and a deep fenced yard.", features: ["Two-car garage", "Finished basement", "Walk to Metro"], showings: 14, saves: 96, offers: 1, nextEvent: "Open house, Saturday 12 to 2 PM" },
  "MRE-2736": { description: "Sunny three-bedroom near Ballston with updated baths and assigned parking.", features: ["Assigned parking", "Updated baths", "Low condo fee"], showings: 21, saves: 74, offers: 3, nextEvent: "Settlement, Jan 6" },
  "MRE-2750": { description: "Restored brick rowhouse two blocks from Lincoln Park, with original heart-pine floors.", features: ["Rear patio", "Original floors", "In-law suite"], showings: 0, saves: 18, offers: 0, nextEvent: "Photo shoot, Monday 10 AM" },
  "MRE-2729": { description: "Well-kept townhome with a bright main level and a new roof.", features: ["New roof", "Deck", "Two parking spots"], showings: 9, saves: 41, offers: 0, nextEvent: "Price review, Jan 4" },
  "MRE-2755": { description: "Lakeside home with vaulted ceilings and a screened porch backing to trees.", features: ["Screened porch", "Lake access", "Home office"], showings: 5, saves: 33, offers: 0, nextEvent: "Broker open, Thursday" },
};

export const appointmentDetails: Record<string, { phone: string; prep: string[]; log: { title: string; meta: string; done?: boolean }[]; note: string }> = {
  ap1: { phone: "(202) 555-0142", prep: ["Print comps for Cordell Ave", "Confirm lockbox code", "Send parking details"], log: [{ title: "24 hour email and SMS", meta: "Sent yesterday 10:00 AM", done: true }, { title: "1 hour SMS", meta: "Sent 9:00 AM", done: true }, { title: "Feedback request", meta: "Goes out 2 hours after" }], note: "Pre-approved to $1.1M. Wants to move by March." },
  ap2: { phone: "(301) 555-0178", prep: ["Buyer agreement", "Silver Spring townhome list"], log: [{ title: "Booking confirmation", meta: "Sent Monday", done: true }, { title: "1 hour SMS", meta: "Scheduled 12:30 PM" }], note: "Met at the Fairview Rd open house." },
  ap3: { phone: "(202) 555-0119", prep: ["Confirm inspector arrival", "Utilities on"], log: [{ title: "24 hour email", meta: "Sent yesterday", done: true }, { title: "Client confirmation", meta: "Still waiting" }, { title: "1 hour SMS", meta: "Scheduled 3:00 PM" }], note: "Call the client if not confirmed by noon." },
  ap4: { phone: "(703) 555-0163", prep: ["Signed addendum", "Wire verification by phone", "Closing gift"], log: [{ title: "24 hour email and SMS", meta: "Scheduled today 9:00 AM" }, { title: "Wire fraud warning", meta: "Sent Monday", done: true }], note: "Family of four. Keys handed over at the title office." },
  ap5: { phone: "(571) 555-0136", prep: ["Pricing plan", "Prep checklist", "Recent McLean sales"], log: [{ title: "Booking confirmation", meta: "Sent Monday", done: true }, { title: "24 hour email", meta: "Scheduled Wednesday" }], note: "Past client. Considering a spring listing." },
};

export const agentDetails: Record<string, { email: string; weekly: [string, number, number][]; pipeline: [string, string][]; coaching: string }> = {
  a1: { email: "danielle@mre.example", weekly: [["Calls", 92, 80], ["Appointments set", 4, 3], ["Follow-ups sent", 61, 50]], pipeline: [["Active leads", "24"], ["Under contract", "1"], ["Listings", "1"], ["Referrals", "3"]], coaching: "Strong week. Ready to mentor a newer agent on listing consults." },
  a2: { email: "marcus@mre.example", weekly: [["Calls", 78, 80], ["Appointments set", 3, 3], ["Follow-ups sent", 49, 50]], pipeline: [["Active leads", "19"], ["Under contract", "1"], ["Listings", "1"], ["Referrals", "2"]], coaching: "Inspection response on Ellicott St is the priority." },
  a3: { email: "priya@mre.example", weekly: [["Calls", 85, 80], ["Appointments set", 5, 3], ["Follow-ups sent", 72, 50]], pipeline: [["Active leads", "27"], ["Under contract", "1"], ["Listings", "1"], ["Referrals", "4"]], coaching: "Fastest response time on the team." },
  a4: { email: "jordan@mre.example", weekly: [["Calls", 51, 80], ["Appointments set", 2, 3], ["Follow-ups sent", 33, 50]], pipeline: [["Active leads", "15"], ["Under contract", "1"], ["Listings", "1"], ["Referrals", "0"]], coaching: "Block two call hours each morning and review Monday." },
  a5: { email: "hannah@mre.example", weekly: [["Calls", 64, 80], ["Appointments set", 3, 3], ["Follow-ups sent", 44, 50]], pipeline: [["Active leads", "17"], ["Under contract", "1"], ["Listings", "1"], ["Referrals", "1"]], coaching: "Good consult conversion. Raise call volume." },
};

export const leadProfiles: Record<string, {
  phone: string; email: string; contactBy: string; financing: string;
  wants: string[]; notes: string; next: string; matches: string[];
}> = {
  "FUB-10482": { phone: "(202) 555-0187", email: "aisha.r@mail.example", contactBy: "WhatsApp, mornings", financing: "Pre-approved to $1.1M", wants: ["3+ bedrooms", "Near Metro", "Garden"], notes: "Relocating within Maryland. Partner joins the Saturday tour.", next: "Tour Cordell Ave, Saturday 10:00", matches: ["MRE-2741"] },
  "FUB-10477": { phone: "(703) 555-0124", email: "tom.h@mail.example", contactBy: "Email", financing: "Mortgage nearly paid off", wants: ["Spring listing", "Pricing report", "Light staging"], notes: "Comparing two agents. Cares most about comparable sales.", next: "Listing consult, Thursday", matches: [] },
  "FUB-10469": { phone: "(301) 555-0178", email: "grace.k@mail.example", contactBy: "WhatsApp, evenings", financing: "Talking to a lender", wants: ["Townhome", "Home office", "Under $700K"], notes: "Came to the Fairview Rd open house.", next: "Send two Silver Spring townhomes", matches: ["MRE-2729"] },
  "FUB-10455": { phone: "(571) 555-0149", email: "luis.o@mail.example", contactBy: "Phone, after 3 PM", financing: "Pre-approval in progress", wants: ["Walk to Metro", "Parking", "Move within a month"], notes: "Starting a new job. Timeline is firm.", next: "Showing on Thursday", matches: ["MRE-2736"] },
  "FUB-10441": { phone: "(202) 555-0165", email: "nadia.s@mail.example", contactBy: "WhatsApp", financing: "Rental, income to verify", wants: ["1–2 bedrooms", "Pet friendly", "Capitol Hill"], notes: "New enquiry from the website form.", next: "First call today", matches: [] },
  "FUB-10432": { phone: "(703) 555-0192", email: "ben.w@mail.example", contactBy: "Email", financing: "Selling before buying", wants: ["Spring listing", "Prep checklist"], notes: "Referred by a past client. High value, long timeline.", next: "Pricing visit, Thursday 11:15", matches: [] },
  "FUB-10419": { phone: "(240) 555-0113", email: "sofia.m@mail.example", contactBy: "WhatsApp", financing: "Not discussed yet", wants: ["Rockville", "Good schools", "Two-car parking"], notes: "Has not replied to the last two messages.", next: "Send market snapshot, then call", matches: ["MRE-2755"] },
  "FUB-10406": { phone: "(571) 555-0107", email: "eric.d@mail.example", contactBy: "Phone", financing: "Saving for down payment", wants: ["Falls Church", "Starter home"], notes: "Early in the search. Asked for a January check-in.", next: "Call in January", matches: [] },
};

export const leadSources: [string, number][] = [["Meta Ads", 52], ["Website", 38], ["Zillow", 31], ["Google Ads", 22], ["Referral", 14], ["Open house", 11]];
export const leadFunnel: [string, number][] = [["Captured", 168], ["Replied", 64], ["Qualified", 27], ["Appointment", 9]];
