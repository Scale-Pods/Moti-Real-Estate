"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { Drawer } from "@astryxdesign/core/Drawer";
import { DrawerHeader } from "@astryxdesign/core/Drawer";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Grid } from "@astryxdesign/core/Grid";
import { Divider } from "@astryxdesign/core/Divider";

export function DetailDrawer({
  isOpen, onClose, title, subtitle, children, width = 520,
}: {
  isOpen: boolean; onClose: () => void; title: string; subtitle?: string; children: ReactNode; width?: number;
}) {
  const onOpenChange = (open: boolean) => { if (!open) onClose(); };
  return (
    <Drawer isOpen={isOpen} onOpenChange={onOpenChange} label={title || "Details"} width={width} padding={5}>
      {isOpen ? (
        <>
          <DrawerHeader title={title} subtitle={subtitle} onOpenChange={onOpenChange} />
          <VStack gap={5} paddingBlockStart={4}>{children}</VStack>
        </>
      ) : null}
    </Drawer>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <VStack gap={3}>
      <Divider variant="subtle" />
      <Text type="label" color="secondary">{title}</Text>
      {children}
    </VStack>
  );
}

export function Facts({ items }: { items: [string, string][] }) {
  return (
    <Grid columns={2} gap={4}>
      {items.map(([label, value]) => (
        <VStack key={label} gap={1}>
          <Text type="supporting" color="secondary">{label}</Text>
          <Text weight="medium">{value}</Text>
        </VStack>
      ))}
    </Grid>
  );
}

export function Timeline({ items }: { items: { title: string; meta: string; done?: boolean }[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.title + item.meta} className={item.done ? "done" : undefined}>
          <Text weight="medium">{item.title}</Text>
          <small>{item.meta}</small>
        </li>
      ))}
    </ol>
  );
}

/** Props that make a row open its details by click or keyboard. */
export function openable(label: string, open: () => void) {
  return {
    className: "rowlink",
    role: "button",
    tabIndex: 0,
    "aria-label": label,
    onClick: open,
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    },
  } as const;
}
