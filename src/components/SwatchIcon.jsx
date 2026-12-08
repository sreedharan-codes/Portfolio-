export default function SwatchIcon({ className = '' }) {
  return (
    <svg
      className={`swatch-beast-svg ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Spiky hand-drawn mane */}
      <path
        d="M50 5 L58 17 L72 10 L74 24 L89 23 L84 37 L96 44 L86 55 L95 67 L81 72 L83 87 L69 83 L63 96 L50 87 L37 96 L31 83 L17 87 L19 72 L5 67 L14 55 L4 44 L16 37 L11 23 L26 24 L28 10 L42 17 Z"
        fill="var(--bg)"
        stroke="var(--bg)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Inner face */}
      <circle cx="50" cy="51" r="26" fill="var(--fg)" stroke="var(--bg)" strokeWidth="4" />
      {/* Ears */}
      <circle cx="31" cy="31" r="6.5" fill="var(--fg)" stroke="var(--bg)" strokeWidth="3.5" />
      <circle cx="69" cy="31" r="6.5" fill="var(--fg)" stroke="var(--bg)" strokeWidth="3.5" />
      {/* Eyes */}
      <ellipse cx="40.5" cy="46" rx="4" ry="5" fill="var(--bg)" />
      <ellipse cx="59.5" cy="46" rx="4" ry="5" fill="var(--bg)" />
      <circle cx="41.5" cy="44.5" r="1.4" fill="var(--fg)" />
      <circle cx="60.5" cy="44.5" r="1.4" fill="var(--fg)" />
      {/* Snout & nose */}
      <path
        d="M44 55 L56 55 L50 61 Z"
        fill="var(--bg)"
        stroke="var(--bg)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Mouth & fangs */}
      <path
        d="M38 64 Q44 70 50 63 Q56 70 62 64"
        stroke="var(--bg)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M41 65 L43 70 L45.5 65.5" fill="var(--bg)" />
      <path d="M54.5 65.5 L57 70 L59 65" fill="var(--bg)" />
    </svg>
  );
}
