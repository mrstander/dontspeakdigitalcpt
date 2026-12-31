import { services } from "@/content/services";

export const serviceOptions = [...services.map((s) => ({ value: s.slug, label: s.name })), { value: "not-sure", label: "I’m not sure yet" }];

// Assumed ranges: adjust them to match how you price.
export const budgetOptions = [
  { value: "under-15k", label: "Under R15 000" },
  { value: "15k-50k", label: "R15 000 to R50 000" },
  { value: "50k-150k", label: "R50 000 to R150 000" },
  { value: "over-150k", label: "Over R150 000" },
  { value: "monthly", label: "Ongoing monthly support" },
  { value: "not-sure", label: "I’m not sure yet" },
];

export const fields = ["name", "email", "company", "website", "service", "budget", "message"] as const;
export type Field = (typeof fields)[number];
export type Enquiry = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;
export type EnquiryState = { status: "idle" | "invalid" | "sent" | "failed"; errors?: Errors; values?: Enquiry };

export const readEnquiry = (data: FormData) => Object.fromEntries(fields.map((f) => [f, String(data.get(f) ?? "").trim()])) as Enquiry;

/** Runs in the browser for quick feedback, and again on the server. */
export function validate(e: Enquiry): Errors {
  const errors: Errors = {};
  if (!e.name) errors.name = "Enter your name.";
  else if (e.name.length > 100) errors.name = "Keep your name under 100 characters.";
  if (!e.email) errors.email = "Enter your email address.";
  else if (e.email.length > 200 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(e.email)) errors.email = "Enter an email address like name@company.co.za.";
  if (e.company.length > 150) errors.company = "Keep the company name under 150 characters.";
  if (e.website && (e.website.length > 300 || !/^(https?:\/\/)?[^\s./]+(\.[^\s./]+)+(\/\S*)?$/i.test(e.website))) errors.website = "Enter a website like www.company.co.za, or leave this empty.";
  if (!serviceOptions.some((o) => o.value === e.service)) errors.service = "Choose a service. “I’m not sure yet” is fine.";
  if (e.budget && !budgetOptions.some((o) => o.value === e.budget)) errors.budget = "Choose a budget from the list.";
  if (!e.message) errors.message = "Tell us a little about what you need.";
  else if (e.message.length > 5000) errors.message = "Keep your message under 5 000 characters.";
  return errors;
}
