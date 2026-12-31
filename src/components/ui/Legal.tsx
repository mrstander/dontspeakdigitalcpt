import { DraftNote } from "./DraftNote";
import { PageHero } from "./PageHero";

export const Blank = ({ value, label }: { value: string | null; label: string }) => (value ? <>{value}</> : <mark className="rounded bg-gold-soft px-1.5 text-ink">[{label} to be added]</mark>);

export function Legal({ title, sections }: { title: string; sections: [string, React.ReactNode][] }) {
  return (
    <>
      <PageHero title={title} />
      <div className="wrap max-w-[44rem] py-14 md:py-20">
        <DraftNote>This wording is a starting point and should be reviewed by a South African legal professional before launch.</DraftNote>
        {sections.map(([h, body]) => (
          <section key={h} className="mt-10"><h2 className="text-2xl tracking-tight">{h}</h2><div className="mt-3 space-y-4 text-lead [&_a]:underline">{body}</div></section>
        ))}
      </div>
    </>
  );
}
