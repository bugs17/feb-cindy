"use client";

import { motion } from "framer-motion";
import { CornerFlourish } from "@/components/invitation/Ornaments";
import { easeOut } from "@/components/invitation/motion";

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
  if (variant === "polaroid") {
    return (
      <motion.figure
        className={`photo-polaroid ${className}`}
        initial={{ opacity: 0, y: 28, rotate: -10, scale: 0.9 }}
        whileInView={eager ? undefined : { opacity: 1, y: 0, rotate: -2.5, scale: 1 }}
        animate={eager ? { opacity: 1, y: 0, rotate: -2.5, scale: 1 } : undefined}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, type: "spring", stiffness: 140, damping: 14 }}
        whileHover={{ scale: 1.05, rotate: 1.5, y: -6 }}
      >
        <div className="photo-shine relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className={`photo-polaroid-img ${imageClassName}`} />
        </div>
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
        initial={{ opacity: 0, y: 30, scale: 0.92 }}
        whileInView={eager ? undefined : { opacity: 1, y: 0, scale: 1 }}
        animate={eager ? { opacity: 1, y: 0, scale: 1 } : undefined}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: easeOut }}
        whileHover={{ y: -6, scale: 1.02 }}
      >
        <div className="photo-arch-window photo-shine">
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
      initial={{ opacity: 0, y: 32, scale: 0.9, rotate: -2 }}
      whileInView={eager ? undefined : { opacity: 1, y: 0, scale: 1, rotate: 0 }}
      animate={eager ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : undefined}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, ease: easeOut }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <CornerFlourish className="pointer-events-none absolute -top-2 -left-2 z-10 h-10 w-10 ornament-float" />
      <CornerFlourish className="pointer-events-none absolute -top-2 -right-2 z-10 h-10 w-10 rotate-90 ornament-float" />
      <CornerFlourish className="pointer-events-none absolute -bottom-2 -left-2 z-10 h-10 w-10 -rotate-90 ornament-float" />
      <CornerFlourish className="pointer-events-none absolute -right-2 -bottom-2 z-10 h-10 w-10 rotate-180 ornament-float" />
      <div className="photo-ornate-inner photo-shine">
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
