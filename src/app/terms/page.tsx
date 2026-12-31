import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Blank, Legal } from "@/components/ui/Legal";

export const metadata = pageMeta({ title: "Website Terms", description: "The terms that apply when you use the Don’t Speak Digital website.", path: "/terms" });

export default function Terms() {
  return (
    <Legal
      title="Website terms"
      sections={[
        ["About these terms", <p key="1">These terms apply to your use of this website, operated by <Blank value={site.legalName} label="Registered business name" /> (registration number <Blank value={site.registrationNumber} label="Registration number" />), trading as {site.name}. Client projects are covered by a separate written agreement.</p>],
        ["Information on this website", <p key="1">Our articles and service descriptions are general information. They aren’t a quote or advice for your specific business. We try to keep everything accurate and current, but we can’t promise it always will be.</p>],
        ["Names and trademarks", <p key="1">Company names, product names and trademarks belong to their owners. References to our founder’s previous employers describe work history only. They don’t suggest endorsement, partnership or a client relationship.</p>],
        ["Our content", <p key="1">Unless we say otherwise, the text, design and branding on this website belong to {site.name}. Please ask before reusing them.</p>],
        ["Other websites", <p key="1">We link to websites we don’t control, and we aren’t responsible for their content or privacy practices.</p>],
        ["Governing law", <p key="1">These terms are governed by the laws of the Republic of South Africa.</p>],
        ["Contact", <p key="1">Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>],
      ]}
    />
  );
}
