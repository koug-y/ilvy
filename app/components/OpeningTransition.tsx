"use client";

import { motion } from "framer-motion";

export default function OpeningTransition({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fff1f2] cursor-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 2, delay: 4, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      <div className="flex flex-col gap-8 items-center justify-center">
        <motion.span
          className="text-4xl md:text-7xl font-bold text-rose-950 tracking-widest font-[family-name:var(--font-geist-sans)]"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        >
          Love
        </motion.span>
        <motion.span
          className="text-4xl md:text-7xl font-bold text-rose-800 tracking-widest font-[family-name:var(--font-geist-sans)]"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
        >
          Love
        </motion.span>
        <motion.span
          className="text-4xl md:text-7xl font-bold text-rose-600 tracking-widest font-[family-name:var(--font-geist-sans)]"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 2.5, ease: "easeOut" }}
        >
          Love
        </motion.span>
      </div>
    </motion.div>
  );
}
