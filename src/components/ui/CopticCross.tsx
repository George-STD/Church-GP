import type { SVGProps } from "react";

/** Stylized Coptic cross — four arms, each ending in a three-point flourish. */
export function CopticCross(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" {...props}>
      {/* Arms */}
      <path d="M21 9h6v12h12v6H27v12h-6V27H9v-6h12z" />
      {/* Arm-end flourishes (top, bottom, right, left) */}
      <circle cx="24" cy="5.5" r="2.6" />
      <circle cx="19" cy="7.5" r="2.1" />
      <circle cx="29" cy="7.5" r="2.1" />
      <circle cx="24" cy="42.5" r="2.6" />
      <circle cx="19" cy="40.5" r="2.1" />
      <circle cx="29" cy="40.5" r="2.1" />
      <circle cx="42.5" cy="24" r="2.6" />
      <circle cx="40.5" cy="19" r="2.1" />
      <circle cx="40.5" cy="29" r="2.1" />
      <circle cx="5.5" cy="24" r="2.6" />
      <circle cx="7.5" cy="19" r="2.1" />
      <circle cx="7.5" cy="29" r="2.1" />
      {/* Center jewel */}
      <rect x="21.5" y="21.5" width="5" height="5" transform="rotate(45 24 24)" opacity="0.45" fill="var(--background, #faf7f2)" />
    </svg>
  );
}
