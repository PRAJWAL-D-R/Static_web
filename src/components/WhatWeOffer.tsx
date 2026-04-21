"use client";

import React from 'react';
import { motion } from 'framer-motion';

const offers = [
  {
    title: "EV for Deliveries",
    description: "Get Dedicated Rider for Last Mile Deliveries",
    image: "/images/offer_1.png"
  },
  {
    title: "2 Wheeler Rentals",
    description: "Save on Petrol Cost, Rent a E-scooter",
    image: "/images/offer_2.png"
  },
  {
    title: "3 Wheeler Rentals",
    description: "Ensure Big Orders Delivered Emission-Free",
    image: "/images/offer_3.png"
  }
];

const WhatWeOffer = () => {
  return (
    <section className="pt-16 pb-24 bg-[var(--background)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black text-[var(--text-primary)] mb-6"
        >
          What We Offer
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[var(--text-secondary)] max-w-2xl mx-auto mb-16 font-medium"
        >
          Explore categories of services that meet your goals of saving money and reducing emissions
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => (
             <motion.div 
               key={offer.title}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.2 }}
               className="group bg-[var(--card-bg)] rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-white/5 shadow-xl hover:shadow-2xl transition-all"
             >
                <div className="h-64 overflow-hidden relative">
                    <img 
                        src={offer.image} 
                        alt={offer.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </div>
                <div className="p-8 pb-12">
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">{offer.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm font-medium leading-relaxed">
                        {offer.description}
                    </p>
                </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;
