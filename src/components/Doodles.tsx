// Hand-drawn style decorative SVGs for the "midnight wizard" theme. Purely visual.

type P = { className?: string; style?: React.CSSProperties };

export function Star({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} style={style}>
      <path
        d="M12.3 2.2l2.6 6.1 6.5.5-5 4.3 1.6 6.6-5.8-3.6-5.6 3.7 1.4-6.5-5.1-4.2 6.6-.6z"
        fill="var(--star)"
        stroke="oklch(0.25 0.03 60)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WizardHat({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className} style={style}>
      {/* brim */}
      <path
        d="M5 50c7-5 47-6 55-1 1 3-9 6-27 6S4 53 5 50z"
        fill="oklch(0.48 0.08 245)"
        stroke="oklch(0.15 0.02 245)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* cone, slightly crooked */}
      <path
        d="M33 4c-3 9-12 30-17 45 10 3 22 3 32 0-4-12-9-26-11-33-1-4-2-8-4-12z"
        fill="var(--wizard)"
        stroke="oklch(0.15 0.02 245)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M28 28l1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.6 1.6.7-3-2.3-2 3-.3z" fill="var(--star)" />
      <path
        d="M36 40l1 2 2.2.2-1.7 1.5.5 2.2-2-1.2-1.9 1.2.5-2.2-1.7-1.5 2.2-.2z"
        fill="var(--star)"
      />
      <path
        d="M33 14l.8 1.6 1.7.2-1.3 1.1.4 1.7-1.6-.9-1.5.9.4-1.7-1.3-1.1 1.7-.2z"
        fill="var(--star)"
      />
    </svg>
  );
}

export function Skateboard({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 120 48" aria-hidden="true" className={className} style={style}>
      <path
        d="M8 14c4-6 98-8 104-1 3 4 0 9-6 10-20 3-70 4-92 1-7-1-9-6-6-10z"
        fill="var(--primary)"
        stroke="oklch(0.15 0.02 30)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="26" y="23" width="12" height="6" rx="1" fill="oklch(0.3 0.02 60)" />
      <rect x="82" y="23" width="12" height="6" rx="1" fill="oklch(0.3 0.02 60)" />
      {[28, 40, 80, 92].map((cx) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="36"
            r="7"
            fill="oklch(0.78 0.14 75)"
            stroke="oklch(0.2 0.03 60)"
            strokeWidth="2"
          />
          <circle cx={cx} cy="36" r="2.2" fill="oklch(0.45 0.08 60)" />
        </g>
      ))}
    </svg>
  );
}

const sky: { top: string; left: string; size: number; delay: number }[] = [
  { top: "12%", left: "8%", size: 18, delay: 0 },
  { top: "22%", left: "88%", size: 22, delay: 0.8 },
  { top: "58%", left: "4%", size: 12, delay: 1.6 },
  { top: "70%", left: "93%", size: 14, delay: 0.4 },
  { top: "8%", left: "70%", size: 10, delay: 2.1 },
  { top: "40%", left: "16%", size: 9, delay: 1.1 },
];

export function StarField({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {sky.map((s, i) => (
        <Star
          key={i}
          className="animate-twinkle absolute"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
