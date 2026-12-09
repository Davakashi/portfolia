import { NextResponse } from "next/server";

import { site } from "@/data/site";
import { isBot, validate } from "@/lib/contact";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  // Pretend success so bots get no signal to adapt.
  if (isBot(body)) return NextResponse.json({ ok: true });
  const input = validate(body);
  if (typeof input === "string") return NextResponse.json({ error: input }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // shortcut: without a key, dev logs the message instead of sending; set RESEND_API_KEY for real delivery
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set, message not sent:", input);
      return NextResponse.json({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY is not set");
    return NextResponse.json({ error: "The contact form is offline. Please email me directly." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || site.email,
      reply_to: input.email,
      subject: `Portfolio message from ${input.name}`,
      text: [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Company & role: ${input.company || "-"}`,
        "",
        input.message || "(no message)",
      ].join("\n"),
    }),
  });
  if (!res.ok) {
    console.error("[contact] Resend failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Couldn't send right now. Please email me directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
