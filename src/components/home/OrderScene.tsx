import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Scene } from "./Scene";

/**
 * Where R1 000 goes. The amounts match the article on sales and profitability, and each slice of
 * the parcel is drawn to scale, so changing an amount means redrawing the artwork.
 * "y" is the slice's vertical centre in the artwork, in percent.
 */
const slices = [
  { id: "vat", label: "VAT", amount: "R130", y: 25 },
  { id: "product", label: "Product cost", amount: "R450", y: 39 },
  { id: "delivery", label: "Delivery", amount: "R80", y: 51.8 },
  { id: "fees", label: "Payment fees", amount: "R25", y: 54.3 },
  { id: "ads", label: "Advertising", amount: "R120", y: 57.8 },
  { id: "left", label: "What’s left", amount: "R195", y: 65.3 },
];

export function OrderScene() {
  return (
    <Scene label="What’s left of a R1 000 order" className="order">
      <h2 className="order-title wrap"><span>Sell more.</span> <span>Keep more.</span></h2>
      <div className="order-parcel">
        {[...slices].reverse().map((s) => {
          const n = slices.indexOf(s);
          return <Image key={s.id} src={`/images/scenes/slice-${s.id}.webp`} alt="" width={1200} height={1300} loading="eager" fetchPriority="low" sizes="(max-width: 767px) 80vw, 50vh" className="order-slice" style={{ "--n": n - 2.5 } as React.CSSProperties} />;
        })}
        <dl>
          {slices.map((s, n) => (
            <div key={s.id} className={`order-label ${s.id === "left" ? "order-left" : ""}`} style={{ "--n": n - 2.5, "--k": n, top: `${s.y}%` } as React.CSSProperties}>
              <dt>{s.label}</dt><dd>{s.amount}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="order-note">
        <p className="text-[clamp(1.6rem,2.7vw,2.6rem)] leading-[1.1] font-bold tracking-[-0.03em]">Inside a R1&nbsp;000 order</p>
        <p className="mt-3 text-muted">The sale is the part everyone sees. We help you look after what’s left, before salaries, rent and returns.</p>
        <p className="mt-2 text-sm text-muted lg:mt-3">Illustrative amounts for a VAT-registered store.</p>
        <div className="mt-6 hidden lg:block"><Button href="/services#reporting">Get clearer reporting</Button></div>
      </div>
    </Scene>
  );
}
