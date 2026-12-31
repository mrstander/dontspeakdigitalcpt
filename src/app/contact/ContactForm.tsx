"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import { budgetOptions, readEnquiry, serviceOptions, validate, type EnquiryState, type Errors, type Field } from "@/lib/enquiry";
import { buttonClass } from "@/components/ui/Button";
import { sendEnquiry } from "./actions";

const labels: Record<Field, string> = { name: "Name", email: "Email", company: "Company name", website: "Website URL", service: "Service required", budget: "Project budget", message: "Message" };
const required: Field[] = ["name", "email", "service", "message"];
const input = "mt-2 block w-full rounded-xl border border-ink/45 bg-white px-4 py-3 text-base min-h-13 focus-visible:outline-ink aria-invalid:border-2 aria-invalid:border-error";

export function ContactForm({ service }: { service: string }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<Errors | null>(null);
  const summary = useRef<HTMLDivElement>(null);
  const errors = clientErrors ?? state.errors ?? {};
  const invalid = (Object.keys(labels) as Field[]).filter((f) => errors[f]);

  useEffect(() => {
    if (state.status !== "idle" || clientErrors) summary.current?.focus();
  }, [state, clientErrors]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // keeps what was typed if something goes wrong
    if (pending) return;
    const data = new FormData(e.currentTarget);
    const found = validate(readEnquiry(data));
    if (Object.keys(found).length) return setClientErrors(found);
    setClientErrors(null);
    startTransition(() => action(data));
  }

  if (state.status === "sent")
    return (
      <div ref={summary} tabIndex={-1} role="status" className="rounded-card bg-gold-soft p-8 outline-none md:p-12">
        <h2 className="text-title">Thanks, your message has been sent.</h2>
        <p className="mt-4 text-lead">We’ll read it properly and reply to the email address you gave us.</p>
      </div>
    );

  const props = (f: Field) => ({
    id: f,
    name: f,
    defaultValue: state.values?.[f] ?? (f === "service" ? service : ""),
    required: required.includes(f),
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `${f}-error` : undefined,
    className: input,
  });
  const field = (f: Field, control: React.ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={f} className="font-semibold">{labels[f]}{!required.includes(f) && <span className="font-normal text-muted"> (optional)</span>}</label>
      {control}
      {errors[f] && <p id={`${f}-error`} className="mt-2 font-semibold text-error">{errors[f]}</p>}
    </div>
  );
  const options = (list: { value: string; label: string }[]) => [<option key="" value="">Choose one</option>, ...list.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)];

  return (
    <form action={action} onSubmit={onSubmit} noValidate className="rounded-card bg-white p-6 md:p-10">
      <h2 className="text-3xl tracking-tight">Send us a message</h2>
      {invalid.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="mt-6 rounded-xl border-2 border-error p-5 outline-none">
          <p className="font-bold">Please check {invalid.length === 1 ? "this field" : "these fields"}:</p>
          <ul className="mt-2 space-y-1">{invalid.map((f) => <li key={f}><a href={`#${f}`} onClick={(e) => { e.preventDefault(); document.getElementById(f)?.focus(); }} className="text-error underline">{errors[f]}</a></li>)}</ul>
        </div>
      )}
      {!invalid.length && state.status === "failed" && !pending && (
        <div ref={summary} tabIndex={-1} role="alert" className="mt-6 rounded-xl border-2 border-error p-5 outline-none">
          <p className="font-bold">Your message wasn’t sent.</p>
          <p className="mt-1">The form isn’t working right now. What you typed is still here. Please email <a className="font-semibold break-all underline" href={`mailto:${site.email}`}>{site.email}</a> or call <a className="font-semibold whitespace-nowrap underline" href={site.phoneHref}>{site.phone}</a>.</p>
        </div>
      )}
      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        {field("name", <input {...props("name")} autoComplete="name" />)}
        {field("email", <input {...props("email")} type="email" autoComplete="email" />)}
        {field("company", <input {...props("company")} autoComplete="organization" />)}
        {field("website", <input {...props("website")} inputMode="url" autoComplete="url" autoCapitalize="none" />)}
        {field("service", <select {...props("service")}>{options(serviceOptions)}</select>)}
        {field("budget", <select {...props("budget")}>{options(budgetOptions)}</select>)}
        {field("message", <textarea {...props("message")} rows={6} />, true)}
      </div>
      <div hidden><label>Leave this empty<input name="fax_number" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="mt-6 text-muted">We use these details only to reply to your enquiry. We don’t sell them or add you to a mailing list. Read our <Link href="/privacy" className="text-ink underline">privacy policy</Link>.</p>
      <button type="submit" aria-disabled={pending} className={`${buttonClass()} mt-7 w-full sm:w-auto`}>{pending ? "Sending…" : "Send message"}</button>
    </form>
  );
}
