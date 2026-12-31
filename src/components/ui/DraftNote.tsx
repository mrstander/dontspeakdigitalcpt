export function DraftNote({ children }: { children: React.ReactNode }) {
  return <p className="rounded-xl border border-dashed border-ink/50 bg-white px-5 py-4 text-ink"><strong>Draft.</strong> {children}</p>;
}
export const DraftTag = () => <span className="rounded-full border border-dashed border-ink/60 px-3 py-0.5 text-sm font-semibold">Draft</span>;
