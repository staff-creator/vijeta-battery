const items = [
  "Cars & SUVs",
  "Tractors",
  "Trucks & buses",
  "Auto rickshaws",
  "Industrial backup",
  "Solar storage",
  "Chargers",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-8 eyebrow text-white/75">
            {item}
          </span>
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-royal" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-label="Applications" className="marquee bg-navy py-3.5">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
