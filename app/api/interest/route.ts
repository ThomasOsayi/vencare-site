import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { adminDb } from "@/lib/firebase/admin";
import { createSubmission } from "@/lib/firebase/server-writer";

const AUDIENCES = new Set(["organization", "individual", "insurer"]);
const MAX_FIELDS = 30;
const MAX_LEN = 2000;
/** Fields stored at the top level of the Firestore doc rather than inside `answers`. */
const TOP_LEVEL = new Set(["name", "email", "audience"]);

/**
 * Receives interest-form submissions from the homepage.
 * 1. Writes them to Firestore `submissions` for the /admin dashboard: via the Admin SDK when a service account
 *    is configured, otherwise via the web SDK (Firestore rules only allow a well-formed new submission).
 * 2. Optionally forwards them as JSON to FORM_WEBHOOK_URL (e.g. the sheet the standalone surveys use).
 * 3. Optionally emails a notification through Resend when RESEND_API_KEY and NOTIFY_EMAIL are set
 *    (NOTIFY_EMAIL can be a comma-separated list; NOTIFY_FROM defaults to Resend's test sender).
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  // Keep only short string fields with simple keys.
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(body as Record<string, unknown>).slice(0, MAX_FIELDS)) {
    if (typeof v === "string" && /^[a-z_]{1,40}$/.test(k) && v.trim()) clean[k] = v.trim().slice(0, MAX_LEN);
  }

  const email = (clean.email ?? "").toLowerCase();
  if (!clean.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Name and a valid email are required." }, { status: 400 });
  }
  const audience = AUDIENCES.has(clean.audience ?? "") ? clean.audience : "individual";
  const answers = Object.fromEntries(Object.entries(clean).filter(([k]) => !TOP_LEVEL.has(k)));
  const org = clean.org_name ?? clean.ins_company ?? "";

  const db = adminDb();
  const webhook = process.env.FORM_WEBHOOK_URL;

  try {
    const userAgent = (req.headers.get("user-agent") ?? "").slice(0, 300);
    if (db) {
      await db.collection("submissions").add({
        audience,
        name: clean.name,
        email,
        org,
        answers,
        status: "new",
        notes: [],
        source: "website",
        createdAt: FieldValue.serverTimestamp(),
        userAgent,
      });
    } else {
      await createSubmission({ audience: audience!, name: clean.name.slice(0, 120), email: email.slice(0, 200), org: org.slice(0, 200), answers, userAgent });
    }
    if (webhook) {
      const r = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audience, name: clean.name, email, org, ...answers, source: "website", submitted_at: new Date().toISOString() }),
      });
      if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
    }
  } catch (err) {
    console.error("[interest] save failed", err);
    return NextResponse.json({ ok: false, error: "Could not save your response." }, { status: 502 });
  }

  await notify({ audience: audience!, name: clean.name, email, org, answers }).catch((err) => console.error("[interest] email notify failed", err));

  return NextResponse.json({ ok: true });
}

const AUDIENCE_LABEL: Record<string, string> = { organization: "Venue / org", individual: "Individual", insurer: "Insurer" };
const esc = (v: string) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Best-effort email to the team. Never blocks or fails the submission. */
async function notify(s: { audience: string; name: string; email: string; org: string; answers: Record<string, string> }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL?.split(",").map((t) => t.trim()).filter(Boolean);
  if (!key || !to?.length) return;
  const rows = Object.entries(s.answers)
    .filter(([k]) => k !== "audience")
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5B6A80">${esc(k.replace(/_/g, " "))}</td><td style="padding:4px 0">${esc(v)}</td></tr>`)
    .join("");
  const label = AUDIENCE_LABEL[s.audience] ?? s.audience;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.NOTIFY_FROM || "VenCare website <onboarding@resend.dev>",
      to,
      reply_to: s.email,
      subject: `New VenCare inquiry: ${s.name}${s.org ? ` (${s.org})` : ""} · ${label}`,
      html: `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#16263D">
        <h2 style="font-size:20px;margin:0 0 4px">${esc(s.name)}</h2>
        <p style="margin:0 0 14px;color:#5B6A80">${esc(label)}${s.org ? ` · ${esc(s.org)}` : ""} · <a href="mailto:${esc(s.email)}">${esc(s.email)}</a></p>
        <table style="border-collapse:collapse">${rows}</table>
        <p style="margin-top:18px"><a href="https://www.vencarehealth.com/admin">Open the admin dashboard</a></p></div>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 200)}`);
}
