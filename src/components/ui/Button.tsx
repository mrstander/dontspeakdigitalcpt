import Link from "next/link";
import { ArrowRight } from "lucide-react";

const styles = {
  gold: "bg-gold text-ink hover:bg-gold-bright",
  ink: "bg-ink text-white hover:bg-ink-2",
  outline: "border border-white/60 text-white hover:bg-white hover:text-ink",
};

export const buttonClass = (variant: keyof typeof styles = "gold") =>
  `group inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 py-3 text-center font-semibold transition-colors ${styles[variant]}`;

export function Button({ href, variant = "gold", children }: { href: string; variant?: keyof typeof styles; children: React.ReactNode }) {
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
      <ArrowRight aria-hidden size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
