import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Page not found | Don’t Speak Digital" };

export default function NotFound() {
  return (
    <PageHero title="We can’t find that page." lead="It may have moved when we rebuilt the website. Try one of these instead.">
      <div className="flex flex-wrap gap-3"><Button href="/">Go to the homepage</Button><Button href="/contact" variant="outline">Contact us</Button></div>
    </PageHero>
  );
}
