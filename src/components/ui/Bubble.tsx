const tones = { white: "bg-white text-ink", ink: "bg-ink text-white", gold: "bg-gold text-ink", coal: "bg-ink-2 text-white", paper: "bg-paper text-ink" };
const fills = { white: "fill-white", ink: "fill-ink", gold: "fill-gold", coal: "fill-ink-2", paper: "fill-paper" };

/** The brand shape: a speech bubble, borrowed from the hand-drawn logo. */
export function Bubble({ tone = "white", tail = "left", className = "", children }: { tone?: keyof typeof tones; tail?: "left" | "right"; className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative rounded-[2rem] ${tones[tone]} ${className}`}>
      {children}
      <svg aria-hidden viewBox="0 0 44 34" className={`absolute top-[calc(100%-1px)] h-8 w-11 ${fills[tone]} ${tail === "left" ? "left-10" : "right-10 -scale-x-100"}`}>
        <path d="M4 0h38C36 15 22 28 3 34 10 24 11 12 4 0Z" />
      </svg>
    </div>
  );
}
