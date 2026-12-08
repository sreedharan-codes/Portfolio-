export default function ArrowIcon({ className = '', width = 22, height = 12.5 }) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 70 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 20H64M64 20L46 4M64 20L46 36"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
