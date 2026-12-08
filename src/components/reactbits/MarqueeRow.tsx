"use client";

import { motion } from "framer-motion";

interface MarqueeRowProps {
  items: string[];
  speedSeconds?: number;
  className?: string;
}

export function MarqueeRow({
  items,
  speedSeconds = 28,
  className = "",
}: MarqueeRowProps) {
  const repeated = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden select-none border-y border-[#D0DFF5] bg-[#E8F0FE]/70 py-3.5 ${className}`}
    >
      <motion.div
        className="flex w-max items-center gap-8 will-change-transform"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speedSeconds,
        }}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-[#084BAD]">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
