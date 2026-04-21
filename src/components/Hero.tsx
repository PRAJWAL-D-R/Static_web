"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';

interface ChatMessageProps {
  text: string;
  isBot?: boolean;
}

const ChatMessage = ({ text, isBot = true }: ChatMessageProps) => (
  <div className={`p-4 rounded-3xl text-xs font-medium border border-[var(--border)] shadow-sm ${
    isBot 
      ? 'bg-white dark:bg-zinc-800 rounded-tl-none text-zinc-700 dark:text-zinc-200' 
      : 'bg-[#00D28F] rounded-tr-none text-black self-end'
  }`}>
    {text}
  </div>
);

const Hero = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <section className="relative h-[95vh] md:h-screen flex items-center justify-center overflow-hidden bg-zinc-950 transition-colors duration-300">
      {/* Background Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover transition-transform duration-1000"
        style={{ 
          backgroundImage: `url('/images/delivery_hero.png')`,
          backgroundPosition: 'center 20%'
        }}
      >
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Main Copy */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-24">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold text-white mb-10 leading-tight max-w-4xl mx-auto drop-shadow-2xl"
        >
          Ditch Petrol. Go Electric with <br />
          India’s No.1 EV rental platform
        </motion.h1>

        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.5 }}
           className="flex justify-center"
        >
            <button className="bg-[#00D28F] text-black px-12 py-3.5 rounded-full font-bold text-base hover:bg-[#00D28F]/90 transition-all shadow-xl active:scale-95">
                Contact us
            </button>
        </motion.div>
      </div>

      {/* Zia AI Bot Integration */}
      <div className="fixed bottom-10 right-6 md:right-10 z-[100]">
          <AnimatePresence>
              {isChatOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20, scale: 0.9, originX: 1, originY: 1 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    className="absolute bottom-24 right-0 w-80 bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-zinc-100 dark:border-white/5"
                  >
                      {/* Chat Header */}
                      <div className="bg-[#00D28F] p-6 flex justify-between items-center text-black">
                          <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-full bg-white p-0.5 shadow-inner overflow-hidden">
                                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=ZiaHead" alt="Zia" className="w-full h-full rounded-full" />
                              </div>
                              <div>
                                  <p className="font-bold text-sm uppercase">Zia AI</p>
                                  <p className="text-[10px] font-medium opacity-70 tracking-wide">ONLINE</p>
                              </div>
                          </div>
                          <button 
                            onClick={() => setIsChatOpen(false)} 
                            className="hover:rotate-90 transition-transform p-1"
                            aria-label="Close chat"
                          >
                              <X size={20} />
                          </button>
                      </div>

                      {/* Chat Messages Area */}
                      <div className="h-64 p-6 bg-zinc-50/50 dark:bg-black/20 overflow-y-auto flex flex-col gap-4">
                          <ChatMessage text="Hello! I'm Zia. Need help switching to electric? Ask me anything! 🛵⚡" />
                      </div>

                      {/* Input Area */}
                      <div className="p-4 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-white/10 flex items-center space-x-2">
                          <input 
                            type="text" 
                            placeholder="Ask Zia..." 
                            className="flex-1 bg-zinc-100 dark:bg-white/5 rounded-full px-5 py-3 text-xs outline-none focus:ring-1 focus:ring-[#00D28F] transition-all" 
                          />
                          <button className="bg-[#00D28F] p-3 rounded-full text-black hover:scale-105 transition-all shadow-md">
                              <Send size={16} />
                          </button>
                      </div>
                  </motion.div>
              )}
          </AnimatePresence>

          {/* Trigger Pill */}
          <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="group flex items-center bg-[#00D28F] rounded-full p-2 pl-5 pr-2 shadow-2xl transition-all hover:scale-105 border-2 border-white/20 active:scale-95"
          >
              <div className="hidden sm:flex flex-col items-start mr-3">
                  <p className="text-black font-bold text-[9px] uppercase leading-tight">I'm Zia,</p>
                  <p className="text-black font-medium text-[9px] uppercase opacity-80 leading-tight">I'm here to help!</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white overflow-hidden shadow-sm p-0.5">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=ZiaHead" alt="Zia" className="w-full h-full rounded-full" />
              </div>
          </button>
      </div>

      {/* Decorative Diagonal Transition */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-20">
        <svg className="relative block w-full h-[40px] md:h-[80px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,80 C300,120 900,100 1200,60" fill="none" stroke="#00D28F" strokeWidth="6" strokeLinecap="round" />
            <path 
                d="M0,85 C300,125 900,105 1200,65 V120 H0 Z" 
                className="fill-[var(--background)] transition-colors duration-500"
            />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
