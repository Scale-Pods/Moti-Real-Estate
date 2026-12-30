// Demo conversations for each lead, per channel. Nothing is sent or fetched.

export type Channel = "WhatsApp" | "Email" | "Voice";

export type ChatMsg = { from: "team" | "lead"; text: string; time: string; day?: string };
export type MailMsg = { from: "team" | "lead"; subject: string; body: string; time: string; opened?: string };
export type Call = {
  when: string;
  duration: string;
  seconds: number;
  outcome: string;
  summary: string;
  captured: [string, string][];
  transcript: { who: "AI" | "Lead"; text: string; at: string }[];
};

export type Conversation = { primary: Channel; whatsapp?: ChatMsg[]; email?: MailMsg[]; call?: Call };

export const conversations: Record<string, Conversation> = {
  "FUB-10482": {
    primary: "WhatsApp",
    whatsapp: [
      { from: "team", day: "Sunday", text: "Hi Aisha, this is Danielle with MRE Group. Thanks for asking about 3-bed homes in Bethesda. Are you hoping to move before spring?", time: "6:02 PM" },
      { from: "lead", text: "Yes, ideally by March. We're pre-approved up to 1.1M.", time: "6:11 PM" },
      { from: "team", text: "Great. I have three that fit, including 4418 Cordell Ave. Would Saturday morning work for tours?", time: "6:13 PM" },
      { from: "lead", day: "Today", text: "Saturday works. Can we also see the Cordell Ave listing?", time: "9:12 AM" },
      { from: "team", text: "Absolutely. Cordell Ave at 10:00, then two more nearby. I'll send directions and parking.", time: "9:15 AM" },
      { from: "lead", text: "Perfect, thank you!", time: "9:16 AM" },
    ],
    email: [{ from: "team", subject: "Three Bethesda homes for Saturday", body: "Hi Aisha,\n\nHere are the three homes we can tour on Saturday, with recent nearby sales for each.\n\nDanielle", time: "Sun 6:20 PM", opened: "Opened twice" }],
  },
  "FUB-10477": {
    primary: "Email",
    email: [
      { from: "team", subject: "What your Ballston condo could list for", body: "Hi Tom,\n\nThanks for reaching out. Based on recent sales in your building, a list price around $1.4M looks realistic. I can walk through the comps whenever suits you.\n\nPriya", time: "Mon 9:05 AM", opened: "Opened 3 times" },
      { from: "lead", subject: "Re: What your Ballston condo could list for", body: "Thanks Priya. What did the comps from last month close at? We are thinking of listing in spring.", time: "Today 8:40 AM" },
      { from: "team", subject: "Re: What your Ballston condo could list for", body: "Three closed between $1.36M and $1.44M, 11 to 19 days on market. I have attached the report. Could we meet Thursday?\n\nPriya", time: "Today 9:02 AM", opened: "Not opened yet" },
    ],
    whatsapp: [{ from: "team", text: "Hi Tom, Priya from MRE Group. I just emailed your Ballston comps.", time: "9:05 AM", day: "Today" }],
  },
  "FUB-10469": {
    primary: "WhatsApp",
    whatsapp: [
      { from: "team", day: "Monday", text: "Hi Grace, it was great meeting you at the Fairview Rd open house. Want me to send similar homes under 700K?", time: "4:30 PM" },
      { from: "team", day: "Today", text: "Two new townhomes came up in Silver Spring this morning. Shall I share them?", time: "10:05 AM" },
    ],
  },
  "FUB-10455": {
    primary: "Voice",
    call: {
      when: "Today, 11:20 AM",
      duration: "2:14",
      seconds: 134,
      outcome: "Qualified, showing requested",
      summary: "Luis is relocating for work and needs to move within a month. Pre-approval is in progress. Prefers Alexandria near the Metro and asked for a showing this week.",
      captured: [["Timeline", "Under 1 month"], ["Budget", "$480K – $540K"], ["Pre-approval", "In progress"], ["Must have", "Walk to Metro, parking"]],
      transcript: [
        { who: "AI", text: "Hi Luis, this is the MRE Group assistant following up on your search in Alexandria. Do you have two minutes?", at: "0:02" },
        { who: "Lead", text: "Sure. I'm moving for a new job, so I need something fairly quickly.", at: "0:14" },
        { who: "AI", text: "Understood. When do you need to be in, and have you spoken with a lender?", at: "0:29" },
        { who: "Lead", text: "Within a month. My pre-approval should come through this week.", at: "0:41" },
        { who: "AI", text: "What price range and features matter most?", at: "1:02" },
        { who: "Lead", text: "Around 480 to 540. Close to the Metro and with parking.", at: "1:12" },
        { who: "AI", text: "I can have Priya show you two places on Thursday afternoon. Does that work?", at: "1:40" },
        { who: "Lead", text: "Thursday after three is good.", at: "1:55" },
      ],
    },
    whatsapp: [{ from: "team", text: "Luis, confirming Thursday after 3 PM. Priya will send the addresses.", time: "11:25 AM", day: "Today" }],
  },
  "FUB-10441": {
    primary: "WhatsApp",
    whatsapp: [{ from: "team", day: "Today", text: "Hi Nadia, Marcus with MRE Group. I saw you're looking to rent in Capitol Hill. When would you like to move in?", time: "Just now" }],
  },
  "FUB-10432": {
    primary: "Email",
    email: [
      { from: "lead", subject: "Spring listing timeline", body: "Let's set a time to talk about pricing before March.", time: "Mon 2:15 PM" },
      { from: "team", subject: "Re: Spring listing timeline", body: "Hi Ben,\n\nHappy to. I can come by Thursday at 11:15 with a pricing plan and a prep checklist.\n\nHannah", time: "Mon 3:00 PM", opened: "Opened" },
    ],
  },
  "FUB-10419": {
    primary: "WhatsApp",
    whatsapp: [
      { from: "team", day: "Sunday", text: "Hi Sofia, Jordan from MRE Group. Are you still looking around Rockville in the 800K range?", time: "1:00 PM" },
      { from: "team", day: "Today", text: "I put together a quick Rockville market snapshot for you. Want it?", time: "8:30 AM" },
    ],
  },
  "FUB-10406": {
    primary: "Voice",
    call: {
      when: "Monday, 5:40 PM",
      duration: "0:48",
      seconds: 48,
      outcome: "Call back later",
      summary: "Eric is early in the search, six months or more out. Asked for a check-in after the new year.",
      captured: [["Timeline", "6+ months"], ["Budget", "$400K – $450K"], ["Next step", "Call in January"]],
      transcript: [
        { who: "AI", text: "Hi Eric, this is the MRE Group assistant. Is now a good time to talk about your Falls Church search?", at: "0:02" },
        { who: "Lead", text: "I'm just starting to look, probably not until summer.", at: "0:15" },
        { who: "AI", text: "No problem. Would a check-in after the new year help?", at: "0:27" },
        { who: "Lead", text: "Yes, that works.", at: "0:40" },
      ],
    },
  },
};

const extraEmail = (subject: string, body: string, time: string, opened: string): MailMsg[] => [{ from: "team", subject, body, time, opened }];
conversations["FUB-10469"].email = extraEmail("Townhomes under $700K in Silver Spring", "Hi Grace,\n\nTwo new townhomes came up this morning. Shall I set up a visit?\n\nJordan", "Today 10:10 AM", "Not opened yet");
conversations["FUB-10419"].email = extraEmail("Your Rockville market snapshot", "Hi Sofia,\n\nHere is what sold near your budget in Rockville this month.\n\nJordan", "Today 8:35 AM", "Not opened yet");
conversations["FUB-10482"].call = {
  when: "Monday, 6:30 PM", duration: "1:36", seconds: 96, outcome: "Qualified",
  summary: "Aisha is pre-approved and wants to move by March. Asked for Saturday tours.",
  captured: [["Timeline", "By March"], ["Budget", "Up to $1.1M"]],
  transcript: [
    { who: "AI", text: "Hi Aisha, this is the MRE Group assistant. Are you still hoping to move this spring?", at: "0:02" },
    { who: "Lead", text: "Yes, by March if we can. We're pre-approved.", at: "0:20" },
    { who: "AI", text: "Great. Would Saturday tours in Bethesda suit you?", at: "0:52" },
    { who: "Lead", text: "Saturday morning works.", at: "1:14" },
  ],
};
conversations["FUB-10477"].call = {
  when: "Tuesday, 12:10 PM", duration: "0:39", seconds: 39, outcome: "Call back later",
  summary: "Tom was at work and prefers email for now.",
  captured: [["Prefers", "Email"], ["Next step", "Send comps"]],
  transcript: [
    { who: "AI", text: "Hi Tom, this is the MRE Group assistant about your Arlington home.", at: "0:02" },
    { who: "Lead", text: "I'm at work. Could you email me instead?", at: "0:18" },
    { who: "AI", text: "Of course. You'll have the comparable sales today.", at: "0:30" },
  ],
};
