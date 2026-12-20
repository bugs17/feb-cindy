"use client";

import { motion } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const viewportOnce = { once: true, amount: 0.22 } as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: easeOut },
  },
};

export const popIn = {
  hidden: { opacity: 0, scale: 0.86, y: 28 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 118, damping: 14 },
  },
};

export const staggerParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.06 },
  },
};

export function RevealName({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={`inline-flex ${className}`} style={{ perspective: 600 }}>
      {Array.from(text).map((char, index) => (
        <motion.span
          key={`${text}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: 22, rotateX: 50 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: delay + index * 0.05, duration: 0.52, ease: easeOut }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function MotionCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={popIn}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay, type: "spring", stiffness: 118, damping: 14 }}
      whileHover={{ y: -6, scale: 1.015 }}
    >
      {children}
    </motion.div>
  );
}
