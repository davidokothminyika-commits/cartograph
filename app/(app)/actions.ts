"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { headers } from "next/headers";
import { getRequiredEnv } from "@/lib/env";

async function appSignInUrl(): Promise<string> {
  const requestHeaders = await headers();
  const signInUrl = getRequiredEnv("NEXT_PUBLIC_CLERK_SIGN_IN_URL");
  const forwardedHost = requestHeaders.get("x-forwarded-host");
  const host = forwardedHost ?? requestHeaders.get("host");
  const forwardedProto = requestHeaders.get("x-forwarded-proto");
  const requestOrigin = requestHeaders.get("origin");

  if (requestOrigin) {
    return new URL(signInUrl, requestOrigin).toString();
  }

  if (!host) {
    throw new Error("Cannot determine this application's origin for invitations");
  }

  const protocol =
    forwardedProto ?? (host.startsWith("localhost") ? "http" : "https");
  return new URL(signInUrl, `${protocol}://${host}`).toString();
}

export async function inviteMember(formData: FormData): Promise<void> {
  const emailAddress = String(formData.get("emailAddress") ?? "").trim();
  if (!emailAddress) {
    throw new Error("An email address is required");
  }

  const { userId, orgId, has } = await auth.protect();

  if (!orgId) {
    throw new Error("An active organization is required");
  }

  if (!has({ role: "org:admin" })) {
    throw new Error("Only organization admins can invite members");
  }

  const clerk = await clerkClient();
  await clerk.organizations.createOrganizationInvitation({
    organizationId: orgId,
    emailAddress,
    role: "org:member",
    inviterUserId: userId,
    redirectUrl: await appSignInUrl(),
  });
}
