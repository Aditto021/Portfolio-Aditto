import { NextResponse } from "next/server";
import { profile } from "@/content";
import { inquiryText, readInquiry } from "@/inquiry";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const headerHost = request.headers.get("host");
  const allowedOrigins = [new URL(request.url).origin, process.env.SITE_URL].filter(Boolean);
  if (origin && !allowedOrigins.includes(origin)) {
    const originHost = URL.parse(origin)?.host;
    if (!originHost || originHost !== headerHost) {
      return NextResponse.json({ error: "Please submit from the portfolio website." }, { status: 403 });
    }
  }
  if (!(request.headers.get("content-type") ?? "").startsWith("application/json")) {
    return NextResponse.json({ error: "Unsupported submission format." }, { status: 415 });
  }

  const stream = request.body?.getReader();
  if (!stream) return NextResponse.json({ error: "Enter your inquiry before sending." }, { status: 400 });
  let size = 0;
  let raw = "";
  const decoder = new TextDecoder();
  try {
    while (true) {
      const chunk = await stream.read();
      if (chunk.done) break;
      size += chunk.value.length;
      if (size > 10000) {
        await stream.cancel();
        return NextResponse.json({ error: "Please shorten your message." }, { status: 413 });
      }
      raw += decoder.decode(chunk.value, { stream: true });
    }
    raw += decoder.decode();
  } catch {
    return NextResponse.json({ error: "The inquiry could not be read." }, { status: 400 });
  }

  let value: unknown;
  try { value = JSON.parse(raw); } catch {
    return NextResponse.json({ error: "The inquiry could not be read." }, { status: 400 });
  }
  const inquiry = readInquiry(value);
  if (!inquiry) return NextResponse.json({ error: "Check the fields and enter a message between 15 and 1200 characters." }, { status: 400 });
  if (inquiry.company) return NextResponse.json({ error: "Unable to process this submission." }, { status: 400 });

  const token = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM;
  if (!token || !sender) return NextResponse.json({ error: "Email delivery is currently unavailable. Please try again later." }, { status: 503 });

  const retryKey = request.headers.get("idempotency-key");
  const headers = new Headers({ Authorization: "Bearer " + token, "Content-Type": "application/json" });
  if (retryKey && /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(retryKey)) {
    headers.set("Idempotency-Key", "portfolio/" + retryKey);
  }

  try {
    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers,
      body: JSON.stringify({
        from: sender,
        to: [profile.email],
        reply_to: inquiry.email,
        subject: "Portfolio inquiry · " + inquiry.type,
        text: inquiryText(inquiry),
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (delivery.ok) return NextResponse.json({ accepted: true });
  } catch {
    // The visitor can retry the same message after a provider timeout.
  }
  return NextResponse.json({ error: "The email service could not send your message. Please try again." }, { status: 502 });
}
