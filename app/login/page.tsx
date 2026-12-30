"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Selector } from "@astryxdesign/core/Selector";
import { Divider } from "@astryxdesign/core/Divider";
import { signIn, tenants, users } from "@/lib/tenants";

const platform = "platform";

export default function LoginPage() {
  const router = useRouter();
  const [workspace, setWorkspace] = useState("mre");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const accounts = users.filter((u) => (u.tenantId ?? platform) === workspace);
  const enter = (id: string) => { signIn(id); router.push("/"); };

  const submit = () => {
    const match = accounts.find((u) => u.email === email.trim().toLowerCase());
    if (!match || !password) {
      setError("Use one of the demo emails below, with any password.");
      return;
    }
    enter(match.id);
  };

  return (
    <main className="login">
      <aside className="login-side">
        <span>Powered by ScalePods</span>
        <h1>One platform, a private workspace for every brokerage</h1>
        <p>Leads, outreach, listings and transactions, separated by team.</p>
        <ul>
          {tenants.map((t) => (
            <li key={t.id}><strong>{t.name}</strong><small>{t.markets}</small></li>
          ))}
        </ul>
      </aside>

      <section className="login-form">
        <Card padding={8} elevation="none" width="100%" maxWidth={440}>
          <VStack gap={4}>
            <VStack gap={1}>
              <Heading level={2}>Sign in</Heading>
              <Text type="supporting" color="secondary">Demo sign-in. Nothing is checked or stored except which account you picked.</Text>
            </VStack>
            <Selector
              label="Workspace"
              options={[...tenants.map((t) => ({ value: t.id, label: t.name })), { value: platform, label: "ScalePods platform admin" }]}
              value={workspace}
              onChange={(v) => { setWorkspace(v ?? "mre"); setEmail(""); setError(""); }}
            />
            <TextInput label="Email" type="email" value={email} onChange={setEmail} placeholder={accounts[0]?.email} />
            <TextInput
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              onEnter={submit}
              status={error ? { type: "error", message: error } : undefined}
            />
            <Button label="Sign in" variant="primary" onClick={submit} />
            <Divider variant="subtle" />
            <Text type="label" color="secondary">Demo accounts, one click</Text>
            {accounts.map((u) => (
              <HStack key={u.id} gap={3} justify="between" align="center">
                <VStack gap={0}>
                  <HStack gap={2} align="center">
                    <Text weight="medium">{u.name}</Text>
                    <Badge label={u.role} variant="neutral" />
                  </HStack>
                  <Text type="supporting" color="secondary">{u.email}</Text>
                </VStack>
                <Button label={`Enter as ${u.name.split(" ")[0]}`} variant="secondary" size="sm" onClick={() => enter(u.id)} />
              </HStack>
            ))}
          </VStack>
        </Card>
      </section>
    </main>
  );
}
