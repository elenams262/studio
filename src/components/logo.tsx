export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 256 128"
      className={className}
    >
      <g fill="none" stroke="currentColor" strokeWidth="8">
        <path d="M96 24a40 40 0 1 0 0 80h-4a4 4 0 0 1-4-4V28a4 4 0 0 1 4-4h4" />
        <path d="M160 24a40 40 0 1 1 0 80h4a4 4 0 0 0 4-4V28a4 4 0 0 0-4-4h-4" />
        <circle cx="128" cy="64" r="28" strokeWidth="6" />
        <circle cx="128" cy="64" r="12" strokeWidth="4" strokeDasharray="6 2" />
        <path d="M128 32v16M128 80v16M96 64h16M144 64h16" strokeWidth="4" />
      </g>
    </svg>
  );
}
