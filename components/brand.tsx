import Link from "next/link";
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="mb-brand" aria-label="MB-Pro — MBWAY.PRO, início">
      <svg
        width="42"
        height="42"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 29V9h8l8 11 8-11h8v26h-8V21l-8 10-8-10v14H6"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M6 40h32"
          stroke="#08a888"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span>
          MB<span className="brand-hyphen">-</span>Pro
        </span>
      )}
    </Link>
  );
}
