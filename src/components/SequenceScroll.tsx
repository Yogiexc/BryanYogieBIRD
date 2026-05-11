"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const frameCount = 121; // Based on existing files
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Text Animations
  const titleOpacity = useTransform(smoothProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const titleScale = useTransform(smoothProgress, [0, 0.2], [1, 1.1]);
  
  const text1Opacity = useTransform(smoothProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const text1X = useTransform(smoothProgress, [0.25, 0.3], [-50, 0]);
  
  const text2Opacity = useTransform(smoothProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const text2X = useTransform(smoothProgress, [0.55, 0.6], [50, 0]);
  
  const text3Opacity = useTransform(smoothProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const text3Y = useTransform(smoothProgress, [0.85, 0.9], [50, 0]);

  // Preload Images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      const promises = [];

      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const frameIndex = i.toString().padStart(3, "0");
        img.src = `/sequence/bird-frame-${frameIndex}.jpg`;
        const promise = new Promise((resolve) => {
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null); // Handle missing frames
        });
        promises.push(promise);
        loadedImages.push(img);
      }

      await Promise.all(promises);
      setImages(loadedImages);
      setIsLoaded(true);
    };

    preloadImages();
  }, []);

  // Render Canvas
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.scale(dpr, dpr);
      
      // Re-render current frame on resize
      render(smoothProgress.get());
    };

    const render = (progress: number) => {
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(progress * (frameCount - 1))
      );
      const img = images[frameIndex];

      if (img && img.complete) {
        const canvasWidth = window.innerWidth;
        const canvasHeight = window.innerHeight;

        // Image "cover" logic
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
          drawHeight = canvasHeight;
          drawWidth = canvasHeight * imgRatio;
          offsetX = (canvasWidth - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawWidth = canvasWidth;
          drawHeight = canvasWidth / imgRatio;
          offsetX = 0;
          offsetY = (canvasHeight - drawHeight) / 2;
        }

        context.clearRect(0, 0, canvasWidth, canvasHeight);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    window.addEventListener("resize", updateCanvasSize);
    updateCanvasSize();

    const unsubscribe = smoothProgress.on("change", (latest) => {
      render(latest);
    });

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      unsubscribe();
    };
  }, [isLoaded, images, smoothProgress]);


  return (
    <section ref={containerRef} className="relative h-[400vh] w-full bg-forest">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        
        {/* Storytelling Text Overlays */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-4 md:px-20">
          
          {/* 0% - 20% Scroll */}
          <motion.div 
            style={{ opacity: titleOpacity, scale: titleScale }}
            className="text-center"
          >
            <h1 className="font-bebas text-5xl sm:text-7xl md:text-[10rem] lg:text-[12rem] leading-none text-gold drop-shadow-2xl px-4">
              BRYANYOGIE BIRD
            </h1>
            <p className="font-manrope text-sm sm:text-lg md:text-2xl uppercase tracking-[0.2em] md:tracking-[0.4em] text-white/80 mt-2">
              Premium Exotic Bird Breeder
            </p>
          </motion.div>

          {/* 30% Scroll */}
          <motion.div 
            style={{ opacity: text1Opacity, x: text1X }}
            className="absolute left-6 md:left-20 max-w-[80%] md:max-w-xl text-left"
          >
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-8xl text-white">
              Raised With <span className="text-gold">Passion</span>
            </h2>
            <p className="font-manrope text-sm sm:text-base md:text-lg text-white/60 mt-2 md:mt-4 leading-relaxed">
              Every bird is a masterpiece of nature, nurtured with expertise and unconditional love.
            </p>
          </motion.div>

          {/* 60% Scroll */}
          <motion.div 
            style={{ opacity: text2Opacity, x: text2X }}
            className="absolute right-6 md:right-20 max-w-[80%] md:max-w-xl text-right"
          >
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-8xl text-white">
              Murai Batu • Lovebird
            </h2>
            <p className="font-manrope text-sm sm:text-base md:text-lg text-white/60 mt-2 md:mt-4 leading-relaxed">
              Specializing in premium bloodlines and exceptional songbird quality since 2023.
            </p>
          </motion.div>

          {/* 90% Scroll */}
          <motion.div 
            style={{ opacity: text3Opacity, y: text3Y }}
            className="text-center px-4"
          >
            <h2 className="font-bebas text-4xl sm:text-5xl md:text-8xl text-white mb-4 md:mb-8">
              Discover The Beauty
            </h2>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="pointer-events-auto bg-gold hover:bg-gold-light text-forest px-6 py-3 md:px-10 md:py-4 font-bebas text-xl md:text-2xl transition-colors"
            >
              Explore Collection
            </motion.button>
          </motion.div>

        </div>


        {/* Ambient Overlay */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="font-manrope text-[10px] uppercase tracking-widest text-white">Scroll to immerse</span>
          <div className="w-px h-12 bg-linear-to-b from-gold to-transparent" />
        </div>
      </div>
    </section>
  );
}
