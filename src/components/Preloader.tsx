"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-forest text-gold"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="font-bebas text-6xl md:text-8xl tracking-tighter mb-4">
              BRYANYOGIE BIRD
            </h1>
            <p className="font-manrope text-sm tracking-[0.5em] uppercase opacity-60">
              Premium Exotic Birds
            </p>
          </motion.div>

          <div className="absolute bottom-20 left-10 right-10 md:left-20 md:right-20">
            <div className="flex justify-between items-end mb-4">
              <span className="font-bebas text-4xl">{mounted ? Math.round(progress) : 0}%</span>
              <span className="font-manrope text-xs uppercase tracking-widest opacity-40">
                Loading Atmosphere
              </span>
            </div>
            <div className="h-px w-full bg-gold/20 relative overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="absolute top-0 left-0 h-full bg-gold shadow-[0_0_15px_rgba(212,175,55,0.8)]"
              />
            </div>
          </div>

          {/* Floating feathers effect */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            {mounted && [...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: "110%", x: `${(i * 17) % 100}%`, rotate: 0 }}
                animate={{
                  y: "-10%",
                  x: `${(i * 31) % 100}%`,
                  rotate: 360,
                }}
                transition={{
                  duration: 5 + (i % 5),
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.5,
                }}
                className="absolute text-gold text-2xl"
              >
                🪶
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
