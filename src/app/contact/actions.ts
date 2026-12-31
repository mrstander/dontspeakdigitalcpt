"use server";

import { Resend } from "resend";
import { budgetOptions, readEnquiry, serviceOptions, validate, type EnquiryState } from "@/lib/enquiry";

export async function sendEnquiry(_: EnquiryState, data: FormData): Promise<EnquiryState> {
  const values = readEnquiry(data);
  const errors = validate(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  // Hidden field that people never see. Automated spam tends to fill it in.
  if (data.get("fax_number")) return { status: "failed", values };

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM) {
    console.error("Contact form is not configured. Set RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM.");
    return { status: "failed", values };
  }

  const label = (options: { value: string; label: string }[], value: string) => options.find((o) => o.value === value)?.label ?? "Not given";
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: ENQUIRY_FROM,
      to: ENQUIRY_TO,
      replyTo: values.email,
      subject: `Website enquiry from ${values.name.replace(/\s+/g, " ")}`,
      text: [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Company: ${values.company || "Not given"}`,
        `Website: ${values.website || "Not given"}`,
        `Service: ${label(serviceOptions, values.service)}`,
        `Budget: ${label(budgetOptions, values.budget)}`,
        "",
        values.message,
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    return { status: "sent" };
  } catch (error) {
    console.error("Contact form email failed:", error instanceof Error ? error.message : "unknown error");
    return { status: "failed", values };
  }
}
