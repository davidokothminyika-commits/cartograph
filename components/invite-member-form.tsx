import { inviteMember } from "@/app/(app)/actions";

export function InviteMemberForm() {
  return (
    <form action={inviteMember} className="invite-form">
      <label className="sr-only" htmlFor="invite-email">
        Email address
      </label>
      <input
        id="invite-email"
        name="emailAddress"
        type="email"
        placeholder="Invite email"
        autoComplete="email"
        required
      />
      <button type="submit">Invite</button>
    </form>
  );
}
