"use client";

import { motion } from "framer-motion";
import {
  CornerFlourish,
  Diamond,
  DividerOrnament,
  Leaf,
  SectionDecor,
  Sparkle,
  TextFlourish,
  WaxSeal,
} from "@/components/invitation/Ornaments";
import { RevealName, staggerParent, fadeUp } from "@/components/invitation/motion";

type OpeningCoverProps = {
  guestName: string;
  brideName: string;
  groomName: string;
  dateLabel: string;
  onOpen: () => void;
};

export function OpeningCover({
  guestName,
  brideName,
  groomName,
  dateLabel,
  onOpen,
}: OpeningCoverProps) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#fffdf9_0%,#f4e6dc_100%)]">
      <CornerFlourish className="absolute top-4 left-4 h-24 w-24 ornament-float" />
      <CornerFlourish className="absolute top-4 right-4 h-24 w-24 rotate-90 ornament-float" />
      <CornerFlourish className="absolute bottom-4 left-4 h-24 w-24 -rotate-90 ornament-float" />
      <CornerFlourish className="absolute right-4 bottom-4 h-24 w-24 rotate-180 ornament-float" />

      <SectionDecor />
      <Leaf className="absolute top-24 left-6 h-7 w-7 opacity-40" />
      <Leaf className="absolute top-28 right-6 h-7 w-7 opacity-40" />
      <Diamond className="absolute top-[38%] left-5 h-3 w-3 opacity-50" gold />
      <Diamond className="absolute top-[42%] right-5 h-3 w-3 opacity-50" gold />
      <Sparkle className="absolute top-[18%] left-[12%] h-4 w-4" delay={0.2} />
      <Sparkle className="absolute top-[20%] right-[10%] h-3 w-3" delay={1.1} />
      <Sparkle className="absolute bottom-[22%] left-[16%] h-3.5 w-3.5" delay={0.7} />

      <motion.div
        className="relative z-[1] flex min-h-full flex-col items-center justify-center px-8 py-16 text-center"
        variants={staggerParent}
        initial="hidden"
        animate="show"
      >
        <motion.p
          className="font-cinzel text-[11px] tracking-[0.38em] text-maroon/70 uppercase"
          variants={fadeUp}
        >
          <TextFlourish>The Wedding Of</TextFlourish>
        </motion.p>

        <motion.div className="mt-5" variants={fadeUp}>
          <h1 className="font-script text-6xl text-maroon leading-none">
            <span className="inline-flex items-center gap-2">
              <Sparkle className="h-4 w-4" delay={0.1} />
              <RevealName text={brideName} delay={0.28} />
              <Sparkle className="h-4 w-4" delay={0.6} />
            </span>
          </h1>
          <motion.p
            className="font-script my-1 text-3xl text-gold"
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.55, type: "spring", stiffness: 180, damping: 12 }}
          >
            &
          </motion.p>
          <h1 className="font-script text-6xl text-maroon leading-none">
            <span className="inline-flex items-center gap-2">
              <Sparkle className="h-4 w-4" delay={0.9} />
              <RevealName text={groomName} delay={0.62} />
              <Sparkle className="h-4 w-4" delay={1.3} />
            </span>
          </h1>
        </motion.div>

        <motion.div className="mt-6" variants={fadeUp}>
          <DividerOrnament />
        </motion.div>

        <motion.p
          className="font-display mt-2 text-sm tracking-[0.22em] text-maroon/70 uppercase"
          variants={fadeUp}
        >
          {dateLabel}
        </motion.p>

        <motion.div className="mt-10 flex flex-col items-center" variants={fadeUp}>
          <p className="text-[11px] tracking-[0.2em] text-maroon/50 uppercase">
            Kepada Yth.
          </p>
          <p className="font-display mt-2 max-w-[240px] text-2xl text-maroon shimmer-text">
            {guestName}
          </p>
          <p className="mt-2 max-w-[220px] text-xs leading-5 text-maroon/55">
            Tanpa mengurangi rasa hormat, kami mengundang Anda untuk membuka undangan ini.
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onOpen}
          className="btn-glow mt-10 inline-flex items-center gap-3 rounded-full bg-maroon px-7 py-3 text-sm tracking-[0.18em] text-ivory uppercase"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: [0, -5, 0] }}
          transition={{
            opacity: { delay: 1.05, duration: 0.5 },
            y: { delay: 1.4, duration: 2.4, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <Sparkle className="h-3.5 w-3.5" />
          Buka Undangan
          <Sparkle className="h-3.5 w-3.5" delay={0.6} />
        </motion.button>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, scale: 0.5, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 160, damping: 12 }}
        >
          <WaxSeal />
        </motion.div>
      </motion.div>
    </div>
  );
}
