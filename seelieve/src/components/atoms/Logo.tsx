export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size * 0.6} height={size} viewBox="-90 -152 180 304" aria-hidden="true">
      <path fill="#fff" d="M0-150L-87-100V5.7L-50-7.8V-79L0-108Z" />
      <path fill="#1a93ff" d="M0-150L87-100V-58L0-108Z" />
      <g transform="rotate(180)">
        <path fill="#0a78ff" d="M0-150L-87-100V5.7L-50-7.8V-79L0-108Z" />
        <path fill="#00aeff" d="M0-150L87-100V-58L0-108Z" />
      </g>
      <path fill="#22d3ff" d="M-87 17.7L87-45.7V-17.7L-87 45.7Z" />
    </svg>
  );
}
