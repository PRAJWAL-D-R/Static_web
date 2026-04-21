"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MobileMockup from './MobileMockup';

const steps = [
  {
    id: 1,
    title: "Complete Your KYC",
    description: "Add your personal details like Aadhaar, PAN, and Bank details!",
  },
  {
    id: 2,
    title: "Choose Your Scooter",
    description: "Select your scooter like swappable battery scooter",
  },
  {
    id: 3,
    title: "Start Earning",
    description: "Activate your client ID and begin deliveries to earn more!",
  }
];

const StepsSection = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="pt-16 pb-24 md:pb-32 bg-[var(--section-bg)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-24">How To Join Zypp</h2>
        
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Left Side: Stepper */}
          <div className="relative py-4">
            <div className="space-y-16 relative">
                {/* Vertical Line */}
                <div className="absolute left-[8px] top-4 bottom-4 w-[2px] bg-zinc-200 dark:bg-zinc-800">
                    <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${((activeStep - 1) / (steps.length - 1)) * 100}%` }}
                        className="w-full bg-[#00D28F]"
                        transition={{ duration: 0.5 }}
                    />
                </div>

                {steps.map((step) => {
                    const isActive = activeStep === step.id;
                    const isPast = activeStep > step.id;

                    return (
                        <div 
                            key={step.id} 
                            className="relative flex items-start space-x-10 cursor-pointer group"
                            onClick={() => setActiveStep(step.id)}
                        >
                            <div className="relative flex items-center justify-center p-2 -ml-2">
                                <div className={`z-10 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                                    isActive || isPast ? 'bg-[#00D28F] border-[#00D28F]' : 'bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700'
                                }`} />
                                {isActive && (
                                    <motion.div 
                                        layoutId="ring"
                                        className="absolute inset-0 border-2 border-[#00D28F]/30 rounded-full"
                                    />
                                )}
                            </div>

                            <div className="flex flex-col transition-all">
                                <h3 className={`text-2xl md:text-3xl font-bold transition-colors ${
                                  isActive 
                                    ? 'text-[var(--text-primary)]' 
                                    : 'text-zinc-300 dark:text-zinc-700'
                                }`}>
                                    {step.title}
                                </h3>
                                <p className={`mt-3 text-sm md:text-base max-w-sm transition-all font-medium leading-relaxed ${
                                  isActive 
                                    ? 'text-[var(--text-secondary)] opacity-100' 
                                    : 'text-zinc-200 dark:text-zinc-800 opacity-0'
                                }`}>
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Download Button */}
            <div className="mt-20">
                 <button className="bg-[#00D28F] text-black px-12 py-4 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#00D28F]/20">
                     Download Now
                 </button>
            </div>

            {/* Spiral Doodle Arrow */}
            <div className="absolute right-0 top-1/2 -translate-y-full opacity-30 dark:opacity-20 hidden lg:block">
                 <svg width="220" height="120" viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 80C20 40 60 10 110 30C160 50 180 80 140 100C110 110 80 90 90 60C100 30 140 10 200 40" stroke="currentColor" strokeDasharray="8 8" strokeWidth="2" className="text-zinc-900 dark:text-zinc-800" />
                    <path d="M190 25L210 40L190 55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-zinc-900 dark:text-zinc-800" />
                 </svg>
            </div>
          </div>

          {/* Right Side: Mockup & Floating Cards */}
          <div className="relative flex justify-center items-center">
               <MobileMockup activeStep={activeStep} />
               
               <AnimatePresence mode="wait">
                   {activeStep === 2 && (
                       <motion.div 
                         initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                         className="absolute -left-10 md:-left-20 top-1/4 bg-[var(--card-bg)] p-6 rounded-3xl shadow-2xl border border-[var(--border)] z-30"
                       >
                           <p className="text-[10px] font-bold uppercase tracking-wider text-[#00D28F] mb-2 text-center">Battery Type Filter</p>
                           <p className="text-[9px] font-medium text-[var(--text-secondary)] text-center mb-4 leading-relaxed">Select Scooter Battery Type According <br /> To Your Need</p>
                           <div className="space-y-2">
                               <div className="bg-[#00D28F] text-black py-2 px-8 rounded-lg text-[9px] font-bold text-center">Charging</div>
                               <div className="bg-[var(--background)] border border-[var(--border)] py-2 px-8 rounded-lg text-[9px] font-bold text-[var(--text-muted)] text-center">Swapping</div>
                           </div>
                       </motion.div>
                   )}

                   {activeStep === 3 && (
                       <motion.div 
                         initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                         className="absolute -left-10 md:-left-20 top-1/2 bg-[var(--card-bg)] p-6 rounded-3xl shadow-2xl border border-[var(--border)] z-30"
                       >
                           <p className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A] mb-2 text-center">Choose your own Client</p>
                           <p className="text-[9px] font-medium text-[var(--text-secondary)] text-center mb-4 leading-relaxed">Select Client According To Your Time <br /> And Effort!</p>
                           <div className="space-y-2">
                               <div className="bg-[#00D28F] text-black py-2 px-8 rounded-lg text-[9px] font-bold text-center">Zomato</div>
                               <div className="bg-[var(--background)] border border-[var(--border)] py-2 px-8 rounded-lg text-[9px] font-bold text-[var(--text-muted)] text-center">Swiggy</div>
                           </div>
                       </motion.div>
                   )}
               </AnimatePresence>

               {/* Logo Badge */}
               <div className="absolute -left-16 bottom-1/4 bg-[var(--card-bg)] p-4 rounded-2xl shadow-xl shadow-black/5 z-40 border border-[var(--border)] hidden lg:block">
                   <div className="w-8 h-8 bg-[#00D28F] rounded-lg flex items-center justify-center">
                       <span className="text-black font-bold text-[8px]">ZYPP</span>
                   </div>
               </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
