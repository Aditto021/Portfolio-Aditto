"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { BrandIcon } from "./brand";
import { profile } from "@/content";
import { budgetRanges, emailDraft, inquiryText, inquiryTypes, readInquiry, type Inquiry } from "@/inquiry";

export function ContactForm({ direct }: { direct: boolean }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [delivered, setDelivered] = useState(false);
  const [prepared, setPrepared] = useState<Inquiry | null>(null);
  const [copied, setCopied] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const inquiry = readInquiry(Object.fromEntries(new FormData(event.currentTarget)));
    setMessage("");
    setDelivered(false);
    setCopied(false);
    setPrepared(null);
    if (!inquiry || inquiry.company) {
      setMessage("Check your email and write at least 15 characters about the project.");
      return;
    }

    if (!direct) {
      setPrepared(inquiry);
      setMessage("Your draft is ready. Open it in your email app or copy the message.");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(inquiry),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setPrepared(inquiry);
        setMessage(body?.error || "Direct delivery is unavailable. You can still use the email draft.");
        return;
      }
      setDelivered(true);
      setMessage("Your inquiry was accepted by the email service.");
    } catch {
      setPrepared(inquiry);
      setMessage("The connection was interrupted. You can still use the email draft.");
    } finally {
      setPending(false);
    }
  }

  async function copyDraft(inquiry: Inquiry) {
    try {
      await navigator.clipboard.writeText(inquiryText(inquiry));
      setCopied(true);
    } catch {
      setMessage("Copying is unavailable here. Open the draft in your email app.");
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
        {pending ? "Sending…" : direct ? "Send inquiry" : "Prepare email inquiry"} <ArrowRight size={18} />
      </button>
      <p className={"form-status" + (delivered ? " delivered" : "")} aria-live="polite">{delivered && <Check size={16} />}{message}</p>
      {prepared && <div className="draft-actions">
        <a className="button button-quiet" href={emailDraft(profile.email, prepared)}><Mail size={16} /> Open email draft <ArrowUpRight size={16} /></a>
        <a className="button button-quiet" href={"https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(profile.email) + "&su=" + encodeURIComponent("Portfolio inquiry · " + prepared.type) + "&body=" + encodeURIComponent(inquiryText(prepared))}
          target="_blank" rel="noreferrer"><BrandIcon name="gmail" size={16} /> Open in Gmail <ArrowUpRight size={16} /></a>
        <button type="button" className="button button-quiet" onClick={() => copyDraft(prepared)}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Copied" : "Copy message"}</button>
      </div>}
    </form>
  );
}
