import { approach } from "@/content/site";

export function Approach() {
  return (
    <section className="band bg-white">
      <div className="wrap">
        <h2 className="max-w-2xl text-title">Our approach</h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((s) => (
            <li key={s.step} className="reveal border-t-2 border-ink pt-5">
              <span className="text-4xl font-bold tracking-tight text-bronze">{s.step}</span>
              <h3 className="mt-6 text-2xl tracking-tight">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
