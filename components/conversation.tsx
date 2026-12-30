"use client";

import { useEffect, useRef, useState } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Play, Pause, Send, CheckCheck, Sparkles } from "lucide-react";
import { conversations, type Call, type Channel, type ChatMsg, type MailMsg } from "@/lib/mock-conversations";

function WhatsApp({ name, initial }: { name: string; initial: ChatMsg[] }) {
  const [messages, setMessages] = useState(initial);
  const [draft, setDraft] = useState("");
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [messages]);

  const send = () => {
    if (!draft.trim()) return;
    setMessages((m) => [...m, { from: "team", text: draft.trim(), time: "Now" }]);
    setDraft("");
  };

  return (
    <div className="wa">
      <div className="wa-head">
        <span className="wa-avatar">{name.split(" ").map((p) => p[0]).join("")}</span>
        <div>
          <strong>{name}</strong>
          <small>WhatsApp Business · MRE Group</small>
        </div>
      </div>
      <div className="wa-body" ref={body}>
        {messages.map((m, i) => (
          <div key={i} className="wa-row">
            {m.day ? <span className="wa-day">{m.day}</span> : null}
            <div className={`wa-bubble ${m.from === "team" ? "out" : "in"}`} style={{ animationDelay: `${Math.min(i, 8) * 0.09}s` }}>
              {m.text}
              <span className="wa-time">
                {m.time}
                {m.from === "team" ? <CheckCheck size={14} aria-label="Delivered" /> : null}
              </span>
            </div>
          </div>
        ))}
      </div>
      <form className="wa-compose" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a message" aria-label="Message" />
        <button type="submit" aria-label="Send"><Send size={18} /></button>
      </form>
    </div>
  );
}

function EmailThread({ name, initial }: { name: string; initial: MailMsg[] }) {
  const [messages, setMessages] = useState(initial);
  const [draft, setDraft] = useState("");

  const send = () => {
    if (!draft.trim()) return;
    const subject = messages[0].subject;
    setMessages((m) => [...m, { from: "team", subject: `Re: ${subject}`, body: draft.trim(), time: "Now", opened: "Not opened yet" }]);
    setDraft("");
  };

  return (
    <VStack gap={3}>
      <Text type="large" weight="semibold">{messages[0].subject}</Text>
      {messages.map((m, i) => (
        <Card key={i} padding={4} elevation="none" variant={m.from === "team" ? "default" : "muted"}>
          <VStack gap={2}>
            <HStack gap={2} justify="between" align="center">
              <VStack gap={0}>
                <Text weight="medium">{m.from === "team" ? "MRE Group" : name}</Text>
                <Text type="supporting" color="secondary">to {m.from === "team" ? name : "MRE Group"}</Text>
              </VStack>
              <Text type="supporting" color="secondary">{m.time}</Text>
            </HStack>
            <Divider variant="subtle" />
            <div className="pre">{m.body}</div>
            {m.opened ? <Text type="supporting" color="secondary">{m.opened}</Text> : null}
          </VStack>
        </Card>
      ))}
      <TextInput label="Reply" isLabelHidden placeholder="Write a reply and press Enter" value={draft} onChange={setDraft} onEnter={send} />
      <HStack justify="end">
        <Button label="Send email" variant="primary" icon={<Send size={16} />} onClick={send} />
      </HStack>
    </VStack>
  );
}

const bars = Array.from({ length: 48 }, (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 78));
const toSeconds = (t: string) => t.split(":").reduce((s, p) => s * 60 + Number(p), 0);
const toClock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function VoiceCall({ call }: { call: Call }) {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!playing) return;
    // Demo playback runs at 6x so the whole transcript can be shown quickly.
    const timer = setInterval(() => setElapsed((e) => Math.min(e + 1.5, call.seconds)), 250);
    return () => clearInterval(timer);
  }, [playing, call.seconds]);

  useEffect(() => {
    if (elapsed >= call.seconds) setPlaying(false);
  }, [elapsed, call.seconds]);

  const toggle = () => {
    if (elapsed >= call.seconds) setElapsed(0);
    setPlaying((p) => !p);
  };
  const current = playing || elapsed > 0 ? call.transcript.reduce((found, line, i) => (toSeconds(line.at) <= elapsed ? i : found), 0) : -1;

  return (
    <VStack gap={4}>
      <div className="call">
        <div className="call-head">
          <div>
            <strong>AI voice call</strong>
            <small>{call.when} · {call.duration}</small>
          </div>
          <span className="call-outcome">{call.outcome}</span>
        </div>
        <div className={`wave ${playing ? "on" : ""}`} aria-hidden="true">
          {bars.map((h, i) => (
            <i key={i} className={i / bars.length <= elapsed / call.seconds && elapsed > 0 ? "done" : undefined} style={{ height: `${h}%`, animationDelay: `${(i % 7) * 0.08}s` }} />
          ))}
        </div>
        <div className="call-controls">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play recording"}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <span>{toClock(elapsed)} / {call.duration}</span>
        </div>
      </div>

      <Card padding={4} elevation="none" variant="muted">
        <VStack gap={3}>
          <HStack gap={2} align="center">
            <Sparkles size={16} />
            <Text type="label" color="secondary">Call summary</Text>
          </HStack>
          <Text>{call.summary}</Text>
          <Grid columns={2} gap={3}>
            {call.captured.map(([k, v]) => (
              <VStack key={k} gap={0}>
                <Text type="supporting" color="secondary">{k}</Text>
                <Text weight="medium">{v}</Text>
              </VStack>
            ))}
          </Grid>
        </VStack>
      </Card>

      <VStack gap={2}>
        <Text type="label" color="secondary">Transcript</Text>
        {call.transcript.map((line, i) => (
          <div key={i} className={`line ${i === current ? "now" : ""}`}>
            <span>{line.at}</span>
            <p><strong>{line.who === "AI" ? "Assistant" : "Lead"}</strong> {line.text}</p>
          </div>
        ))}
      </VStack>
    </VStack>
  );
}

export function LeadConversation({ leadId, name, initial }: { leadId: string; name: string; initial?: Channel }) {
  const convo = conversations[leadId];
  const [channel, setChannel] = useState<Channel>(initial ?? convo?.primary ?? "WhatsApp");
  if (!convo) return <Text color="secondary">No conversation yet.</Text>;

  const available: Channel[] = [
    ...(convo.whatsapp ? (["WhatsApp"] as const) : []),
    ...(convo.email ? (["Email"] as const) : []),
    ...(convo.call ? (["Voice"] as const) : []),
  ];

  return (
    <VStack gap={4}>
        <SegmentedControl label="Channel" value={channel} onChange={(v) => setChannel(v as Channel)}>
          {available.map((c) => (
            <SegmentedControlItem key={c} value={c} label={c === "Voice" ? "Voice call" : c} />
          ))}
        </SegmentedControl>
      {channel === "WhatsApp" && convo.whatsapp ? <WhatsApp name={name} initial={convo.whatsapp} /> : null}
      {channel === "Email" && convo.email ? <EmailThread name={name} initial={convo.email} /> : null}
      {channel === "Voice" && convo.call ? <VoiceCall call={convo.call} /> : null}
    </VStack>
  );
}
