"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Switch } from "@astryxdesign/core/Switch";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { appointments, type Appointment } from "@/lib/mock-data";
import { Clock, MapPin, Bell } from "lucide-react";

const kindTone: Record<Appointment["kind"], "info" | "success" | "warning" | "neutral"> = {
  Showing: "info",
  Consult: "success",
  Closing: "warning",
  Call: "neutral",
  Inspection: "neutral",
};

export default function SchedulePage() {
  const [day, setDay] = useState<"Today" | "Tomorrow" | "Thu">("Today");
  const [autoReminders, setAutoReminders] = useState(true);
  const visible = appointments.filter((a) => a.day === day);

  return (
    <VStack gap={6} padding={8}>
      <PageHeader
        eyebrow="Client care · Appointments and reminders"
        title="Schedule"
        description="Showings, consults, inspections and closings, with reminders that go out on their own."
        actions={<Button label="Book appointment" variant="primary" size="sm" />}
      />

      <Grid columns={{ minWidth: 200, repeat: "fit" }} gap={4}>
        <StatCard label="Appointments this week" value="14" change="9 confirmed" />
        <StatCard label="Reminders sent today" value="22" change="No-show rate 4%" changeTone="up" />
        <StatCard label="Next closing" value="Jan 6" change="1420 Oak Ridge Dr" />
        <StatCard label="Unconfirmed" value="2" change="Confirm before 6 PM" changeTone="down" />
      </Grid>

      <Grid columns={{ minWidth: 320, repeat: "fit" }} gap={4}>
        <Card padding={6} elevation="none">
          <VStack gap={5}>
            <HStack gap={3} justify="between" align="center">
              <Heading level={3}>Agenda</Heading>
              <SegmentedControl label="Day" value={day} onChange={(v) => setDay(v as typeof day)}>
                <SegmentedControlItem value="Today" label="Today" />
                <SegmentedControlItem value="Tomorrow" label="Tomorrow" />
                <SegmentedControlItem value="Thu" label="Thu" />
              </SegmentedControl>
            </HStack>

            {visible.length === 0 ? (
              <Text color="secondary">Nothing booked for this day.</Text>
            ) : (
              visible.map((a) => (
                <VStack key={a.id} gap={3}>
                  <HStack gap={3} justify="between" align="start">
                    <VStack gap={1}>
                      <HStack gap={2} align="center">
                        <Clock size={16} />
                        <Text weight="medium">{a.time}</Text>
                      </HStack>
                      <Text>{a.title}</Text>
                      <Text type="supporting" color="secondary">{a.client} · {a.agent}</Text>
                      <HStack gap={2} align="center">
                        <MapPin size={14} />
                        <Text type="supporting" color="secondary">{a.location}</Text>
                      </HStack>
                    </VStack>
                    <VStack gap={2} align="end">
                      <Badge label={a.kind} variant={kindTone[a.kind]} />
                      <Badge label={a.confirmed ? "Confirmed" : "Awaiting confirmation"} variant={a.confirmed ? "success" : "warning"} />
                    </VStack>
                  </HStack>
                  <Divider variant="subtle" />
                </VStack>
              ))
            )}
          </VStack>
        </Card>

        <Card padding={6} elevation="none">
          <VStack gap={5}>
            <HStack gap={2} align="center">
              <Bell size={18} />
              <Heading level={3}>Reminder rules</Heading>
            </HStack>
            <Switch
              label="Send reminders automatically"
              value={autoReminders}
              onChange={setAutoReminders}
            />
            <Divider variant="subtle" />
            {[
              ["24 hours before", "Email and SMS with address, parking and what to bring"],
              ["1 hour before", "SMS with the agent's direct line and a one-tap reschedule link"],
              ["Closings", "Checklist reminder the day before, with wire instructions warning"],
            ].map(([when, what]) => (
              <VStack key={when} gap={1}>
                <Text weight="medium">{when}</Text>
                <Text type="supporting" color="secondary">{what}</Text>
              </VStack>
            ))}
          </VStack>
        </Card>
      </Grid>
    </VStack>
  );
}
