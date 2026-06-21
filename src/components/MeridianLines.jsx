// Decorative longitude-line motif. Purely ornamental, aria-hidden.
export default function MeridianLines({ className = '', variant = 'hero' }) {
  if (variant === 'hero') {
    return (
      <svg
        className={className}
        viewBox="0 0 600 600"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <ellipse cx="300" cy="300" rx="120" ry="290" opacity="0.5" />
          <ellipse cx="300" cy="300" rx="220" ry="290" opacity="0.35" />
          <ellipse cx="300" cy="300" rx="290" ry="290" opacity="0.22" />
          <line x1="10" y1="300" x2="590" y2="300" opacity="0.3" />
        </g>
      </svg>
    );
  }

  // thin single arc used as a section divider
  return (
    <svg
      className={className}
      viewBox="0 0 1200 60"
      aria-hidden="true"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 6 C 300 60, 900 60, 1200 6" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
