import { Button } from "./Button";
import { Bubble } from "./Bubble";

export function FinalCta({
  title = "Let’s Build Something That Works.",
  text = "Whether you’re launching your first website or looking to take your eCommerce business further, we’re ready to help.",
  cta = "Start a Conversation",
  href = "/contact",
}) {
  return (
    <section className="bg-ink pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="wrap">
        <Bubble tone="gold" className="reveal p-8 md:p-16 lg:flex lg:items-end lg:justify-between lg:gap-16">
          <div>
            <h2 className="max-w-2xl text-title md:text-display">{title}</h2>
            <p className="mt-5 max-w-xl text-lead">{text}</p>
          </div>
          <div className="mt-8 shrink-0 lg:mt-0"><Button href={href} variant="ink">{cta}</Button></div>
        </Bubble>
      </div>
    </section>
  );
}
