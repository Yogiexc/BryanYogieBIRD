"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const menuItems = [
  "Home",
  "About",
  "Birds",
  "Gallery",
  "Aviary",
  "Community",
  "Contact",
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const targetId = id === "home" ? "top" : id.toLowerCase();
    const element = document.getElementById(targetId);
    
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    
    // Fallback for "Aviary" if pointing to birds
    if (id === "Aviary") {
      document.getElementById("birds")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-100 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-bebas text-3xl text-white tracking-wider"
        >
          BRYANYOGIE<span className="text-gold">.</span>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setIsOpen(true)}
          className="p-2 text-white hover:text-gold transition-colors"
        >
          <Menu size={32} />
        </motion.button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-110 bg-forest-dark flex flex-col items-center justify-center"
          >
            {/* Background Tropical Gradient */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-900 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-12 p-2 text-white hover:text-gold transition-colors"
            >
              <X size={40} />
            </button>

            <ul className="flex flex-col items-center gap-4">
              {menuItems.map((item, index) => (
                <li key={item} className="overflow-hidden">
                    <motion.a
                      href={`#${item.toLowerCase()}`}
                      onClick={(e) => handleScroll(e, item)}
                      initial={{ y: 100 }}
                      animate={{ y: 0 }}
                      transition={{
                        delay: 0.2 + index * 0.1,
                        duration: 0.8,
                        ease: [0.33, 1, 0.68, 1],
                      }}
                      className="font-bebas text-5xl sm:text-6xl md:text-8xl text-white hover:text-gold transition-colors block leading-tight"
                    >
                      {item}
                    </motion.a>
                </li>
              ))}
            </ul>

            <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end border-t border-white/10 pt-8">
              <div className="font-manrope text-xs text-white/40 uppercase tracking-[0.3em]">
                Surakarta, Central Java
              </div>
              <div className="flex gap-8 font-manrope text-xs text-white uppercase tracking-widest">
                <a href="#" className="hover:text-gold">Instagram</a>
                <a href="#" className="hover:text-gold">WhatsApp</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
