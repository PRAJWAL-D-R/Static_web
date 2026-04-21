"use client";

import React from 'react';
import Link from 'next/link';
import { Share2, Camera, ExternalLink, Globe, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[var(--background)] border-t border-[var(--border)] text-gray-500 dark:text-gray-400 pt-24 pb-12 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-3 mb-8 group">
              <div className="w-10 h-10 bg-[#00D28F] rounded-full flex items-center justify-center transition-transform group-hover:rotate-6 shadow-lg shadow-[#00D28F]/20">
                <span className="text-black font-black text-xs italic">ZYPP</span>
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-gray-900 dark:text-white font-bold tracking-tight text-xl">ZYPP</span>
                <span className="text-gray-400 dark:text-gray-500 font-medium tracking-[0.2em] text-[10px]">ELECTRIC</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-8 max-w-xs font-medium text-gray-500 dark:text-gray-400">
              Transforming urban logistics through carbon-neutral EV solutions and a thriving partner ecosystem.
            </p>
            <div className="flex space-x-4">
              {[Globe, Share2, Camera, ExternalLink].map((Icon, idx) => (
                <a key={idx} href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-[#00D28F] hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-bold text-base mb-8 uppercase tracking-widest">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              {['About Us', 'Careers', 'Press', 'Sustainability'].map(item => (
                <li key={item}><Link href="#" className="hover:text-[#00D28F] dark:hover:text-[#00D28F] transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-bold text-base mb-8 uppercase tracking-widest">Opportunities</h4>
            <ul className="space-y-4 text-sm font-medium">
              {['Join as Partner', 'Fleet Owner', 'Business Delivery', 'OKDriver App'].map(item => (
                <li key={item}><Link href="#" className="hover:text-[#00D28F] transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-bold text-base mb-8 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-6 text-sm font-medium">
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-[#00D28F] transition-colors group-hover:bg-[#00D28F] group-hover:text-black">
                  <Mail size={18} />
                </div>
                <span className="text-gray-600 dark:text-gray-300">hello@okdriver.in</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-[#00D28F] transition-colors group-hover:bg-[#00D28F] group-hover:text-black">
                  <Phone size={18} />
                </div>
                <span className="text-gray-600 dark:text-gray-300">+91 1800 200 3000</span>
              </li>
              <li className="flex items-start space-x-4 group">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-[#00D28F] flex-shrink-0 transition-colors group-hover:bg-[#00D28F] group-hover:text-black">
                  <MapPin size={18} />
                </div>
                <span className="leading-relaxed text-gray-600 dark:text-gray-300">Phase 2, Cyber City, Gurugram <br />Haryana, India 122002</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--border)] pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em]">
            © 2026 ZYPP ELECTRIC. POWERED BY OKDRIVER.
          </p>
          <div className="flex space-x-8 text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest">
            <Link href="#" className="hover:text-[#00D28F] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#00D28F] transition-colors">Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
