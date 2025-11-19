"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TogetherTimer() {
  // Placeholder date: 2023-01-01. User can update this.
  const [startDate] = useState(new Date("2023-01-01T00:00:00"));
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTime({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="flex gap-4 text-rose-900/80 font-mono text-xs md:text-sm mt-8 bg-white/30 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/20"
    >
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold">{time.days}</span>
        <span className="text-[10px] uppercase tracking-wider opacity-70">Days</span>
      </div>
      <div className="text-2xl font-bold self-center -mt-4">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold">{time.hours.toString().padStart(2, '0')}</span>
        <span className="text-[10px] uppercase tracking-wider opacity-70">Hrs</span>
      </div>
      <div className="text-2xl font-bold self-center -mt-4">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold">{time.minutes.toString().padStart(2, '0')}</span>
        <span className="text-[10px] uppercase tracking-wider opacity-70">Mins</span>
      </div>
      <div className="text-2xl font-bold self-center -mt-4">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold">{time.seconds.toString().padStart(2, '0')}</span>
        <span className="text-[10px] uppercase tracking-wider opacity-70">Secs</span>
      </div>
    </motion.div>
  );
}
