"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const reasons = [
    "Become Zypp franchise",
    "Join As A Zypp Rider",
    "Rent to Own",
    "Advertise Your Brand",
    "Business Partnership"
];

const ContactSection = () => {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);

  return (
    <section className="pt-16 pb-24 bg-[var(--background)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="bg-[var(--section-bg)] rounded-[3.5rem] p-10 md:p-14 border border-[var(--border)]">
            <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24 items-center">
                {/* Left Side: Text & Map */}
                <div className="space-y-10">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] leading-tight mb-6 tracking-tight">
                            Get In <span className="text-[#00D28F]">Touch!</span>
                        </h2>
                        <p className="text-[var(--text-secondary)] text-base md:text-lg font-medium max-w-sm leading-relaxed">
                            Join India's Largest EV Rental Platform and Go 100% Electric With Us.
                        </p>
                    </div>

                    <div className="flex items-center space-x-4 group cursor-pointer w-fit bg-[var(--card-bg)] p-4 pr-8 rounded-2xl shadow-sm border border-[var(--border)] transition-all hover:shadow-md">
                        <div className="w-12 h-12 bg-[#00D28F] rounded-xl flex items-center justify-center text-black shadow-lg shadow-[#00D28F]/20 group-hover:scale-105 transition-transform">
                            <Mail size={22} />
                        </div>
                        <span className="text-[var(--text-primary)] font-bold text-lg">help@zypp.app</span>
                    </div>

                    {/* Google Map Mockup */}
                    <div className="relative w-full h-[260px] rounded-[2.5rem] overflow-hidden border border-[var(--border)] shadow-xl">
                         <img 
                            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                            className="w-full h-full object-cover grayscale opacity-60 dark:opacity-40"
                            alt="Map"
                         />
                         <div className="absolute inset-0 bg-emerald-950/10" />
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                              <div className="bg-[var(--card-bg)] p-3 px-4 rounded-xl shadow-2xl flex items-center space-x-3 border border-[var(--border)]">
                                   <div className="w-8 h-8 bg-[#00D28F] rounded-lg flex items-center justify-center">
                                       <span className="text-black font-bold text-[8px]">ZYPP</span>
                                   </div>
                                   <div>
                                       <p className="text-[10px] font-bold text-[var(--text-primary)] leading-none">Zypp Electric HQ</p>
                                       <p className="text-[8px] font-medium text-[var(--text-muted)] mt-1.5 uppercase">GURGAON, HR</p>
                                   </div>
                              </div>
                              <div className="mx-auto w-3 h-3 bg-[#00D28F] rounded-full border-2 border-white dark:border-zinc-800 shadow-lg mt-1.5" />
                         </div>
                         <button className="absolute top-4 left-4 bg-[var(--card-bg)] backdrop-blur-md px-3 py-2 rounded-lg text-[10px] font-bold shadow-lg flex items-center space-x-2 border border-[var(--border)]">
                             <span className="text-[var(--text-primary)]">OPEN IN MAPS</span>
                             <span className="text-[#00D28F] font-black">↗</span>
                         </button>
                    </div>
                </div>

                {/* Right Side: Reason Selection */}
                <div className="relative">
                    <div className="bg-[var(--card-bg)] p-10 md:p-12 rounded-[3rem] border border-[var(--border)] shadow-xl relative z-10">
                        <h4 className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-10">Choose The Reason</h4>
                        <div className="grid sm:grid-cols-1 gap-y-6">
                             {reasons.map((reason) => (
                                 <label key={reason} className="flex items-center space-x-4 cursor-pointer group">
                                     <div 
                                        onClick={() => setSelectedReason(reason)}
                                        className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center flex-shrink-0 ${
                                            selectedReason === reason ? 'border-[#00D28F]' : 'border-zinc-200 dark:border-zinc-800'
                                        }`}
                                     >
                                         {selectedReason === reason && <div className="w-3 h-3 bg-[#00D28F] rounded-full" />}
                                     </div>
                                     <span className={`text-[14px] font-medium transition-colors ${
                                         selectedReason === reason ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                                     }`}>
                                         {reason}
                                     </span>
                                 </label>
                             ))}
                        </div>

                        <div className="mt-14 pt-10 border-t border-[var(--border)] text-center">
                             <p className="text-[var(--text-muted)] text-[12px] font-medium">
                                 {selectedReason ? "Ready to proceed" : "Please select a reason to continue"}
                             </p>
                             <button 
                                onClick={() => alert('Consultation Request Submitted!')}
                                className="w-full mt-6 bg-[#00D28F] text-black py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-500/10 disabled:opacity-20 transition-all hover:scale-[1.01] active:scale-[0.98]" 
                                disabled={!selectedReason}
                             >
                                 Submit Request
                             </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
