"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { NewLeadDialog } from "@/components/new-lead-dialog";
import { AppShell } from "@astryxdesign/core/AppShell";
import { SideNav } from "@astryxdesign/core/SideNav";
import { SideNavHeading } from "@astryxdesign/core/SideNav";
import { SideNavSection } from "@astryxdesign/core/SideNav";
import { SideNavItem } from "@astryxdesign/core/SideNav";
import { TopNav } from "@astryxdesign/core/TopNav";
import { Button } from "@astryxdesign/core/Button";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Badge } from "@astryxdesign/core/Badge";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { brokerage } from "@/lib/mock-data";
import {
  LayoutDashboard, Users, Send, Mail, CalendarDays, Sparkles,
  Building2, FileSignature, Trophy, Plus,
} from "lucide-react";

const sections = [
  {
    title: "Pipeline",
    items: [
      { href: "/", label: "Overview", icon: LayoutDashboard },
      { href: "/leads", label: "Leads", icon: Users },
      { href: "/outreach", label: "Outreach", icon: Send },
    ],
  },
  {
    title: "Client care",
    items: [
      { href: "/inbox", label: "Inbox", icon: Mail },
      { href: "/schedule", label: "Schedule", icon: CalendarDays },
    ],
  },
  {
    title: "Marketing",
    items: [
      { href: "/content", label: "Content studio", icon: Sparkles },
      { href: "/listings", label: "Listings & referrals", icon: Building2 },
    ],
  },
  {
    title: "Operations",
    items: [
      { href: "/transactions", label: "Transactions", icon: FileSignature },
      { href: "/team", label: "Team", icon: Trophy },
    ],
  },
];

export function AppShellFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [newLeadOpen, setNewLeadOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <AppShell
      variant="section"
      topNav={
        <TopNav
          label="Primary"
          heading={
            <div className="brand">
              <Text type="large" weight="semibold" textWrap="nowrap">{brokerage.brand}</Text>
              <Badge label="Powered by ScalePods" variant="neutral" />
            </div>
          }
          endContent={
            <HStack gap={3}>
              <Button label="New lead" variant="primary" size="sm" icon={<Plus size={16} />} onClick={() => setNewLeadOpen(true)} />
              <Avatar name={brokerage.owner} size="sm" tooltip={brokerage.owner} />
            </HStack>
          }
        />
      }
      sideNav={
        <SideNav
          collapsible={{ hasButton: true, buttonLabel: "Minimize menu" }}
          header={
            <SideNavHeading
              icon={<Building2 size={20} />}
              heading="MRE Group"
              subheading="DC · Maryland · Virginia"
            />
          }
        >
          {sections.map((section) => (
            <SideNavSection key={section.title} title={section.title}>
              {section.items.map((item) => (
                <SideNavItem
                  key={item.href}
                  label={item.label}
                  href={item.href}
                  as={Link}
                  icon={item.icon}
                  isSelected={isActive(item.href)}
                />
              ))}
            </SideNavSection>
          ))}
        </SideNav>
      }
    >
      <div key={pathname} className="page-enter">
        {children}
      </div>
      <NewLeadDialog isOpen={newLeadOpen} onClose={() => setNewLeadOpen(false)} />
    </AppShell>
  );
}
