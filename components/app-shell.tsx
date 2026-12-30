"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { TenantDirectory, TenantHome } from "@/components/tenant-views";
import { hasSession, signOut, tenants, useSession } from "@/lib/tenants";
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
  const router = useRouter();
  const user = useSession();
  useEffect(() => {
    // Read storage directly: a page kept alive in the background can hold a stale "signed out" value.
    if (user === null && !hasSession()) router.replace("/login");
  }, [user, router]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Keep the page in the tree (hidden) while signed out, so Next can still validate it.
  if (!user) return <div hidden>{children}</div>;

  const tenant = tenants.find((t) => t.id === user.tenantId);
  const full = tenant?.id === "mre";
  // Only the full workspace has every module; agents don't see team performance.
  const visible = full
    ? sections.map((s) => ({ ...s, items: s.items.filter((i) => user.role !== "Agent" || i.href !== "/team") }))
    : [{ title: tenant ? "Workspace" : "Platform", items: [{ href: "/", label: tenant ? "Overview" : "Workspaces", icon: LayoutDashboard }] }];

  let content = children;
  if (!tenant) content = <TenantDirectory />;
  else if (!full) content = <TenantHome key={tenant.id} tenant={tenant} />;
  else if (user.role === "Agent" && pathname.startsWith("/team")) content = <Text>Team performance is visible to the owner only.</Text>;

  return (
    <AppShell
      variant="section"
      topNav={
        <TopNav
          label="Primary"
          heading={
            <div className="brand">
              <Text type="large" weight="semibold" textWrap="nowrap">{tenant?.brand ?? "ScalePods Console"}</Text>
              <Badge label="Powered by ScalePods" variant="neutral" />
            </div>
          }
          endContent={
            <HStack gap={3}>
              {full ? <Button label="New lead" variant="primary" size="sm" icon={<Plus size={16} />} onClick={() => setNewLeadOpen(true)} /> : null}
              <Avatar name={user.name} size="sm" tooltip={`${user.name} · ${user.role}`} />
              <Button label="Sign out" variant="ghost" size="sm" onClick={signOut} />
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
              heading={tenant?.name ?? "Platform"}
              subheading={tenant?.markets ?? "All workspaces"}
            />
          }
        >
          {visible.map((section) => (
            <SideNavSection key={section.title} title={section.title}>
              {section.items.map((item) => (
                <SideNavItem
                  key={item.href}
                  label={item.label}
                  href={item.href}
                  as={Link}
                  icon={item.icon}
                  isSelected={full ? isActive(item.href) : true}
                />
              ))}
            </SideNavSection>
          ))}
        </SideNav>
      }
    >
      <div key={pathname} className="page-enter">
        {content}
      </div>
      <NewLeadDialog isOpen={newLeadOpen} onClose={() => setNewLeadOpen(false)} />
    </AppShell>
  );
}
