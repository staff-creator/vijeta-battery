import { whatsappLink } from "@/components/home/whatsapp";
import { textLink } from "./kit";

const heads = ["Type", "Capacity (Ah)", "Charging start / finish (A)", "First charge (Ah)", "Weight dry / filled (kg)", "Acid (litres)", "L x W x H (mm)"];

/** Every size of a cell. Rows arrive in the order of the product sheet; phones get one line per size that opens. */
export function SizeTable({ rows, name }: { rows: readonly (readonly string[])[]; name: string }) {
  const sizes = rows.map((row) => [row[0], row[1], `${row[2]} / ${row[3]}`, row[4], `${row[5]} / ${row[6]}`, row[7], `${row[8]} x ${row[9]} x ${row[10]}`]);
  return (
    <>
      <div className="mt-6 overflow-hidden rounded-[12px] bg-paper sm:hidden">
        {sizes.map((size, at) => (
          <details key={size[0]} name="sizes" open={at === 0} className="group border-t border-ink/20 first:border-0">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 [&::-webkit-details-marker]:hidden">
              <span className="text-[1.125rem] font-semibold">{size[0]}</span>
              <span className="ml-auto font-display text-[1.5rem] font-bold">{size[1]} Ah</span>
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 fill-none stroke-royal stroke-2">
                <path d="M1 8h14" />
                <path d="M8 1v14" className="group-open:hidden" />
              </svg>
            </summary>
            <dl className="px-4 pb-1">
              {size.slice(2).map((value, index) => (
                <div key={heads[index + 2]} className="flex justify-between gap-4 py-1.5 text-[1.0625rem]">
                  <dt className="text-ink/75">{heads[index + 2]}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <a href={whatsappLink(`Hi Vijeta Batteries, please send me a price for ${name}, ${size[0]} (${size[1]} Ah). We need `)} target="_blank" rel="noopener noreferrer" className={`${textLink} mx-4 mb-3 text-royal`}>
              Ask for a price
            </a>
          </details>
        ))}
      </div>
      <div className="mt-8 hidden overflow-x-auto rounded-[12px] border border-ink/15 bg-paper sm:block">
        <table className="w-full border-collapse text-left text-[1.0625rem]">
          <caption className="sr-only">{name} sizes</caption>
          <thead>
            <tr className="bg-fill text-white">
              {heads.map((head) => (
                <th key={head} scope="col" className="px-4 py-3.5 align-bottom font-semibold leading-tight">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizes.map((size, at) => (
              <tr key={size[0]} className={at % 2 ? "bg-mist" : ""}>
                {size.map((value, index) =>
                  index ? (
                    <td key={index} className="px-4 py-3">{value}</td>
                  ) : (
                    <th key={index} scope="row" className="whitespace-nowrap px-4 py-3 font-semibold">{value}</th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-[46rem] text-[1.0625rem] text-ink/75">
        Capacity is at the 10-hour rate, down to 1.80 V a cell. Weights can vary by 5% and sizes by 5 mm. Acid is 1.230 specific gravity.
      </p>
    </>
  );
}
