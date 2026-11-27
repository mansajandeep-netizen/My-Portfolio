"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { smallSrc, type Photo } from "@/content/photos";

/** Darkening layers that keep white text readable on top of a photo. */
export const OVERLAY = {
  band: "linear-gradient(180deg, rgb(16 34 27 / 0.42) 0%, rgb(16 34 27 / 0.5) 50%, rgb(16 34 27 / 0.62) 100%)",
  full: "linear-gradient(90deg, rgb(14 10 6 / 0.62) 0%, rgb(14 10 6 / 0.3) 55%, rgb(14 10 6 / 0.2) 100%)",
} as const;

/**
 * A full-width photo behind its children. The photo drifts a little slower than the page as you scroll,
 * and can fade out at the top and bottom so it blends into the page colour (`backdrop`) instead of
 * ending in a hard edge. Keep text clear of the faded edges with padding.
 */
export function PhotoBackground({
  photo,
  children,
  className = "",
  position = "50% 50%",
  overlay = OVERLAY.band,
  priority = false,
  showPlace = true,
  fadeTop,
  fadeBottom,
  backdrop = "var(--bg)",
  placeSide = "right",
  placeClassName = "",
  grade = true,
}: {
  photo: Photo;
  children: ReactNode;
  className?: string;
  position?: string;
  overlay?: string;
  priority?: boolean;
  showPlace?: boolean;
  /** Height of the fade at the top edge, e.g. "120px". */
  fadeTop?: string;
  /** Height of the fade at the bottom edge. */
  fadeBottom?: string;
  /** Page colour that shows through where the photo fades out. */
  backdrop?: string;
  /** Which corner the place name sits in. */
  placeSide?: "left" | "right";
  /** Extra classes for the place name, e.g. to hide it on phones. */
  placeClassName?: string;
  /** Apply the shared colour treatment (slightly muted). Off for photos whose colour is the point. */
  grade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  const fading = fadeTop || fadeBottom;
  const mask = fading
    ? `linear-gradient(180deg, transparent 0, #000 ${fadeTop ?? "0px"}, #000 calc(100% - ${fadeBottom ?? "0px"}), transparent 100%)`
    : undefined;
  const layers: CSSProperties = mask ? { WebkitMaskImage: mask, maskImage: mask } : {};

  return (
    <div ref={ref} className={`relative isolate overflow-hidden ${className}`} style={{ background: fading ? backdrop : "#1d2a24" }}>
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={layers}>
        <div className={`absolute inset-0 ${priority ? "photo-zoom" : ""}`}>
          <motion.img
            src={photo.src}
            srcSet={`${smallSrc(photo.src)} 1280w, ${photo.src} ${photo.width}w`}
            sizes="100vw"
            alt=""
            width={photo.width}
            height={photo.height}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className={`absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover ${grade ? "[filter:saturate(0.8)_contrast(1.06)]" : ""}`}
            style={{ objectPosition: position, ...(reduce ? {} : { y }) }}
          />
        </div>
        <div className="absolute inset-0" style={{ background: overlay }} />
      </div>
      {children}
      {showPlace && (
        <p
          className={`pointer-events-none absolute z-10 text-xs text-white/75 [text-shadow:0_1px_4px_rgb(0_0_0_/_0.5)] ${placeSide === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6"} ${placeClassName}`}
          style={{ bottom: fadeBottom ? `calc(${fadeBottom} + 8px)` : "12px" }}
        >
          <span className="sr-only">Background photo: </span>
          {photo.place}
        </p>
      )}
    </div>
  );
}
