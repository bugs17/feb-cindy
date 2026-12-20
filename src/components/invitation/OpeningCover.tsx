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
      <CornerFlourish className="absolute bottom-4 left-4 h-24 w-24 -rotate-90" />
      <CornerFlourish className="absolute right-4 bottom-4 h-24 w-24 rotate-180" />

      <SectionDecor />
      <Leaf className="absolute top-24 left-6 h-7 w-7 -rotate-12 opacity-40 ornament-float" />
      <Leaf className="absolute top-28 right-6 h-7 w-7 rotate-12 opacity-40 ornament-float" />
      <Diamond className="absolute top-[38%] left-5 h-3 w-3 opacity-50" gold />
      <Diamond className="absolute top-[42%] right-5 h-3 w-3 opacity-50" gold />

      <div className="relative z-[1] flex min-h-full flex-col items-center justify-center px-8 py-16 text-center">
        <motion.p
          className="font-cinzel text-[11px] tracking-[0.38em] text-maroon/70 uppercase"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <TextFlourish>The Wedding Of</TextFlourish>
        </motion.p>

        <motion.div
          className="mt-5"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.28, duration: 0.7 }}
        >
          <h1 className="font-script text-6xl text-maroon leading-none">
            <span className="inline-flex items-center gap-2">
              <Sparkle className="h-4 w-4" />
              {brideName}
              <Sparkle className="h-4 w-4" />
            </span>
          </h1>
          <p className="font-script my-1 text-3xl text-gold">&</p>
          <h1 className="font-script text-6xl text-maroon leading-none">
            <span className="inline-flex items-center gap-2">
              <Sparkle className="h-4 w-4" />
              {groomName}
              <Sparkle className="h-4 w-4" />
            </span>
          </h1>
        </motion.div>

        <div className="mt-6">
          <DividerOrnament />
        </div>

        <motion.p
          className="font-display mt-2 text-sm tracking-[0.22em] text-maroon/70 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {dateLabel}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-[11px] tracking-[0.2em] text-maroon/50 uppercase">
            Kepada Yth.
          </p>
          <p className="font-display mt-2 max-w-[240px] text-2xl text-maroon">
            {guestName}
          </p>
          <p className="mt-2 max-w-[220px] text-xs leading-5 text-maroon/55">
            Tanpa mengurangi rasa hormat, kami mengundang Anda untuk membuka undangan ini.
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onOpen}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-maroon px-7 py-3 text-sm tracking-[0.18em] text-ivory uppercase shadow-xl"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          Buka Undangan
        </motion.button>

        <div className="mt-8">
          <WaxSeal />
        </div>
      </div>
    </div>
  );
}
