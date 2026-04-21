"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Activity, Headphones } from 'lucide-react';

const stats = [
    { label: "110 Mn+ Deliveries Done with our EVs", pos: "top-1/4 left-0", color: "bg-red-400" },
    { label: "2 lakh+ Lives Impacted with...", pos: "top-0 right-1/4", color: "bg-[#00D28F]" },
    { label: "55Mn+ Kgs of carbon reduced", pos: "bottom-1/4 right-0", color: "bg-orange-400" },
];

const cards = [
    { title: "IOT Enabled", desc: "Get real-time tracking of vehicles deployed", Icon: Cpu },
    { title: "Robust EV Infra", desc: "Get extensive network of swapping stations", Icon: Zap },
    { title: "90%+ uptime", desc: "AI powered vehicle maintenance", Icon: Activity },
    { title: "24/7 Support", desc: "AI-Enabled Chatbot for ticket resolution", Icon: Headphones },
];

const FeaturesSection = () => {
  return (
    <section className="pt-16 pb-24 bg-[var(--background)] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[var(--text-primary)] mb-4 tracking-tight">Why Will You Choose Zypp Electric</h2>
        <p className="text-[var(--text-secondary)] max-w-4xl mx-auto text-sm font-medium leading-relaxed mb-20 px-4 md:px-20">
            Zypp Electric is India's leading EV Rental platform, offering electric scooters on rent that reduce pollution, save fuel costs, and boost your daily earnings. Every ride you take helps make India cleaner, greener, and more sustainable.
        </p>

        {/* Circular Infographic */}
        <div className="relative h-[450px] mb-32 flex items-center justify-center">
            {/* The Green Ring */}
            <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-full border-[12px] border-[#00D28F]/10 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-[12px] border-[#00D28F] border-t-transparent border-l-transparent -rotate-45" />
                <div className="text-center z-10">
                    <p className="text-5xl font-bold text-[#00D28F]">20k+</p>
                    <p className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider mt-2">Active Riders</p>
                </div>
            </div>

            {/* Floating Stats */}
            {stats.map((stat, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className={`absolute ${stat.pos} bg-[var(--card-bg)] shadow-2xl rounded-2xl p-5 border border-[var(--border)] max-w-[150px] text-left z-20`}
                >
                    <div className={`w-8 h-8 ${stat.color} rounded-full flex items-center justify-center text-white mb-3 shadow-lg shadow-black/5`}>
                         <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                    <p className="text-[9px] font-bold text-[var(--text-primary)] leading-tight">{stat.label}</p>
                    <p className="text-[8px] text-[var(--text-muted)] mt-1.5 font-medium">July 25, 2024</p>
                </motion.div>
            ))}

            {/* Avatars */}
            <div className="absolute bottom-10 left-1/3 w-10 h-10 rounded-full border-4 border-white dark:border-zinc-800 shadow-lg overflow-hidden bg-zinc-200">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=1" alt="user" />
            </div>
            <div className="absolute top-10 left-1/4 w-10 h-10 rounded-full border-4 border-white dark:border-zinc-800 shadow-lg overflow-hidden bg-zinc-200">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=2" alt="user" />
            </div>
            <div className="absolute top-1/2 right-1/4 w-10 h-10 rounded-full border-4 border-white dark:border-zinc-800 shadow-lg overflow-hidden bg-zinc-200">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=3" alt="user" />
            </div>
        </div>

        {/* Feature Cards Bottom */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cards.map((card, i) => (
                <div key={i} className="bg-[var(--card-bg)] p-8 rounded-[2rem] border border-[var(--border)] shadow-sm hover:shadow-xl transition-all text-center">
                    <div className="w-14 h-14 mx-auto bg-emerald-50 dark:bg-emerald-500/5 rounded-2xl flex items-center justify-center text-[#00D28F] mb-6">
                         <card.Icon size={28} />
                    </div>
                    <h4 className="text-sm font-bold text-[var(--text-primary)] mb-2 uppercase tracking-wide">{card.title}</h4>
                    <p className="text-[10px] text-[var(--text-secondary)] font-medium leading-relaxed">{card.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
