import React from "react";

interface WatermarkedMediaProps {
  srcBase: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Serves AVIF primary + WebP fallback from /public/media/... with explicit dimensions (zero CLS).
 */
export function WatermarkedMedia({
  srcBase,
  alt,
  width = 1200,
  height = 900,
  className = "",
  imgClassName = "h-full w-full object-cover",
  priority = false,
}: WatermarkedMediaProps) {
  return (
    <picture className={className}>
      <source srcSet={`${srcBase}.avif`} type="image/avif" />
      <source srcSet={`${srcBase}.webp`} type="image/webp" />
      <img
        src={`${srcBase}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={imgClassName}
      />
    </picture>
  );
}
