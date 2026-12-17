import React from "react";

interface JmLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

/**
 * Architectural geometric monogram using strictly "JM",
 * styled after diamond-polished cast acrylic edge refraction.
 */
export function JmLogo({ variant = "dark", size = "md", showText = true }: JmLogoProps) {
  const dim = size === "sm" ? 34 : size === "lg" ? 48 : 40;
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="JM Display Logo"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="jm-bevel" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="50%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="jm-sheen" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        {/* Outer precision-cut acrylic slab frame */}
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="11"
          fill={isDark ? "#0A192F" : "#FFFFFF"}
          stroke="url(#jm-bevel)"
          strokeWidth="2"
        />
        {/* Specular refraction layer */}
        <rect x="4" y="4" width="40" height="40" rx="9" fill="url(#jm-sheen)" />
        {/* Crisp "J" path */}
        <path
          d="M17.5 14V26.8C17.5 30.2 15.3 32.5 12.1 32.5C10.8 32.5 9.8 32.2 9 31.7L10.3 28.6C10.8 28.9 11.4 29 12 29C13.3 29 14 28.2 14 26.5V14H17.5Z"
          fill={isDark ? "#FFFFFF" : "#0A192F"}
        />
        {/* Crisp "M" path with cyan highlight chamfer */}
        <path
          d="M21.5 32V14H25.3L29.6 24.4L33.9 14H37.7V32H34.3V20.2L30.7 28.9H28.5L24.9 20.2V32H21.5Z"
          fill={isDark ? "#38BDF8" : "#0284C7"}
        />
        {/* Precision laser-kerf accent bar */}
        <rect x="10" y="36" width="28" height="2" rx="1" fill="url(#jm-bevel)" />
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-base font-extrabold tracking-tight ${
              isDark ? "text-slate-900" : "text-white"
            }`}
          >
            JM
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
              isDark ? "text-slate-500" : "text-slate-300"
            }`}
          >
            Acrylic &amp; PVC
          </span>
        </span>
      )}
    </span>
  );
}
