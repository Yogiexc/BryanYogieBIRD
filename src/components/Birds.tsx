"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const categories = [
  {
    title: "Murai Batu Champion",
    desc: "National level champion bloodline with superior mental and vocal stamina.",
    age: "2+ Years",
    quality: "Elite",
    size: "col-span-1 md:col-span-2 row-span-2",
    image: "/images/murai-champion.png",
  },
  {
    title: "Lovebird Blue Mutation",
    desc: "Stunning blue and violet mutations. High aesthetic value for collectors.",
    age: "8 Months",
    quality: "Exotic",
    size: "col-span-1 row-span-1",
    image: "/images/lovebird-blue.png",
  },
  {
    title: "Singing Murai Batu",
    desc: "Trained vocalists with wide variety of masteran songs.",
    age: "1.5 Years",
    quality: "Platinum",
    size: "col-span-1 row-span-1",
    image: "/images/murai-singing.png",
  },
  {
    title: "Aviary Breeding Pairs",
    desc: "Successful breeding pairs with proven healthy offspring.",
    age: "Mature",
    quality: "Professional",
    size: "col-span-1 md:col-span-1 row-span-1",
    image: "/images/aviary-view.png",
  },
  {
    title: "Young Lovebird Duo",
    desc: "Perfectly socialized pairs ready for their new home.",
    age: "4-6 Months",
    quality: "Premium",
    size: "col-span-1 md:col-span-2 row-span-1",
    image: "/images/lovebird.png",
  },
];


export default function Birds() {
  return (
    <section id="birds" className="bg-forest py-20 md:py-32 px-6 md:px-20">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="font-bebas text-gold text-xl md:text-2xl tracking-widest mb-2 md:mb-4 block">Exotic Collection</span>
            <h2 className="font-bebas text-5xl sm:text-6xl md:text-8xl text-white leading-none uppercase">
              The <span className="text-gold">Avian</span> Selection
            </h2>
          </div>
          <div className="font-manrope text-white/40 uppercase tracking-widest text-[10px] md:text-xs max-w-xs md:text-right">
            Handpicked premium birds for discerning hobbyists and professional breeders.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">

          {categories.map((bird, i) => (
            <motion.div
              key={bird.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`group relative rounded-sm overflow-hidden bg-forest-light border border-white/5 ${bird.size}`}
            >
              <Image
                src={bird.image}
                alt={bird.title}
                fill
                className="object-cover opacity-50 group-hover:scale-110 group-hover:opacity-80 transition-all duration-1000 ease-out"
              />
              
              <div className="absolute inset-0 bg-linear-to-t from-forest via-forest/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bebas text-gold text-xl">{bird.quality}</span>
                  <span className="font-manrope text-[10px] text-white/40 uppercase tracking-widest">{bird.age}</span>
                </div>
                <h3 className="font-bebas text-4xl text-white mb-2 group-hover:text-gold transition-colors">{bird.title}</h3>
                <p className="font-manrope text-sm text-white/60 max-w-[280px] line-clamp-2">
                  {bird.desc}
                </p>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
