export default function ToothIcon({ size = 22, strokeWidth = 1.6, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 4.5c-1.7 0-2.9 1.1-3.9 1.1-1.4 0-2.1-.7-3-.7-1.4 0-1.6 1.3-1.6 3.3 0 4.6 1.9 11.3 4 11.3 1.3 0 1.6-2.4 2.5-2.4s1.2 2.4 2.5 2.4c2.1 0 4-6.7 4-11.3 0-2-.2-3.3-1.6-3.3-.9 0-1.6.7-3 .7-.9 0-2.2-1.1-3.9-1.1z" />
    </svg>
  );
}
