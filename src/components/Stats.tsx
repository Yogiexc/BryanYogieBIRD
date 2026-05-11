"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { label: "Total Birds", value: 250, suffix: "+" },
  { label: "Happy Customers", value: 120, suffix: "+" },
  { label: "Years Experience", value: 1, suffix: "" },
  { label: "Community Members", value: 500, suffix: "+" },
];

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalFrames = duration * 60;
      let frame = 0;

      const timer = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(end * (1 - Math.pow(1 - progress, 3))); // Ease out cubic
        
        setCount(currentCount);

        if (frame === totalFrames) clearInterval(timer);
      }, 1000 / 60);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  return (
    <section className="bg-forest py-20 md:py-32">
      <div className="container mx-auto px-6 md:px-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="font-bebas text-4xl sm:text-6xl md:text-8xl text-gold mb-1 md:mb-2 flex justify-center items-center gap-1 group-hover:scale-110 transition-transform duration-500">
                <Counter value={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              <div className="font-manrope text-[10px] md:text-sm text-white/40 uppercase tracking-[0.2em] md:tracking-[0.3em] font-medium group-hover:text-white/60 transition-colors">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

