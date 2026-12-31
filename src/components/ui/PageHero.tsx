export function PageHero({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="bg-ink text-white">
      <div className="wrap pt-14 pb-16 md:pt-24 md:pb-24">
        <h1 className="rise max-w-4xl text-display">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lead text-fog">{lead}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
