"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/components/invitation/motion";

type SnapSlideProps = {
  bg: string;
  children: React.ReactNode;
  overlay?: "dark" | "soft";
  tall?: boolean;
  position?: string;
};

export function SnapSlide({
  bg,
  children,
  overlay = "dark",
  tall = false,
  position = "center 28%",
}: SnapSlideProps) {
  return (
    <motion.section
      className={`snap-slide ${tall ? "snap-tall" : ""}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <div
        className="slide-bg"
        style={{ backgroundImage: `url("${bg}")`, backgroundPosition: position }}
      />
      <div className={`slide-overlay ${overlay === "soft" ? "slide-overlay-soft" : ""}`} />
      <div className={`slide-body ${tall ? "justify-start py-16" : ""}`}>{children}</div>
    </motion.section>
  );
}
