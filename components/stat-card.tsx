import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { CountUp } from "@/components/count-up";

export function StatCard({
  label,
  value,
  change,
  changeTone = "neutral",
  reference,
}: {
  label: string;
  value: string;
  change?: string;
  changeTone?: "up" | "down" | "neutral";
  reference?: string;
}) {
  return (
    <div className="stat">
    <Card padding={5} elevation="none">
      <VStack gap={3}>
        <Text type="label" color="secondary">{label}</Text>
        <Text type="display-3" weight="medium" hasTabularNumbers><CountUp value={value} /></Text>
        <HStack gap={2} align="center">
          {change ? <Text type="supporting" color={changeTone === "neutral" ? "secondary" : "primary"}>{change}</Text> : null}
          {reference ? <Text type="supporting" color="secondary">{reference}</Text> : null}
        </HStack>
      </VStack>
    </Card>
    </div>
  );
}
