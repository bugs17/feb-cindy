"use client";

import { motion } from "framer-motion";
import { CornerFlourish } from "@/components/invitation/Ornaments";

type PhotoFrameProps = {
  src: string;
  alt: string;
  caption?: string;
  variant?: "ornate" | "arch" | "polaroid";
  className?: string;
  imageClassName?: string;
  eager?: boolean;
};

export function PhotoFrame({
  src,
  alt,
  caption,
  variant = "ornate",
  className = "",
  imageClassName = "",
  eager = false,
}: PhotoFrameProps) {
  const motionProps = eager
    ? {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
      }
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.35 },
      };

  if (variant === "polaroid") {
    return (
      <motion.figure
        className={`photo-polaroid ${className}`}
        initial={{ opacity: 0, y: 18, rotate: -8 }}
        whileInView={eager ? undefined : { opacity: 1, y: 0, rotate: -2.5 }}
        animate={eager ? { opacity: 1, y: 0, rotate: -2.5 } : undefined}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={`photo-polaroid-img ${imageClassName}`} />
        {caption ? (
          <figcaption className="font-script mt-2 text-lg text-maroon">{caption}</figcaption>
        ) : null}
      </motion.figure>
    );
  }

  if (variant === "arch") {
    return (
      <motion.figure
        className={`photo-arch ${className}`}
        {...motionProps}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
      >
        <div className="photo-arch-window">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className={imageClassName} />
        </div>
        {caption ? (
          <figcaption className="font-display mt-3 text-center text-sm tracking-wide text-maroon/70">
            {caption}
          </figcaption>
        ) : null}
      </motion.figure>
    );
  }

  return (
    <motion.figure
      className={`photo-ornate ${className}`}
      {...motionProps}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <CornerFlourish className="pointer-events-none absolute -top-2 -left-2 z-10 h-10 w-10" />
      <CornerFlourish className="pointer-events-none absolute -top-2 -right-2 z-10 h-10 w-10 rotate-90" />
      <CornerFlourish className="pointer-events-none absolute -bottom-2 -left-2 z-10 h-10 w-10 -rotate-90" />
      <CornerFlourish className="pointer-events-none absolute -right-2 -bottom-2 z-10 h-10 w-10 rotate-180" />
      <div className="photo-ornate-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className={imageClassName} />
      </div>
      {caption ? (
        <figcaption className="font-script mt-2 text-center text-xl text-maroon">
          {caption}
        </figcaption>
      ) : null}
    </motion.figure>
  );
}
