"use client";

import { motion } from "framer-motion";
import { MessageCircle, Clock, Map as MapIcon, ChevronRight } from "lucide-react";

export default function Location() {
  return (
    <section id="contact" className="relative bg-earth py-20 md:py-32 px-6 md:px-20 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div>
            <span className="font-bebas text-gold text-xl md:text-2xl tracking-widest mb-2 md:mb-4 block">Visit Our Aviary</span>
            <h2 className="font-bebas text-5xl sm:text-6xl md:text-8xl text-white mb-8 md:mb-12">Find Us in <span className="text-gold">Surakarta</span></h2>
            
            <div className="space-y-8 md:space-y-12">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex gap-4 md:gap-8 group"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-forest transition-colors duration-500 shrink-0">
                  <MapIcon size={24} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <h4 className="font-bebas text-2xl md:text-3xl text-white mb-1 md:mb-2">Location Address</h4>
                  <p className="font-manrope text-sm md:text-base text-white/50 leading-relaxed">
                    CR59+343, RT.2/RW.3,<br />
                    Joyotakan, Serengan, Surakarta City,<br />
                    Central Java 57157
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex gap-4 md:gap-8 group"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-forest transition-colors duration-500 shrink-0">
                  <Clock size={24} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <h4 className="font-bebas text-2xl md:text-3xl text-white mb-1 md:mb-2">Aviary Hours</h4>
                  <p className="font-manrope text-sm md:text-base text-white/50 leading-relaxed">
                    Monday - Saturday: 08:00 - 17:00<br />
                    Sunday: By Appointment Only
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-4 md:gap-8 group"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-500 shrink-0">
                  <MessageCircle size={24} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <h4 className="font-bebas text-2xl md:text-3xl text-white mb-1 md:mb-2">Instant Support</h4>
                  <p className="font-manrope text-sm md:text-base text-white/50 mb-2 md:mb-4">Chat with our experts for bird care and availability.</p>
                  <a 
                    href="https://wa.me/628XXXXXXXXXX" 
                    className="inline-flex items-center gap-2 font-bebas text-lg md:text-xl text-emerald-500 hover:text-emerald-400 transition-colors"
                  >
                    WhatsApp Chat <ChevronRight size={18} />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="relative h-[400px] md:h-[600px] rounded-sm overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000">

            {/* Google Maps Embed Placeholder - using a styled iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.8966203403247!2d110.8143431!3d-7.5862744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a166299b925b3%3A0xc0d7c0827e69d7b4!2sJoyotakan%2C%20Serengan%2C%20Surakarta%20City%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1715400000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.6) contrast(1.2)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            <div className="absolute top-6 left-6 bg-forest p-6 border border-gold/20 rounded-sm shadow-2xl max-w-xs">
              <h5 className="font-bebas text-2xl text-white mb-2">Visit Invitation</h5>
              <p className="font-manrope text-[10px] text-white/40 uppercase tracking-widest mb-4 leading-relaxed">
                Please notify us 24 hours in advance for the best experience.
              </p>
              <button className="w-full py-3 bg-gold text-forest font-bebas text-lg hover:bg-gold-light transition-colors">
                Book a Visit
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
