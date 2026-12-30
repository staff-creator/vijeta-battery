import type { ReactNode } from "react";

/** Every home section opens the same way: heading and one line under it, both centred. */
export function SectionHead({ title, children, light = false }: { title: string; children?: ReactNode; light?: boolean }) {
  return (
    <div className="container-x text-center">
      <h2 className="mx-auto max-w-[18ch] text-[clamp(2.375rem,5vw,4.25rem)] leading-[0.98]">{title}</h2>
      {children && (
        <p className={`mx-auto mt-4 max-w-[36rem] text-balance text-[1.125rem] leading-snug lg:text-[1.3125rem] ${light ? "text-white/90" : "text-ink/75"}`}>{children}</p>
      )}
    </div>
  );
}
