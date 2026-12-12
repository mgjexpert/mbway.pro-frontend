import Link from "next/link";

/** Two interlaced routes form a rising M: movement, connection and continuity. */
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="mb-brand" aria-label="MB-Pro — MBWAY.PRO, início">
      <svg
        className="mb-symbol"
        width="46"
        height="46"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <rect x="1" y="1" width="46" height="46" rx="14" fill="#00765c" />
        <path
          d="M10 33V20a6 6 0 0 1 10-4.5l8 7A6 6 0 0 1 30 27v6"
          stroke="#f2fff9"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M18 33V21a6 6 0 0 1 10-4.5l7 6a7 7 0 0 1 3 5.5v5"
          stroke="#78e2bd"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path d="m20 16 8 7" stroke="#f2fff9" strokeWidth="4.5" />
        <circle cx="37" cy="11" r="3" fill="#e8c978" />
      </svg>
      {!compact && (
        <span className="mb-wordmark">
          MB<span className="mb-wordmark-dash">-</span>
          <span className="mb-wordmark-pro">Pro</span>
          <span className="mb-wordmark-dot" aria-hidden="true">
            .
          </span>
        </span>
      )}
    </Link>
  );
}
