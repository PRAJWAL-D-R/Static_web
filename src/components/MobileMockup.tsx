"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft,
  MoreVertical,
} from 'lucide-react';

interface MockupProps {
  activeStep: number;
}

const MobileMockup: React.FC<MockupProps> = ({ activeStep }) => {
  return (
    <div className="relative w-full max-w-[300px] mx-auto aspect-[9/18.5] bg-[#111] rounded-[3.5rem] p-2.5 shadow-[0_0_100px_-20px_rgba(0,210,143,0.3)] border-[6px] border-gray-800 transition-all duration-300">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-gray-800 rounded-b-2xl z-20"></div>
      
      {/* Inner Screen */}
      <div className="relative h-full w-full bg-white dark:bg-gray-950 rounded-[2.8rem] overflow-hidden transition-colors duration-300">
        {/* Status Bar */}
        <div className="h-6 w-full flex justify-between items-center px-8 pt-1.5 bg-[#00D28F]/10">
            <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">11:07</span>
            <div className="flex items-center space-x-1.5">
                <div className="w-3 h-3 rounded-full border border-gray-300 dark:border-gray-700" />
                <div className="w-5 h-2.5 rounded-sm bg-gray-300 dark:bg-gray-700" />
            </div>
        </div>

        <div className="h-[calc(100%-24px)] w-full overflow-hidden">
            <AnimatePresence mode="wait">
                {activeStep === 1 && (
                    <motion.div key="sc1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col pt-4">
                        <div className="px-6 space-y-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-[#00D28F] rounded flex items-center justify-center text-white text-[10px] font-black">OK</div>
                                <span className="font-bold text-xs text-gray-900 dark:text-white">Driver</span>
                            </div>
                            <div className="bg-[#00D28F]/10 p-6 rounded-[2rem] space-y-4">
                                <h2 className="text-xl font-black text-gray-900 dark:text-white leading-tight">Deliver Delights <br />To Customers</h2>
                                <p className="text-[10px] text-gray-700 dark:text-gray-400 font-medium">Become a partner and start earning today.</p>
                                <div className="w-full aspect-square bg-white dark:bg-gray-900 rounded-2xl p-2 flex items-center justify-center border border-gray-100 dark:border-white/5 shadow-sm">
                                     <img src="/images/delivery_boy.png" className="w-full h-full object-contain" />
                                </div>
                            </div>
                            <button className="w-full bg-[#00D28F] text-black py-4 rounded-xl font-black text-xs hover:scale-[1.02] active:scale-95 transition-all">JOIN AS PARTNER</button>
                        </div>
                    </motion.div>
                )}

                {activeStep === 2 && (
                    <motion.div key="sc2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-gray-50/50 dark:bg-black/20">
                        <header className="px-5 py-6 bg-[#00D28F] text-white">
                             <div className="flex justify-between items-center mb-4">
                                 <ArrowLeft size={16} />
                                 <MoreVertical size={16} />
                             </div>
                             <h2 className="font-bold text-sm">Scooter Selection</h2>
                             <div className="flex items-center justify-between mt-4">
                                  <div className="flex -space-x-1">
                                      {[1,2].map(i => <div key={i} className={`w-3 h-3 rounded-full border border-white ${i === 1 ? 'bg-white' : 'bg-[#00D28F]'}`} />)}
                                  </div>
                                  <p className="text-[8px] font-bold">Select Scooter Hub</p>
                             </div>
                        </header>
                        <div className="px-3 py-4 space-y-3">
                             <div className="flex space-x-1.5 overflow-x-auto pb-2 noscroll">
                                 {['All Pilot', 'Speed', 'Battery'].map((f, i) => (
                                     <div key={f} className={`px-4 py-1.5 rounded-full text-[8px] font-bold whitespace-nowrap ${i === 0 ? 'bg-[#00D28F] text-white shadow-lg shadow-emerald-500/20' : 'bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/5 text-gray-500 dark:text-gray-400'}`}>{f}</div>
                                 ))}
                             </div>
                             {[1,2,3].map(i => (
                                 <div key={i} className="bg-white dark:bg-gray-900 rounded-xl p-2 shadow-sm border border-gray-100 dark:border-white/5 flex items-center space-x-3">
                                      <div className="w-12 h-12 bg-gray-100 dark:bg-black/40 rounded-lg flex items-center justify-center">
                                          <img src="/images/offer_2.png" className="w-full h-full object-cover rounded-lg" />
                                      </div>
                                      <div className="flex-1">
                                          <p className="text-[10px] font-bold text-gray-900 dark:text-white leading-none">NYX (A)</p>
                                          <div className="flex items-center space-x-2 text-[7px] text-gray-400 dark:text-gray-500 font-bold mt-1.5 uppercase">
                                               <span>⚡ Charging</span>
                                               <span>🔋 Speed</span>
                                          </div>
                                          <p className="text-[8px] font-black text-[#00D28F] mt-1.5">₹2000-2500</p>
                                      </div>
                                 </div>
                             ))}
                        </div>
                    </motion.div>
                )}

                {activeStep === 3 && (
                    <motion.div key="sc3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col bg-gray-50/50 dark:bg-black/20">
                         <header className="px-5 py-6 bg-[#16A34A] text-white">
                             <div className="flex justify-between items-center mb-6">
                                 <div className="flex items-center space-x-2">
                                     <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">J</div>
                                     <div className="flex flex-col">
                                         <p className="text-[8px] opacity-80 leading-none">Zypp ID 123456</p>
                                         <p className="text-[10px] font-bold">Client: Blinkit</p>
                                     </div>
                                 </div>
                                 <div className="bg-white/20 rounded-full px-2 py-1 flex items-center space-x-1 border border-white/5">
                                     <div className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-pulse" />
                                     <p className="text-[8px] font-bold">Zia Online</p>
                                 </div>
                             </div>
                             <div className="bg-white dark:bg-gray-900 rounded-xl p-4 text-black dark:text-white shadow-lg ring-1 ring-black/5 dark:ring-white/5">
                                  <div className="flex justify-between items-center mb-1">
                                      <p className="text-[8px] font-bold text-gray-400">March Net Earnings</p>
                                      <p className="text-[8px] font-bold text-gray-400">Working Days: 22/31</p>
                                  </div>
                                  <p className="text-xl font-black">₹20,345</p>
                                  <button className="w-full bg-black dark:bg-white text-white dark:text-black py-2 rounded-lg text-[8px] font-black mt-4 uppercase">Earnings Overview</button>
                             </div>
                         </header>
                         <div className="px-4 py-6 space-y-4">
                              <div className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-white/5 flex justify-between items-center">
                                   <div>
                                       <p className="text-[8px] font-bold text-gray-400">Wallet Balance</p>
                                       <p className="text-sm font-black text-gray-900 dark:text-white">₹1,345</p>
                                   </div>
                                   <div className="flex flex-col space-y-1.5">
                                        <button className="px-4 py-1.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-black text-[7px] font-black rounded-md">Rate Card</button>
                                        <button className="px-4 py-1.5 bg-white dark:bg-black border border-gray-100 dark:border-white/10 text-gray-900 dark:text-gray-100 text-[7px] font-black rounded-md">Change Client</button>
                                   </div>
                              </div>
                         </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-20 h-1 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
      </div>
    </div>
  );
};

export default MobileMockup;
