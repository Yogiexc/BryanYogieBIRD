"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Share2, Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-forest-dark py-32 overflow-hidden border-t border-white/5">
      {/* Background Giant Text */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none select-none opacity-[0.03]">
        <h2 className="font-bebas text-[15rem] md:text-[30rem] leading-none text-center text-white whitespace-nowrap">
          BRYANYOGIE
        </h2>
      </div>

      {/* Light Rays Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-gold/5 blur-[120px] rotate-35 animate-pulse" />
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[150%] bg-forest-light/20 blur-[120px] -rotate-35 animate-pulse" />
      </div>

      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          
          <div className="space-y-8">
            <h3 className="font-bebas text-4xl text-white">BryanYogie<span className="text-gold">.</span></h3>
            <p className="font-manrope text-white/50 leading-relaxed max-w-sm">
              Cultivating the art of songbird breeding. Dedicated to quality, heritage, and the avian hobby community in Indonesia.
            </p>
            <div className="flex gap-6">
              {[Camera, Share2, Mail].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, color: "#d4af37" }}
                  className="text-white/40 transition-colors"
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-bebas text-2xl text-gold tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-4 font-manrope text-sm text-white/40">
              {["About Us", "Bird Collection", "Aviary Gallery", "Community", "Aviary Visit"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-bebas text-2xl text-gold tracking-widest uppercase">Contact Information</h4>
            <ul className="space-y-6 font-manrope text-sm text-white/50">
              <li className="flex gap-4">
                <MapPin className="text-gold shrink-0" size={20} />
                <span>Joyotakan, Serengan, Surakarta City, Central Java 57157</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-gold shrink-0" size={20} />
                <span>+62 8XX XXXX XXXX</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-gold shrink-0" size={20} />
                <span>contact@bryanyogiebird.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-32 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-manrope text-[10px] text-white/20 uppercase tracking-[0.4em]">
            &copy; 2026 BRYANYOGIE BIRD. All Rights Reserved.
          </p>
          <div className="flex gap-8 font-manrope text-[10px] text-white/20 uppercase tracking-[0.4em]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
