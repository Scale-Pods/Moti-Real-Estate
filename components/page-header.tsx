import type { ReactNode } from "react";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <VStack gap={4} paddingBlockEnd={6}>
      <HStack gap={4} justify="between" align="end">
        <VStack gap={1}>
          <Text type="label" color="secondary">{eyebrow}</Text>
          <Heading level={1}>{title}</Heading>
          {description ? <Text color="secondary">{description}</Text> : null}
        </VStack>
        {actions ? <HStack gap={2}>{actions}</HStack> : null}
      </HStack>
      <Divider variant="strong" />
    </VStack>
  );
}
