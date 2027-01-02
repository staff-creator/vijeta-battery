import { body, h2 } from "@/components/page/kit";

const series = [
  { name: "Gold", metal: "metal-gold", months: 36, copy: "For heavier use." },
  { name: "Silver", metal: "metal-silver", months: 24, copy: "For everyday driving, at a lower price." },
];

/** The two vehicle battery series, side by side. The same on every page that shows them. */
export function GoldSilver() {
  return (
    <section id="series" className="section-y bg-mist">
      <div className="container-x">
        <h2 className={h2}>Gold or Silver</h2>
        <p className={`mt-4 max-w-[34rem] ${body}`}>Vehicle batteries come in two series. Both are tested the same way.</p>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-5">
          {series.map((item) => (
            <li key={item.name} className={`${item.metal} flex items-center justify-between gap-4 rounded-[16px] p-5 text-[#081a44] sm:p-7`}>
              <span>
                <span className="block font-display text-[2rem] font-bold leading-none lg:text-[2.5rem]">{item.name}</span>
                <span className="mt-2 block text-[1.0625rem] font-medium leading-snug">{item.copy}</span>
              </span>
              <span className="shrink-0 text-right font-display font-bold leading-none">
                <span className="block text-[3.5rem] leading-[0.85] lg:text-[5rem]">{item.months}</span>
                <span className="mt-1.5 block text-[1.0625rem]">months warranty</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
