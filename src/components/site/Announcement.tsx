/** The strip above the navbar: one centred line, turning over every few seconds (CSS only). */
const lines = ["We deliver across India", "Made at our own factory in Indore", "Up to 36 months of warranty"];

export function Announcement() {
  return (
    <div className="announce h-8 bg-royal text-white xl:h-9">
      <ul className="relative h-full text-center text-[0.9375rem] font-semibold xl:text-[1rem]">
        {lines.map((line) => (
          <li key={line} className="absolute inset-0 grid place-items-center">
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}
