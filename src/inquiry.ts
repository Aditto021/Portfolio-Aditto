export const inquiryTypes = ["Web application", "Mobile application", "Interactive website", "AI or robotics prototype", "Something else"];
export const budgetRanges = ["Still deciding", "Under USD 1,000", "USD 1,000–3,000", "USD 3,000–8,000", "USD 8,000+"];

export type Inquiry = { name: string; email: string; type: string; budget: string; message: string; company: string };
const fields = ["name", "email", "type", "budget", "message", "company"] as const;

export function readInquiry(value: unknown): Inquiry | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  if (!fields.every((field) => typeof data[field] === "string")) return null;
  const inquiry = Object.fromEntries(fields.map((field) => [field, (data[field] as string).trim()])) as Inquiry;
  if (inquiry.name.length < 2 || inquiry.name.length > 80) return null;
  if (inquiry.email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) return null;
  if (!inquiryTypes.includes(inquiry.type) || !budgetRanges.includes(inquiry.budget)) return null;
  if (inquiry.message.length < 15 || inquiry.message.length > 1200) return null;
  return inquiry;
}

export function inquiryText(inquiry: Inquiry) {
  return ["Name: " + inquiry.name, "Email: " + inquiry.email, "Project: " + inquiry.type, "Budget: " + inquiry.budget, "", inquiry.message].join("\n");
}

export function emailDraft(email: string, inquiry: Inquiry) {
  return "mailto:" + email + "?subject=" + encodeURIComponent("Portfolio inquiry · " + inquiry.type) + "&body=" + encodeURIComponent(inquiryText(inquiry));
}
