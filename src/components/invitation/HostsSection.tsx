"use client";

import { motion } from "framer-motion";
import { easeOut, viewportOnce } from "@/components/invitation/motion";

type HostsSectionProps = {
  bride: string[];
  groom: string[];
};

function HostColumn({ title, names }: { title: string; names: string[] }) {
  return (
    <div className="min-w-0">
      <motion.p
        className="mx-auto mb-4 w-fit rounded-full bg-gradient-to-r from-maroon via-maroon-soft to-maroon px-4 py-1.5 font-script text-xl text-ivory shadow-[0_2px_8px_rgba(111,29,39,0.28)]"
        initial={{ opacity: 0, y: 12, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={viewportOnce}
        transition={{ type: "spring", stiffness: 160, damping: 14 }}
      >
        {title}
      </motion.p>
      <ol className="space-y-1.5 text-left">
        {names.map((name, index) => (
          <motion.li
            key={`${index}-${name}`}
            className="flex gap-1.5 text-[11px] leading-4 text-ink"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ delay: Math.min(index * 0.03, 0.7), duration: 0.4, ease: easeOut }}
          >
            <span className="w-4 shrink-0 text-right font-medium text-maroon">{index + 1}.</span>
            <span>{name}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function HostsSection({ bride, groom }: HostsSectionProps) {
  if (bride.length === 0 && groom.length === 0) return null;

  return (
    <motion.div
      className="frame-border relative overflow-hidden rounded-[1.6rem] bg-white/75 px-3 py-6"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.75, ease: easeOut }}
    >
      <div className="mb-5 flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-maroon/40" />
        <h3 className="font-display text-center text-2xl text-maroon">Turut Mengundang</h3>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-maroon/40" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <HostColumn title="Pihak Perempuan" names={bride} />
        <HostColumn title="Pihak Laki-Laki" names={groom} />
      </div>
    </motion.div>
  );
}
