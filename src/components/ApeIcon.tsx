import type { SVGProps } from "react";

export function ApeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Ears */}
      <circle cx="4.5" cy="10" r="2.5" />
      <circle cx="19.5" cy="10" r="2.5" />
      {/* Head */}
      <ellipse cx="12" cy="11" rx="7.5" ry="8.5" />
      {/* Face / muzzle */}
      <ellipse cx="12" cy="14" rx="4.5" ry="4" />
      {/* Eyes */}
      <circle cx="9" cy="10" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10" r="0.75" fill="currentColor" stroke="none" />
      {/* Nostrils */}
      <circle cx="10.5" cy="14.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="13.5" cy="14.5" r="0.6" fill="currentColor" stroke="none" />
      {/* Mouth */}
      <path d="M10.5 16.5c.75.5 2.25.5 3 0" />
    </svg>
  );
}
