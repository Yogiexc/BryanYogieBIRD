"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1.1]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative min-h-screen bg-earth py-20 md:py-32 overflow-hidden flex items-center"
    >
      <div className="container mx-auto px-6 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        
        <div className="relative order-2 lg:order-1 mt-12 lg:mt-0">
          <motion.div 
            style={{ scale: imgScale, y: imgY }}
            className="relative aspect-4/5 w-full rounded-sm overflow-hidden"
          >
            <Image
              src="/images/murai-batu.png"
              alt="Murai Batu"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-earth via-transparent to-transparent" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-32 sm:w-48 md:w-64 aspect-square bg-gold p-0.5 md:p-1"
          >
            <div className="relative w-full h-full">
              <Image
                src="/images/lovebird.png"
                alt="Lovebird"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="font-bebas text-gold text-xl md:text-2xl tracking-widest mb-2 md:mb-4 block">Legacy & Passion</span>
            <h2 className="font-bebas text-5xl sm:text-6xl md:text-8xl text-white leading-[0.9] mb-6 md:mb-12">
              Beyond Just Breeding,<br />
              We Raise <span className="text-gold">Nature's Symphony</span>
            </h2>
            
            <p className="font-manrope text-base md:text-xl text-white/70 leading-relaxed space-y-6">
              BryanYogie BIRD adalah peternakan dan komunitas pecinta burung yang fokus pada Murai Batu dan Lovebird berkualitas dengan perawatan penuh perhatian dan passion.
            </p>

            
            <p className="font-manrope text-white/50 mt-8 leading-relaxed max-w-lg">
              Setiap burung yang kami rawat melewati proses seleksi ketat untuk memastikan kualitas suara, fisik, dan kesehatan yang prima bagi para penghobi.
            </p>

            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-px bg-gold/30 my-12"
            />

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bebas text-white text-3xl mb-2">Quality First</h4>
                <p className="font-manrope text-sm text-white/40">Only the best bloodlines from champions.</p>
              </div>
              <div>
                <h4 className="font-bebas text-white text-3xl mb-2">Expert Care</h4>
                <p className="font-manrope text-sm text-white/40">Daily monitoring and premium nutrition.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative text */}
      <div className="absolute top-0 right-0 pointer-events-none select-none overflow-hidden translate-x-1/4 -translate-y-1/4 opacity-[0.03]">
        <h3 className="font-bebas text-[30rem] leading-none text-white whitespace-nowrap">AUTHENTIC</h3>
      </div>
    </section>
  );
}
