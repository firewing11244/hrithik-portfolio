import { NextResponse } from "next/server";
import { profile } from "@/data/profile";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name (2–120 characters)." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { error: "Please include a message (10–3000 characters)." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Direct email relay (RESEND_API_KEY) is not configured on this environment yet. Use the pre-filled email button below.",
      },
      { status: 503 }
    );
  }

  const subject = company
    ? `Portfolio Inquiry from ${name} (${company})`
    : `Portfolio Inquiry from ${name}`;

  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company / Role: ${company}` : null,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [profile.contact.email],
        reply_to: email,
        subject,
        text: textBody,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Email delivery service returned an error. Please use direct email instead." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, message: "Inquiry sent successfully." });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach email service. Please use direct email instead." },
      { status: 502 }
    );
  }
}
