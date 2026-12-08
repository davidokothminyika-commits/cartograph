import {
  OrganizationSwitcher,
  UserButton,
} from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { InviteMemberForm } from "@/components/invite-member-form";
import { ThemeControl } from "@/components/theme-control";

export const instant = false;

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect();

  const { orgId, orgRole, has } = await auth();
  const canInvite =
    orgId !== null && has({ role: "org:admin" });

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">Cartograph</div>
        <div className="app-organization">
          <Suspense fallback={null}>
            <OrganizationSwitcher
              hidePersonal
              afterCreateOrganizationUrl="/"
              afterSelectOrganizationUrl="/"
            />
          </Suspense>
          <span className="app-organization-claim" title="Current organization">
            {orgId ?? "No organization"}
          </span>
          {orgRole ? <span className="app-organization-role">{orgRole}</span> : null}
        </div>
        {canInvite ? <InviteMemberForm /> : null}
        <div className="app-session-controls">
          <ThemeControl />
          <Suspense fallback={null}>
            <UserButton />
          </Suspense>
        </div>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
