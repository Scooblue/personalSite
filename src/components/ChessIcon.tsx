export const ChessKnight = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M19 18.5c0-1.5-1-2.5-2.5-2.5h-1s1-1.5 1-3.5c0-3.5-2-4.5-2-4.5s0-2-1.5-3.5-3.5-1.5-3.5-1.5-1.5 0-2.5 1.5S7.5 8 7.5 8s-2 1-2 4.5c0 2 1 3.5 1 3.5h-1c-1.5 0-2.5 1-2.5 2.5V20h16v-1.5z" />
    <path d="M11 7c.5 0 1-.5 1-1" />
  </svg>
);