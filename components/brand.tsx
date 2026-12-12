"use client";
import Link from "next/link";
import { useId } from "react";

/** Original vector ribbon; each fold is a separate illuminated surface. */
export function BrandMark({
  className = "",
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className={`mb-symbol ${animated ? "brand-loading" : ""} ${className}`}
      width="48"
      height="42"
      viewBox="0 0 96 80"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${id}-a`}
          x1="19"
          y1="68"
          x2="35"
          y2="7"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00ba9d" />
          <stop offset=".6" stopColor="#38dabc" />
          <stop offset="1" stopColor="#9af4dc" />
        </linearGradient>
        <linearGradient
          id={`${id}-b`}
          x1="30"
          y1="15"
          x2="76"
          y2="70"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#a0f5df" />
          <stop offset=".45" stopColor="#38d4b1" />
          <stop offset="1" stopColor="#007c69" />
        </linearGradient>
        <linearGradient
          id={`${id}-c`}
          x1="62"
          y1="12"
          x2="91"
          y2="57"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#45dec1" />
          <stop offset=".45" stopColor="#00a88e" />
          <stop offset="1" stopColor="#004c46" />
        </linearGradient>
      </defs>
      <path
        d="M49 27C55 4 73 2 81 21c6 14 10 33 13 49H77c-3-17-7-34-11-44-4-9-10-9-17 1Z"
        fill={`url(#${id}-c)`}
      />
      <path
        d="M4 70 17 26C22 7 38 7 49 22l-9 19c-7-15-12-17-15-7L15 70H4Z"
        fill={`url(#${id}-a)`}
      />
      <path
        d="M24 15c11-12 24-5 33 12l16 30c5 10 10 14 17 13-12 8-27 3-34-11L40 30c-5-10-10-15-16-15Z"
        fill={`url(#${id}-b)`}
      />
      <path
        d="M25 15c10-7 21 0 29 14"
        stroke="#c9fff0"
        strokeOpacity=".65"
        strokeWidth="1.2"
      />
    </svg>
  );
}
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="mb-brand" aria-label="MB-Pro — MBWAY.PRO, início">
      <BrandMark />
      {!compact && (
        <span className="mb-brand-lockup">
          <span className="mb-wordmark">MB-Pro</span>
          <span className="mb-signature">MBWAY.PRO</span>
        </span>
      )}
    </Link>
  );
}
