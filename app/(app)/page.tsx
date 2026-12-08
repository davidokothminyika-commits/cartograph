import { auth } from "@clerk/nextjs/server";

export default async function Home() {
  const { orgId } = await auth.protect();

  return (
    <section className="workspace-empty">
      <h1>Workspace</h1>
      <p>
        Current organization:{" "}
        <code>{orgId ?? "No organization"}</code>
      </p>
    </section>
  );
}
