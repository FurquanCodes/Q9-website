import React from "react";

interface GooglePlayIconProps {
  className?: string;
}

/**
 * Multi-color official Google Play emblem SVG used on app-store CTAs.
 */
export function GooglePlayIcon({ className }: GooglePlayIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#00D2FF"
        d="M3.61 1.814A1.91 1.91 0 0 0 3 3.327v17.346c0 .61.275 1.155.71 1.517l9.72-9.717v-.036L3.61 1.814z"
      />
      <path
        fill="#FFCE00"
        d="M14.74 10.172 12.476 12.436l2.264 2.264 2.668-1.528c.762-.437.762-1.144 0-1.58l-2.668-1.42z"
      />
      <path
        fill="#FF3A44"
        d="m11.063 8.76-6.266-6.267a1.455 1.455 0 0 1 .846-.264c.386 0 .764.12 1.077.34l7.986 4.57-3.643 1.621z"
      />
      <path
        fill="#00E676"
        d="m11.063 15.238 3.643 1.622-7.986 4.569a1.983 1.983 0 0 1-1.077.34 1.455 1.455 0 0 1-.846-.263l6.266-6.268z"
      />
    </svg>
  );
}
