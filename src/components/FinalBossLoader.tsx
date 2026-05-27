"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import MagicRings from "./MagicRings";

export default function FinalBossLoader({ onComplete }: { onComplete?: () => void }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const audio = new Audio("/engine.mp3");
    audio.volume = 0.5;

    setTimeout(() => {
      audio.play().catch(() => {});
    }, 400);

    setTimeout(() => {
      setLoading(false);
      if (onComplete) onComplete();
    }, 5500);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >

          {/* MAGIC RINGS FROM BEFORE (Behind Everything) */}
          <div className="absolute inset-0 z-0">
            <MagicRings 
               color="#ff0000" 
               colorTwo="#3b82f6"
               speed={1.5}
               scaleRate={0.2}
               baseRadius={0.4}
               clickBurst={true}
               followMouse={true}
            />
          </div>

          {/* 🌧️ Rain Overlay */}
          <motion.div
            className="absolute inset-0 opacity-10 pointer-events-none z-10"
            animate={{ y: ["-10%", "10%"] }}
            transition={{ repeat: Infinity, duration: 1 }}
            style={{
              background:
                "repeating-linear-gradient(to bottom, white 0px, white 2px, transparent 4px)"
            }}
          />

          {/* 🌫️ Fog */}
          <motion.div
            className="absolute w-full h-full bg-gradient-to-t from-black via-gray-900 to-black pointer-events-none z-10"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />

          {/* 💨 SMOKE EFFECT */}
          <motion.div
            className="absolute bottom-0 w-full h-[500px] bg-white/[0.03] blur-[100px] rounded-full pointer-events-none z-10"
            animate={{ 
              x: [-100, 100, -50, 50, -100],
              y: [50, 0, 30, -20, 50],
              opacity: [0.3, 0.6, 0.3] 
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          />

          {/* 🔆 Spotlight (TOP LIGHT) */}
          <div className="absolute top-20 w-[800px] h-[400px] bg-white/5 blur-[120px] rounded-full pointer-events-none z-10" />

          {/* 🔵 Ambient Blue Glow */}
          <div className="absolute w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none z-10" />

          {/* 🚗 Car Image (NO BACKGROUND via mix-blend-screen) */}
          <motion.img
            src="/car.png"
            alt="car"
            className="w-[700px] max-w-[95%] object-contain brightness-125 contrast-150 drop-shadow-[0_0_40px_rgba(0,0,0,0.8)] relative z-20 pointer-events-none mix-blend-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
          />

          {/* 💡 HEADLIGHTS (RED AND WHITE BLINKING) */}
          <div className="absolute flex justify-between w-[580px] pointer-events-none z-20 mix-blend-screen">

            {/* LEFT */}
            <motion.div
              className="w-40 h-16 blur-[20px] rounded-full"
              animate={{ 
                opacity: [0.4, 1, 0.4], 
                scale: [1, 1.3, 1],
                backgroundColor: ["#ff0000", "#ffffff", "#ff0000"]
              }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
            />

            {/* RIGHT */}
            <motion.div
              className="w-40 h-16 blur-[20px] rounded-full"
              animate={{ 
                opacity: [0.4, 1, 0.4], 
                scale: [1, 1.3, 1],
                backgroundColor: ["#ff0000", "#ffffff", "#ff0000"]
              }}
              transition={{ repeat: Infinity, duration: 0.8, delay: 0.1, ease: "easeInOut" }}
            />

          </div>

          {/* 🏎️ REV PUSH EFFECT */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-20"
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 0.2 }}
          />

          {/* 🔥 ROAD REFLECTION */}
          <motion.div
            className="absolute bottom-10 w-[500px] h-16 bg-red-500 blur-3xl rounded-full pointer-events-none z-10"
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />

          {/* 📳 CAMERA SHAKE */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-20"
            animate={{ x: [0, -2, 2, -1, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.3 }}
          />

          {/* 🏷️ BRAND NAME */}
          <motion.h1
            className="absolute bottom-28 text-white text-2xl tracking-[0.5em] font-bold pointer-events-none z-30 drop-shadow-2xl"
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: [0, 1, 1], letterSpacing: ["0.2em", "0.5em"] }}
            transition={{ duration: 2 }}
          >
            RIDECOVAI
          </motion.h1>

          {/* ✨ TAGLINE */}
          <motion.p
            className="absolute bottom-16 text-white text-xs tracking-widest pointer-events-none z-30"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            IGNITING YOUR RIDE...
          </motion.p>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
