/** Speech bubble holding the four cells of the battery in the Vijeta logo. */
export function ChatMark({ className = "h-8 w-8", cellClassName }: { className?: string; cellClassName?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M6 4.5h20a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H15.5L9 29v-5.5H6a3 3 0 0 1-3-3v-13a3 3 0 0 1 3-3Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      {[7.6, 12, 16.4, 20.8].map((x) => (
        <rect key={x} x={x} y="9.5" width="3" height="9" rx="0.8" fill="currentColor" className={cellClassName} />
      ))}
    </svg>
  );
}
