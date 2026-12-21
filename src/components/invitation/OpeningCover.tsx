"use client";

import { motion } from "framer-motion";
import {
  DividerOrnament,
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
    <div className="absolute inset-0 overflow-hidden bg-[#14080a]">
      <div className="slide-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="slide-photo"
          src="/images/extra-back.jpg"
          alt=""
          style={{ objectPosition: "center 22%" }}
        />
        <div className="slide-overlay" />
      </div>

      <motion.div
        className="relative z-[1] flex min-h-full flex-col items-center justify-center px-8 py-16 text-center"
        variants={staggerParent}
        initial="hidden"
        animate="show"
      >
        <motion.p
          className="font-cinzel text-[11px] tracking-[0.38em] text-gold-soft/90 uppercase"
          variants={fadeUp}
        >
          <TextFlourish>The Wedding Of</TextFlourish>
        </motion.p>

        <motion.div className="mt-5" variants={fadeUp}>
          <h1 className="font-script text-6xl leading-none text-ivory">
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
          <h1 className="font-script text-6xl leading-none text-ivory">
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
          className="font-display mt-2 text-sm tracking-[0.22em] text-gold-soft uppercase"
          variants={fadeUp}
        >
          {dateLabel}
        </motion.p>

        <motion.div className="mt-10 flex flex-col items-center" variants={fadeUp}>
          <p className="text-[11px] tracking-[0.2em] text-ivory/55 uppercase">
            Kepada Yth.
          </p>
          <p className="font-display mt-2 max-w-[240px] text-2xl text-ivory">
            {guestName}
          </p>
          <p className="mt-2 max-w-[220px] text-xs leading-5 text-ivory/70">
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
