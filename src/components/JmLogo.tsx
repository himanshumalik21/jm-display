import React from "react";

interface JmLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

/**
 * Modern architectural typographic wordmark for JM Display.
 */
export function JmLogo({ variant = "dark", size = "md" }: JmLogoProps) {
  const isDark = variant === "dark";
  const textSize =
    size === "sm"
      ? "text-lg"
      : size === "lg"
      ? "text-2xl sm:text-[28px]"
      : "text-xl sm:text-[22px]";

  return (
    <span
      aria-label="JM Display"
      className={`inline-flex items-baseline gap-1.5 select-none leading-none ${textSize}`}
    >
      <span
        className={`relative font-black tracking-[-0.055em] ${
          isDark ? "text-slate-950" : "text-white"
        }`}
      >
        JM
        <span
          aria-hidden="true"
          className={`absolute -bottom-1 left-0 right-0 h-[2.5px] rounded-full ${
            isDark
              ? "bg-gradient-to-r from-cyan-500 to-sky-600"
              : "bg-gradient-to-r from-cyan-400 to-sky-400"
          }`}
        />
      </span>
      <span
        className={`font-semibold tracking-[-0.025em] ${
          isDark ? "text-cyan-700" : "text-cyan-400"
        }`}
      >
        Display
      </span>
    </span>
  );
}
