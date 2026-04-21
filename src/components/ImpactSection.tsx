"use client";

import React from 'react';
import { motion } from 'framer-motion';

const ImpactSection = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/impact_bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 text-center px-6">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white/80 font-bold text-lg mb-4 uppercase tracking-widest"
          >
            Total Zypp Pilots
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-7xl md:text-[10rem] font-black text-white mb-6 tracking-tighter drop-shadow-2xl"
          >
            20000+
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-2xl md:text-3xl font-bold max-w-2xl mx-auto italic"
          >
            "Transforming their monthly savings"
          </motion.p>
          
          {/* Carousel Dots mockup */}
          <div className="flex justify-center space-x-3 mt-16">
              {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className={`w-2.5 h-2.5 rounded-full ${i === 4 ? 'bg-[#00D28F] scale-125' : 'bg-white/30'}`} />
              ))}
          </div>
      </div>
    </section>
  );
};

export default ImpactSection;
