import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Blank, Legal } from "@/components/ui/Legal";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Don’t Speak Digital collects, uses and protects personal information, in line with POPIA.", path: "/privacy" });

export default function Privacy() {
  return (
    <Legal
      title="Privacy policy"
      sections={[
        ["Who we are", <p key="1">This website is operated by <Blank value={site.legalName} label="Registered business name" />, trading as {site.name}. Our Information Officer is <Blank value={site.informationOfficer} label="Information Officer" />. You can reach us at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>],
        ["What we collect", <p key="1">When you use the contact form, we collect your name, email address and message, the service you’re interested in and, if you choose to give them, your company name, website and budget. Our hosting provider may also process technical information, such as your IP address, to deliver and secure the website.</p>],
        ["Why we collect it", <p key="1">We use your details to reply to your enquiry and, if you ask for one, to prepare a proposal. We don’t sell your information or add you to a mailing list without your permission.</p>],
        ["Who processes it", <p key="1">We use service providers to host this website and deliver form messages by email. Contact form messages are sent using Resend. Some providers may process information outside South Africa. When that happens, we aim to use providers that protect it appropriately, as the Protection of Personal Information Act (POPIA) requires.</p>],
        ["How long we keep it", <p key="1">We keep enquiries only for as long as we need them to respond, work with you or meet a legal obligation.</p>],
        ["Cookies", <p key="1">This website doesn’t set advertising or analytics cookies. If that changes, we’ll update this policy and ask for consent where it’s needed.</p>],
        ["Your rights", <p key="1">You can ask to see, correct or delete the personal information we hold about you, or object to how we use it. Email us and we’ll help. You may also lodge a complaint with the Information Regulator of South Africa at <a href="https://inforegulator.org.za" rel="noopener noreferrer">inforegulator.org.za</a>.</p>],
      ]}
    />
  );
}
