// Permanently deletes the authenticated caller's account. Required for
// Apple App Store Review Guideline 5.1.1(v) (and the Google Play
// equivalent): an app that supports account creation must offer in-app
// account deletion that actually deletes the account, not just deactivates
// it. Called by mobile/components/app/DeleteAccountFlow.tsx via
// supabase.functions.invoke, which automatically attaches the caller's own
// session as the Authorization bearer token.
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

export default {
  // auth: "user" makes the platform verify the caller's session JWT before
  // the handler runs, and exposes their identity as ctx.userClaims — no
  // manual token parsing/verification needed.
  fetch: withSupabase({ auth: ["user"] }, async (req, ctx) => {
    const userId = ctx.userClaims?.id;
    if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

    let reason: string | undefined;
    let details: string | undefined;
    try {
      const body = await req.json();
      if (typeof body?.reason === "string") reason = body.reason.slice(0, 200);
      if (typeof body?.details === "string") details = body.details.slice(0, 2000);
    } catch {
      // No body, or not JSON — feedback is optional, proceed without it.
    }

    // Best-effort, anonymous — never block deletion on this.
    if (reason || details) {
      try {
        await ctx.supabaseAdmin.from("account_deletion_feedback").insert({ reason: reason ?? null, details: details ?? null });
      } catch (err) {
        console.error("[delete-account] feedback insert failed (non-fatal):", err);
      }
    }

    // profiles / plan_progress / plan_day_responses all have
    // `on delete cascade` FKs to auth.users, so this one call also
    // removes them — no manual per-table cleanup needed.
    const { error } = await ctx.supabaseAdmin.auth.admin.deleteUser(userId);
    if (error) {
      console.error("[delete-account] deleteUser failed:", error);
      return Response.json({ error: "Failed to delete account. Please try again." }, { status: 500 });
    }

    return Response.json({ ok: true });
  }),
};
