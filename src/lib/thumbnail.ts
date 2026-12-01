import type { CSSProperties } from "react";

export const DEFAULT_PROJECT_GRADIENT =
  "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)";

export const PROJECT_GRADIENT_PRESETS = [
  {
    label: "Indigo / Violet / Pink",
    value: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)",
  },
  {
    label: "Cyan / Blue / Indigo",
    value: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #6366f1 100%)",
  },
  {
    label: "Purple / Indigo / Blue",
    value: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #3b82f6 100%)",
  },
  {
    label: "Emerald / Teal / Cyan",
    value: "linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)",
  },
];

/**
 * Returns true when the stored thumbnail value points to an uploaded or remote image.
 */
export function isImageThumbnail(thumbnail?: string): boolean {
  if (!thumbnail) return false;
  const trimmed = thumbnail.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:image/")
  );
}

/**
 * Resolves either an uploaded image URL or a CSS gradient background with a default gradient fallback.
 */
export function getThumbnailStyle(
  thumbnail?: string,
  fallbackGradient: string = DEFAULT_PROJECT_GRADIENT
): CSSProperties {
  const trimmed = thumbnail?.trim();
  if (isImageThumbnail(trimmed)) {
    return {
      backgroundImage: `url("${trimmed}")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }

  if (trimmed && (trimmed.includes("gradient") || trimmed.startsWith("#") || trimmed.startsWith("rgb"))) {
    return { background: trimmed };
  }

  return { background: fallbackGradient };
}
