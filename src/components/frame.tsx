"use client";

import type { ComponentProps } from "react";

/**
 * A media frame. Drop a real photograph via `src` and it renders the
 * image; leave it empty and it renders a labelled placeholder so the
 * layout and animations read before your photography arrives. Swapping
 * = fill the path in config.ts. Extra props (data-* etc.) forward to the
 * root so GSAP can target it.
 */
type FrameProps = {
  src?: string;
  label?: string;
  tone?: string;
  imgClassName?: string;
} & ComponentProps<"div">;

export function Frame({
  src,
  label,
  tone,
  className = "",
  imgClassName = "",
  ...rest
}: FrameProps) {
  return (
    <div className={`relative overflow-hidden ${className}`} {...rest}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label ?? ""} className={`h-full w-full object-cover ${imgClassName}`} />
      ) : (
        <div
          className="frame-ph flex h-full w-full items-end p-5"
          style={tone ? { background: `linear-gradient(150deg, ${tone}, color-mix(in srgb, ${tone} 55%, #14110d))` } : undefined}
        >
          {label && (
            <span className="text-[10px] uppercase tracking-[0.35em] text-plaster/70 mix-blend-difference">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
