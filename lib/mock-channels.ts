// Demo analytics for each outreach channel.

import type { Channel } from "@/lib/mock-conversations";

export const channelStats: Record<Channel, {
  intro: string;
  cards: [string, string, string][];
  chartTitle: string;
  series: [string, string];
  daily: { day: string; sent: number; replied: number }[];
  breakdownTitle: string;
  breakdown: [string, number][];
  leads: [string, string][];
}> = {
  WhatsApp: {
    intro: "Automated and agent messages on WhatsApp Business.",
    cards: [["Sent today", "46", "+8 vs yesterday"], ["Delivered", "98%", "1 number failed"], ["Read rate", "81%", "+3 pts this week"], ["Reply rate", "34%", "+4 pts this week"], ["Median response time", "4 min", "From lead message to our reply"], ["Opt-outs", "1", "In the last 30 days"]],
    chartTitle: "Messages sent and replies, last 7 days",
    series: ["Sent", "Replies"],
    daily: [{ day: "Thu", sent: 38, replied: 12 }, { day: "Fri", sent: 41, replied: 15 }, { day: "Sat", sent: 22, replied: 9 }, { day: "Sun", sent: 19, replied: 7 }, { day: "Mon", sent: 52, replied: 19 }, { day: "Tue", sent: 38, replied: 11 }, { day: "Wed", sent: 46, replied: 16 }],
    breakdownTitle: "Reply rate by template",
    breakdown: [["Welcome and instant value", 42], ["Area market snapshot", 31], ["Showing invite", 38], ["Check-in", 18]],
    leads: [["FUB-10482", "Replied 9:16 AM"], ["FUB-10477", "Delivered 9:05 AM"], ["FUB-10455", "Read 11:25 AM"], ["FUB-10469", "Read 10:05 AM"], ["FUB-10441", "Sent just now"], ["FUB-10419", "Delivered 8:30 AM"]],
  },
  Email: {
    intro: "Journey emails and replies, sent from the team's Outlook.",
    cards: [["Sent today", "63", "+5 vs yesterday"], ["Delivered", "99%", "Bounce rate 0.8%"], ["Open rate", "52%", "+2 pts this week"], ["Reply rate", "14%", "+1 pt this week"], ["Click rate", "9%", "Listing links lead"], ["Unsubscribes", "0.4%", "Below the 1% limit"]],
    chartTitle: "Emails sent and replies, last 7 days",
    series: ["Sent", "Replies"],
    daily: [{ day: "Thu", sent: 58, replied: 8 }, { day: "Fri", sent: 49, replied: 7 }, { day: "Sat", sent: 12, replied: 2 }, { day: "Sun", sent: 9, replied: 1 }, { day: "Mon", sent: 71, replied: 12 }, { day: "Tue", sent: 58, replied: 9 }, { day: "Wed", sent: 63, replied: 10 }],
    breakdownTitle: "Open rate by email",
    breakdown: [["What your home could list for", 68], ["Homes matched to your budget", 57], ["Welcome from MRE Group", 49], ["Check in and offer a consult", 33]],
    leads: [["FUB-10477", "Replied 8:40 AM"], ["FUB-10432", "Opened Monday"], ["FUB-10482", "Opened twice"], ["FUB-10469", "Delivered today"], ["FUB-10419", "Not opened"]],
  },
  Voice: {
    intro: "AI voice calls that qualify leads and request showings.",
    cards: [["Calls today", "18", "+4 vs yesterday"], ["Connected", "61%", "Best window: 5 to 7 PM"], ["Qualified from calls", "27%", "+3 pts this week"], ["Average duration", "1:52", "Minutes per connected call"], ["Showings booked", "3", "Today"], ["Callback requests", "4", "Waiting for an agent"]],
    chartTitle: "Calls placed and connected, last 7 days",
    series: ["Placed", "Connected"],
    daily: [{ day: "Thu", sent: 16, replied: 9 }, { day: "Fri", sent: 14, replied: 8 }, { day: "Sat", sent: 8, replied: 6 }, { day: "Sun", sent: 5, replied: 3 }, { day: "Mon", sent: 22, replied: 13 }, { day: "Tue", sent: 14, replied: 9 }, { day: "Wed", sent: 18, replied: 11 }],
    breakdownTitle: "Call outcomes this week, %",
    breakdown: [["Qualified", 27], ["Call back later", 21], ["No answer", 39], ["Not interested", 13]],
    leads: [["FUB-10455", "Qualified, 2:14"], ["FUB-10406", "Call back later, 0:48"], ["FUB-10482", "Qualified, 1:36"], ["FUB-10477", "Call back later, 0:39"]],
  },
};
