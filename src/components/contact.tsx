"use client";

import { useRef, useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { budgetRanges, inquiryTypes, readInquiry } from "@/inquiry";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [delivered, setDelivered] = useState(false);
  const attempt = useRef<{ payload: string; key: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const inquiry = readInquiry(Object.fromEntries(new FormData(form)));
    setMessage("");
    setDelivered(false);
    if (!inquiry || inquiry.company) {
      setMessage("Check your email and write at least 15 characters about the project.");
      return;
    }

    setPending(true);
    try {
      const payload = JSON.stringify(inquiry);
      if (attempt.current?.payload !== payload) attempt.current = { payload, key: crypto.randomUUID() };
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body: payload,
      });
      const body = await response.json().catch(() => null);
      if (!response.ok || body?.accepted !== true) {
        setMessage(body?.error || "The email could not be sent. Please try again.");
        return;
      }
      attempt.current = null;
      setDelivered(true);
      setMessage("Thanks, your email was sent.");
      // Keep any edits the visitor made while the request was in flight.
      if (payload === JSON.stringify(readInquiry(Object.fromEntries(new FormData(form))))) form.reset();
    } catch {
      setMessage("The connection was interrupted. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="contact-form">
      <div className="form-grid">
        <label>Your name <input name="name" autoComplete="name" placeholder="Name" required minLength={2} maxLength={80} /></label>
        <label>Your email <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={180} /></label>
        <label>Project type <select name="type" defaultValue="" required><option value="" disabled>Select a project type</option>{inquiryTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
        <label>Budget range <select name="budget" defaultValue="" required><option value="" disabled>Select a budget range</option>{budgetRanges.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
      </div>
      <label>Tell me about your project <textarea name="message" placeholder="What are you building, and where could I help?" rows={4} minLength={15} maxLength={1200} required /></label>
      <div className="form-trap" aria-hidden="true"><label>Leave empty <input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" className="button button-accent" disabled={pending}>
        {pending ? "Sending…" : "Send email"} <Send size={17} />
      </button>
      <p className={"form-status" + (delivered ? " delivered" : "")} aria-live="polite">{delivered && <Check size={16} />}{message}</p>
    </form>
  );
}
