"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MessageSquare, Users, Award, Heart } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Expert Community",
    desc: "Join a network of professional breeders and passionate songbird hobbyists.",
  },
  {
    icon: MessageSquare,
    title: "Consultation",
    desc: "Get direct advice on bird nutrition, masteran techniques, and habitat care.",
  },
  {
    icon: Award,
    title: "Champion Heritage",
    desc: "Access exclusive bloodlines that have dominated national competitions.",
  },
  {
    icon: Heart,
    title: "Nurturing Care",
    desc: "We prioritize the health and psychological well-being of every bird.",
  },
];

export default function Community() {
  return (
    <section id="community" className="bg-forest-dark py-32 px-6 md:px-20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest-light/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-24">
          <span className="font-bebas text-gold text-2xl tracking-widest mb-4 block underline underline-offset-8">The Fellowship</span>
          <h2 className="font-bebas text-6xl md:text-9xl text-white uppercase leading-none">
            Join The <span className="text-gold">Tribe</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group bg-forest p-10 border border-white/5 hover:border-gold/30 transition-all duration-500 rounded-sm"
            >
              <div className="w-16 h-16 bg-gold/10 flex items-center justify-center text-gold mb-8 group-hover:bg-gold group-hover:text-forest transition-colors duration-500">
                <item.icon size={32} />
              </div>
              <h3 className="font-bebas text-3xl text-white mb-4 group-hover:text-gold transition-colors">{item.title}</h3>
              <p className="font-manrope text-sm text-white/40 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-32 relative h-[500px] w-full rounded-sm overflow-hidden group"
        >
          <Image
            src="/images/aviary-view.png"
            alt="Community Aviary"
            fill
            className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-[3s] ease-out"
          />
          <div className="absolute inset-0 bg-linear-to-t from-forest-dark via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <h4 className="font-bebas text-4xl md:text-6xl text-white mb-6">Experience Excellence</h4>
            <p className="font-manrope text-white/60 max-w-xl mb-10 text-sm md:text-base leading-relaxed">
              We don't just breed birds; we cultivate a legacy. Our aviary is a testament to the harmony between nature and human dedication.
            </p>
            <button className="bg-gold text-forest px-10 py-4 font-bebas text-2xl hover:bg-gold-light transition-colors">
              Join Our Whatsapp Group
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
