type Props = {
  index?: string;
  text: string;
  light?: boolean;
  className?: string;
};

export function SectionLabel({ index, text, light = false, className = "" }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className={`h-2 w-2 ${light ? "bg-white" : "bg-royal"}`} />
      {index && (
        <span className={`eyebrow ${light ? "text-white/45" : "text-ink/40"}`}>{index}</span>
      )}
      <span className={`eyebrow ${light ? "text-white/75" : "text-ink/60"}`}>{text}</span>
    </div>
  );
}
