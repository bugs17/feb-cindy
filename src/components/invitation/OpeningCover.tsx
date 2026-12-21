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
    <div className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#fffdf9]">
      <div className="slide-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="slide-photo"
          src="/images/extra-front.jpg"
          alt=""
          style={{ objectPosition: "center 18%" }}
        />
        <div className="slide-overlay cover-overlay" />
      </div>

      <motion.div
        className="cover-body"
        variants={staggerParent}
        initial="hidden"
        animate="show"
      >
        <motion.p
          className="font-cinzel text-[10px] tracking-[0.38em] text-maroon uppercase sm:text-[11px] [text-shadow:0_1px_8px_#fffdf9]"
          variants={fadeUp}
        >
          <TextFlourish>The Wedding Of</TextFlourish>
        </motion.p>

        <motion.div variants={fadeUp}>
          <h1 className="cover-title font-script leading-none text-maroon">
            <span className="inline-flex items-center gap-2">
              <Sparkle className="h-3.5 w-3.5" delay={0.1} />
              <RevealName text={brideName} delay={0.28} />
              <Sparkle className="h-3.5 w-3.5" delay={0.6} />
            </span>
          </h1>
          <motion.p
            className="font-script my-0.5 text-2xl text-gold sm:text-3xl [text-shadow:0_1px_10px_#fffdf9]"
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.55, type: "spring", stiffness: 180, damping: 12 }}
          >
            &
          </motion.p>
          <h1 className="cover-title font-script leading-none text-maroon">
            <span className="inline-flex items-center gap-2">
              <Sparkle className="h-3.5 w-3.5" delay={0.9} />
              <RevealName text={groomName} delay={0.62} />
              <Sparkle className="h-3.5 w-3.5" delay={1.3} />
            </span>
          </h1>
        </motion.div>

        <motion.div variants={fadeUp}>
          <DividerOrnament />
        </motion.div>

        <motion.p
          className="cover-copy font-display text-xs tracking-[0.22em] uppercase sm:text-sm"
          variants={fadeUp}
        >
          {dateLabel}
        </motion.p>

        <motion.div className="flex flex-col items-center" variants={fadeUp}>
          <p className="cover-copy text-[10px] tracking-[0.2em] uppercase sm:text-[11px]">
            Kepada Yth.
          </p>
          <p className="cover-copy font-display mt-1 max-w-[240px] text-xl sm:text-2xl">
            {guestName}
          </p>
          <p className="cover-copy mt-1 max-w-[220px] text-[11px] leading-4 sm:text-xs sm:leading-5">
            Tanpa mengurangi rasa hormat, kami mengundang Anda untuk membuka undangan ini.
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onOpen}
          className="btn-glow inline-flex shrink-0 items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-xs tracking-[0.18em] text-ivory uppercase sm:gap-3 sm:px-7 sm:py-3 sm:text-sm"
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
          className="cover-seal shrink-0"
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
