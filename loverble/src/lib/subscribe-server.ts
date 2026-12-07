import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { deliverBookingEmail, getAdminEmail, isEmailConfigured } from "@/lib/booking-email-server";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Persist a newsletter / content-gate subscriber.
 * Table: newsletter_subscribers (email unique).
 * Also emails the admin so new signups are visible immediately.
 */
export async function submitSubscribe(body: { email?: string; source?: string }) {
  const email = (body.email || "").trim().toLowerCase().slice(0, 160);
  const source = (body.source || "unknown").trim().slice(0, 80) || "unknown";

  if (!isValidEmail(email)) {
    return { status: 400, body: { success: false, error: "Valid email is required" } };
  }

  const supabase = getSupabaseAdmin();
  let stored = false;
  let duplicate = false;

  if (supabase) {
    const { data: existing } = await supabase
      .from("newsletter_subscribers")
      .select("id, source")
      .eq("email", email)
      .maybeSingle();

    if (existing) {
      duplicate = true;
      // Keep the first source; bump last_seen_at
      await supabase
        .from("newsletter_subscribers")
        .update({ last_seen_at: new Date().toISOString() })
        .eq("email", email);
      stored = true;
    } else {
      const { error } = await supabase.from("newsletter_subscribers").insert({
        email,
        source,
        created_at: new Date().toISOString(),
        last_seen_at: new Date().toISOString(),
      });

      if (error) {
        console.warn("[Subscribe] insert:", error.message);
      } else {
        stored = true;
      }
    }
  } else {
    console.warn("[Subscribe] Supabase not configured — email not persisted");
  }

  // Notify admin on first-time signups (skip noisy duplicates)
  if (!duplicate && isEmailConfigured()) {
    const admin = getAdminEmail();
    await deliverBookingEmail({
      to: admin,
      subject: `[Subscriber] ${email} — ${source}`,
      html: `
        <p><strong>New Decision Math subscriber</strong></p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Source:</strong> ${escapeHtml(source)}</p>
        <p><em>Also saved in Supabase → Table Editor → newsletter_subscribers</em></p>
      `,
      text: `New subscriber\n${email}\nsource: ${source}`,
    }).catch((err) => console.warn("[Subscribe] admin email failed:", err));
  }

  return {
    status: 200,
    body: {
      success: true,
      stored,
      duplicate,
      message: duplicate ? "Already on the list." : "You’re on the list for new notes.",
    },
  };
}
