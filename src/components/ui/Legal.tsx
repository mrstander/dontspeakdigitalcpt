import { PageHero } from "./PageHero";

export function Legal({ title, sections }: { title: string; sections: [string, React.ReactNode][] }) {
  return (
    <>
      <PageHero title={title} />
      <div className="wrap max-w-[44rem] py-14 md:py-20">
        {sections.map(([h, body]) => (
          <section key={h} className="mt-10 first:mt-0"><h2 className="text-2xl tracking-tight">{h}</h2><div className="mt-3 space-y-4 text-lead [&_a]:underline">{body}</div></section>
        ))}
      </div>
    </>
  );
}
