import VantaFogBackdrop from './VantaFogBackdrop';

export default function Backdrop({ showHeroAccent = false }) {
  return (
    <div className="page-backdrop" aria-hidden="true">
      <VantaFogBackdrop />
      {/* Full-bleed organic ink-speckle texture (opacity 0.24) */}
      <svg
        className="backdrop-grain"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="juicy-speckle"
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="18" cy="24" r="1.3" fill="currentColor" opacity="0.55" />
            <circle cx="64" cy="14" r="0.9" fill="currentColor" opacity="0.4" />
            <circle cx="112" cy="42" r="1.6" fill="currentColor" opacity="0.65" />
            <circle cx="164" cy="19" r="1.1" fill="currentColor" opacity="0.45" />
            <circle cx="218" cy="36" r="1.4" fill="currentColor" opacity="0.5" />
            <circle cx="34" cy="78" r="1.8" fill="currentColor" opacity="0.6" />
            <circle cx="92" cy="96" r="1.0" fill="currentColor" opacity="0.35" />
            <circle cx="146" cy="84" r="1.5" fill="currentColor" opacity="0.55" />
            <circle cx="196" cy="72" r="0.8" fill="currentColor" opacity="0.45" />
            <circle cx="228" cy="108" r="1.3" fill="currentColor" opacity="0.6" />
            <circle cx="14" cy="138" r="1.1" fill="currentColor" opacity="0.5" />
            <circle cx="58" cy="152" r="1.7" fill="currentColor" opacity="0.65" />
            <circle cx="104" cy="134" r="0.9" fill="currentColor" opacity="0.4" />
            <circle cx="158" cy="164" r="1.2" fill="currentColor" opacity="0.5" />
            <circle cx="206" cy="146" r="1.6" fill="currentColor" opacity="0.55" />
            <circle cx="28" cy="198" r="1.4" fill="currentColor" opacity="0.6" />
            <circle cx="82" cy="216" r="1.1" fill="currentColor" opacity="0.45" />
            <circle cx="132" cy="192" r="1.8" fill="currentColor" opacity="0.65" />
            <circle cx="182" cy="222" r="1.0" fill="currentColor" opacity="0.4" />
            <circle cx="224" cy="188" r="1.3" fill="currentColor" opacity="0.5" />
            <path
              d="M44 48 q3 -2 5 1 M174 114 q-2 3 2 4 M76 176 q4 1 3 -3"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#juicy-speckle)" />
      </svg>

      {showHeroAccent && (
        <svg
          className="hero-backdrop-accent"
          viewBox="0 0 320 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 190 C38 110, 120 95, 165 148 C205 195, 252 104, 295 36"
            stroke="currentColor"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="6 18"
          />
          <circle cx="72" cy="68" r="24" stroke="currentColor" strokeWidth="8" />
          <path
            d="M210 175 L245 152 L258 188 Z"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {/* Bottom-left fixed hand-drawn signature mark (hidden on tablet/mobile) */}
      <svg
        className="signature-mark"
        width="65"
        height="46"
        viewBox="0 0 65 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 34 C12 12, 21 7, 19 29 C18 39, 10 39, 14 27 C19 15, 29 14, 27 29 C26 36, 33 35, 36 24 C39 14, 44 10, 42 29 C41 37, 49 32, 54 18 C57 11, 59 24, 59 33"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 41 C24 37, 42 36, 60 39"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
