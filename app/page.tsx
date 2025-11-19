"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import LoveCards from "./components/LoveCards";
import NoiseOverlay from "./components/NoiseOverlay";
import OpeningTransition from "./components/OpeningTransition";

const PHRASES = [
  "I love you",
  "My Everything",
  "Forever & Always",
  "My Sunshine",
  "You are Perfect",
  "❤️",
];

interface Heart {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [isPressed, setIsPressed] = useState(false);

  const addHeart = useCallback((x: number, y: number, burst = false) => {
    const count = burst ? 10 : 1;
    
    for (let i = 0; i < count; i++) {
      const id = Date.now() + Math.random();
      const offsetX = burst ? (Math.random() - 0.5) * 100 : 0;
      const offsetY = burst ? (Math.random() - 0.5) * 100 : 0;
      
      const newHeart: Heart = {
        id,
        x: x + offsetX,
        y: y + offsetY,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 1,
      };

      setHearts((prev) => [...prev, newHeart]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 1000);
    }
  }, []);

  const handleGlobalClick = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    let clientX, clientY;
    
    if ('touches' in e) {
        if (e.touches.length > 0) {
             clientX = e.touches[0].clientX;
             clientY = e.touches[0].clientY;
        } else {
            return; 
        }
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }

    // Don't spawn heart if clicking on interactive elements
    const target = e.target as HTMLElement;
    if (target.closest('.card-stack') || target.closest('button') || target.closest('.no-heart-spawn')) return;

    addHeart(clientX, clientY);
  };

  const cyclePhrase = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
    addHeart(window.innerWidth / 2, window.innerHeight / 2, true);
  };

  const handleMainHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 200);
    addHeart(e.clientX, e.clientY, true);
  };

  // Wrapper for LoveCards to trigger burst
  const handleCardSwipe = (x: number, y: number) => {
      addHeart(x, y, true);
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-start pt-20 pb-10 bg-gradient-to-br from-rose-100 via-pink-50 to-orange-50 overflow-hidden relative select-none"
      onClick={handleGlobalClick}
    >
      <AnimatePresence>
        {showIntro && <OpeningTransition onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <NoiseOverlay />
      
      {/* Ambient background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob pointer-events-none"></div>
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob [animation-delay:2s] pointer-events-none"></div>
      <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob [animation-delay:4s] pointer-events-none"></div>

      {/* Floating Hearts Layer */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-rose-500 animate-float-up pointer-events-none z-50"
          style={{
            left: heart.x,
            top: heart.y,
            transform: `rotate(${heart.rotation}deg) scale(${heart.scale})`,
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
          >
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.312 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        </div>
      ))}

      <main className="relative z-10 flex flex-col items-center justify-center gap-6 px-4 w-full max-w-md mx-auto">
        {/* Main Heart */}
        <div 
            className="relative cursor-pointer group no-heart-spawn"
            onClick={handleMainHeartClick}
        >
          <div className={`absolute inset-0 bg-rose-400 blur-2xl rounded-full transition-opacity duration-300 ${isPressed ? 'opacity-60' : 'opacity-20 animate-pulse'}`}></div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`w-24 h-24 text-rose-500 drop-shadow-xl transition-transform duration-200 ${isPressed ? 'scale-90' : 'animate-bounce-slow group-hover:scale-110'}`}
          >
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.312 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        </div>

        {/* Dynamic Text */}
        <div 
            className="cursor-pointer transition-transform active:scale-95 flex flex-col items-center no-heart-spawn"
            onClick={cyclePhrase}
        >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-rose-900/90 drop-shadow-sm font-[family-name:var(--font-geist-sans)] text-center select-none min-h-[60px]">
            {PHRASES[phraseIndex]}
            </h1>
        </div>

        {/* Swipable Cards */}
        <div className="w-full card-stack no-heart-spawn">
            <LoveCards onSwipe={handleCardSwipe} />
        </div>

      </main>
    </div>
  );
}
