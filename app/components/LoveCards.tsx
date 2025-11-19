"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { Heart, Star, Gift, Music, Coffee } from "lucide-react";

const CARDS = [
  {
    id: 1,
    color: "bg-rose-500",
    icon: <Heart className="w-12 h-12 text-white" />,
    text: "любимая",
  },
  {
    id: 2,
    color: "bg-orange-400",
    icon: <Star className="w-12 h-12 text-white" />,
    text: "милашка",
  },
  {
    id: 3,
    color: "bg-pink-500",
    icon: <Gift className="w-12 h-12 text-white" />,
    text: "хихихи",
  },
  {
    id: 4,
    color: "bg-indigo-400",
    icon: <Music className="w-12 h-12 text-white" />,
    text: "люблю тебя",
  },
  {
    id: 5,
    color: "bg-emerald-400",
    icon: <Coffee className="w-12 h-12 text-white" />,
    text: "пойдем в кино на франкенштейна",
  },
];

interface LoveCardsProps {
  onSwipe: (x: number, y: number) => void;
}

export default function LoveCards({ onSwipe }: LoveCardsProps) {
  const [cards, setCards] = useState(CARDS);

  const removeCard = (id: number, x: number, y: number) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
    onSwipe(x, y);
    
    // Optional: Reset deck when empty
    if (cards.length === 1) {
        setTimeout(() => setCards(CARDS), 500);
    }
  };

  return (
    <div className="relative h-64 w-full max-w-xs mx-auto mt-12 perspective-1000">
      <AnimatePresence>
        {cards.map((card, index) => (
          <Card 
            key={card.id} 
            card={card} 
            index={index} 
            total={cards.length} 
            onRemove={removeCard} 
          />
        ))}
      </AnimatePresence>
      {cards.length === 0 && (
        <div className="flex items-center justify-center h-full text-rose-400 font-medium animate-pulse">
          Reloading love...
        </div>
      )}
    </div>
  );
}

function Card({ 
    card, 
    index, 
    total, 
    onRemove 
}: { 
    card: typeof CARDS[0]; 
    index: number; 
    total: number; 
    onRemove: (id: number, x: number, y: number) => void 
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  // Only allow dragging the top card
  const isFront = index === total - 1;

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      // Get coordinates for heart spawn
      let finalX = 0;
      let finalY = 0;
      
      if ('changedTouches' in event) {
          finalX = event.changedTouches[0].clientX;
          finalY = event.changedTouches[0].clientY;
      } else if ('clientX' in event) {
          finalX = (event as MouseEvent).clientX;
          finalY = (event as MouseEvent).clientY;
      }

      onRemove(card.id, finalX, finalY);
    }
  };

  return (
    <motion.div
      style={{ 
        x: isFront ? x : 0, 
        rotate: isFront ? rotate : 0,
        opacity: isFront ? opacity : 1,
        zIndex: index,
        scale: 1 - (total - 1 - index) * 0.05,
        y: (total - 1 - index) * 10,
      }}
      drag={isFront ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.9, y: 50, opacity: 0 }}
      animate={{ scale: 1 - (total - 1 - index) * 0.05, y: (total - 1 - index) * 10, opacity: 1 }}
      exit={{ x: x.get() < 0 ? -200 : 200, opacity: 0, transition: { duration: 0.2 } }}
      className={`absolute inset-0 rounded-3xl shadow-xl p-6 flex flex-col items-center justify-center text-center gap-4 cursor-grab active:cursor-grabbing ${card.color}`}
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
        {card.icon}
      </div>
      <p className="text-white text-xl font-bold font-[family-name:var(--font-geist-sans)]">
        {card.text}
      </p>
      {isFront && (
        <p className="absolute bottom-4 text-white/60 text-xs uppercase tracking-widest">
          Swipe me
        </p>
      )}
    </motion.div>
  );
}