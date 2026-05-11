"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import Image from "next/image";

import { useState, useEffect } from "react";

const galleryImages = [
  "/images/murai-champion.png",
  "/images/lovebird-blue.png",
  "/images/murai-singing.png",
  "/images/aviary-view.png",
  "/images/murai-batu.png",
  "/images/lovebird.png",
  "/images/emblem.png",
  "/images/murai-champion.png",
  "/images/lovebird-blue.png",
  "/images/murai-singing.png",
];

export default function Gallery() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <section id="gallery" className="relative bg-earth py-20 md:py-40 flex items-center justify-center text-gold font-bebas text-2xl">
      Initializing Gallery...
    </section>
  );

  return (
    <section id="gallery" className="relative bg-earth py-20 md:py-40 overflow-hidden">
      {/* Cinematic Overlays */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-gold/5 blur-[150px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-forest-light/10 blur-[150px] animate-pulse" />
        
        {/* Film Dust/Grain Layer */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      </div>

      <div className="container mx-auto px-6 mb-12 md:mb-24 text-center relative z-10">
        <span className="font-bebas text-gold text-xl md:text-2xl tracking-widest mb-2 md:mb-4 block underline underline-offset-8">Cinematic Gallery</span>
        <h2 className="font-bebas text-6xl md:text-9xl text-white uppercase leading-none">
          Moments In <br className="md:hidden" /> <span className="text-gold">The Aviary</span>
        </h2>
      </div>



      <div className="w-full">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          modules={[EffectCoverflow, Autoplay, Pagination]}
          className="w-full py-12"
        >
          {galleryImages.map((src, index) => (
            <SwiperSlide 
              key={index} 
              className="w-[280px] h-[380px] sm:w-[400px] sm:h-[550px] md:w-[600px] md:h-[800px] bg-forest-light overflow-hidden rounded-sm border border-white/10 group/slide"
            >
              <Image
                src={src}
                alt={`Gallery ${index}`}
                fill
                className="object-cover group-hover/slide:scale-110 transition-transform duration-[2s] ease-out"
              />
              {/* Cinematic Vignette Overlay */}
              <div className="absolute inset-0 bg-radial-[at_center] from-transparent via-black/20 to-black/80 opacity-60" />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-8 left-8 right-8 translate-y-4 group-hover/slide:translate-y-0 opacity-0 group-hover/slide:opacity-100 transition-all duration-700">
                <span className="font-bebas text-gold text-xl block mb-2">Scene 0{index + 1}</span>
                <p className="font-manrope text-white/60 text-sm uppercase tracking-widest">Natural Habitat Observation</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="container mx-auto mt-20 flex justify-center">
        <div className="flex gap-4 items-center opacity-30 font-manrope text-[10px] uppercase tracking-[0.5em] text-white">
          <span>Explore</span>
          <div className="w-20 h-px bg-white" />
          <span>Cinematics</span>
        </div>
      </div>
    </section>
  );
}
