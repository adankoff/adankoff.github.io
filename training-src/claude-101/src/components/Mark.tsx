/** Original hand-drawn style asterisk mark (six slightly uneven strokes). Not the Claude logo. */
export function Mark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="var(--accent)"
      strokeWidth={3}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M16 4.5c.4 3.8.2 7.6-.3 11.3M16.2 27.5c-.3-3.6-.4-7.3-.1-11M5 11.2c3.6 1.5 7.3 3 10.9 4.7M27.2 20.6c-3.7-1.3-7.4-2.8-11-4.6M7.4 24.6c2.7-2.9 5.6-5.7 8.7-8.3M25 7.6c-2.8 2.7-5.8 5.4-8.9 8.1" />
    </svg>
  );
}
