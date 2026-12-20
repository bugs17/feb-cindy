"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Leaf } from "@/components/invitation/Ornaments";

const LEAVES = [
  { left: "4%", delay: 0.02, duration: 2.1, size: 22, rotate: 140, gold: false, x: 28 },
  { left: "11%", delay: 0.12, duration: 2.4, size: 16, rotate: -120, gold: true, x: -18 },
  { left: "18%", delay: 0.05, duration: 1.9, size: 26, rotate: 90, gold: false, x: 36 },
  { left: "25%", delay: 0.18, duration: 2.6, size: 18, rotate: -160, gold: true, x: 12 },
  { left: "32%", delay: 0.08, duration: 2.2, size: 24, rotate: 110, gold: false, x: -24 },
  { left: "39%", delay: 0.22, duration: 2.0, size: 15, rotate: -80, gold: true, x: 22 },
  { left: "46%", delay: 0.04, duration: 2.5, size: 28, rotate: 170, gold: false, x: -14 },
  { left: "53%", delay: 0.16, duration: 2.15, size: 17, rotate: -140, gold: true, x: 30 },
  { left: "60%", delay: 0.1, duration: 1.85, size: 23, rotate: 95, gold: false, x: -28 },
  { left: "67%", delay: 0.2, duration: 2.35, size: 19, rotate: -100, gold: true, x: 16 },
  { left: "74%", delay: 0.06, duration: 2.05, size: 25, rotate: 150, gold: false, x: -20 },
  { left: "81%", delay: 0.14, duration: 2.45, size: 16, rotate: -175, gold: true, x: 24 },
  { left: "88%", delay: 0.09, duration: 2.2, size: 21, rotate: 75, gold: false, x: -32 },
  { left: "94%", delay: 0.24, duration: 1.95, size: 18, rotate: -130, gold: true, x: 10 },
  { left: "8%", delay: 0.28, duration: 2.3, size: 14, rotate: 60, gold: true, x: 18 },
  { left: "50%", delay: 0.3, duration: 2.55, size: 20, rotate: -70, gold: false, x: -16 },
  { left: "72%", delay: 0.26, duration: 2.1, size: 15, rotate: 125, gold: true, x: 14 },
  { left: "41%", delay: 0.32, duration: 2.4, size: 22, rotate: -95, gold: false, x: 26 },
];

export function OpeningLeaves({ active }: { active: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const id = window.setTimeout(() => setVisible(false), 2800);
    return () => window.clearTimeout(id);
  }, [active]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {LEAVES.map((leaf, index) => (
        <motion.div
          key={index}
          className="absolute -top-10"
          style={{ left: leaf.left, width: leaf.size, height: leaf.size }}
          initial={{ y: -48, opacity: 0, rotate: -25, scale: 0.7 }}
          animate={{
            y: "112vh",
            opacity: [0, 0.95, 0.95, 0],
            rotate: leaf.rotate,
            x: [0, leaf.x * 0.45, leaf.x],
            scale: [0.7, 1, 1],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            ease: [0.22, 0.61, 0.36, 1],
          }}
        >
          <Leaf gold={leaf.gold} className="h-full w-full opacity-90" />
        </motion.div>
      ))}
    </div>
  );
}
