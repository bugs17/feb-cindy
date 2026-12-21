"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/components/invitation/motion";

type SnapSlideProps = {
  bg: string;
  children: React.ReactNode;
  overlay?: "dark" | "soft" | "none";
  tall?: boolean;
  position?: string;
};

export function SnapSlide({
  bg,
  children,
  overlay = "none",
  tall = false,
  position = "center 28%",
}: SnapSlideProps) {
  const overlayClass =
    overlay === "none" ? "cover-overlay" : overlay === "soft" ? "slide-overlay-soft" : "";

  return (
    <section className={`snap-slide ${tall ? "snap-tall" : ""}`}>
      <div className="slide-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="slide-photo" src={bg} alt="" style={{ objectPosition: position }} />
        <div className={`slide-overlay ${overlayClass}`} />
      </div>
      <motion.div
        className={`slide-body ${tall ? "justify-start py-16" : ""}`}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {children}
      </motion.div>
    </section>
  );
}
