import type { CSSProperties, ReactNode } from "react";
const paths: Record<string, ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  "eye-off": (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM3 3l18 18" />
    </>
  ),
  search: (
    <>
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 6 6" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18M7 16v-4m5 4V7m5 9v-6" />
    </>
  ),
  book: (
    <>
      <path d="M12 5v16M2 3c4-1 7 0 10 2 3-2 6-3 10-2v17c-4-1-7-1-10 1-3-2-6-2-10-1V3Z" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 8a9 9 0 1 0 1 8M20 2v6h-6" />
    </>
  ),
  collapse: (
    <>
      <rect x="2" y="3" width="20" height="18" rx="3" />
      <path d="M8 3v18m8-13-4 4 4 4" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  down: <path d="m6 9 6 6 6-6" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 10 5-10 5L2 8l10-5Z" />
      <path d="m2 12 10 5 10-5M2 16l10 5 10-5" />
    </>
  ),
  shield: (
    <>
      <path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  sparkle: (
    <>
      <path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z" />
      <path d="m20 2 .5 1.5L22 4l-1.5.5L20 6l-.5-1.5L18 4l1.5-.5L20 2Z" />
    </>
  ),
  document: (
    <>
      <path d="M14 2H5v20h14V7l-5-5Z" />
      <path d="M14 2v6h5M8 12h8M8 16h8" />
    </>
  ),
  play: <path d="m7 3 14 9-14 9V3Z" />,
  support: (
    <>
      <path d="M3 14v-3a9 9 0 0 1 18 0v3M3 12H1v7h5v-7H3Zm18 0h2v7h-5v-7h3ZM18 19v3h-6" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="12" rx="2" />
      <path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v3" />
    </>
  ),
  code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6l4 2" />
    </>
  ),
  wallet: (
    <>
      <rect x="2" y="5" width="20" height="16" rx="3" />
      <path d="M4 5V3h15v2M16 11h6v5h-6v-5Z" />
    </>
  ),
  bell: (
    <>
      <path d="M4 17h16l-2-4V8a6 6 0 0 0-12 0v5l-2 4ZM10 21h4" />
    </>
  ),
  bolt: <path d="m14 1-12 13h9l-1 9 12-13h-9l1-9Z" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  menu: <path d="M3 5h18M3 12h18M3 19h18" />,
};
export function Icon({
  name,
  size = 20,
  style,
}: {
  name: string;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      {paths[name] ?? paths.grid}
    </svg>
  );
}
