import './chrome.css';

export interface VcpdEmblemProps {
  size?: number;
  className?: string;
}

export function VcpdEmblem({ size = 28, className }: VcpdEmblemProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className ? `vcpd-emblem ${className}` : 'vcpd-emblem'}
    >
      <path
        d="M16 2.5L27.5 6.8V15.3C27.5 22.2 22.6 27.8 16 29.7C9.4 27.8 4.5 22.2 4.5 15.3V6.8L16 2.5Z"
        fill="var(--accent-soft)"
        stroke="var(--accent-primary)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M16 6.2L23.5 9V15C23.5 19.9 20.2 24 16 25.6C11.8 24 8.5 19.9 8.5 15V9L16 6.2Z"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 13.6L16 18.4L19.8 13.6"
        stroke="var(--accent-primary)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="10.8" r="1.4" fill="var(--status-active)" />
    </svg>
  );
}
