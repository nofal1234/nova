
import React from 'react';
import { motion } from 'framer-motion';
import { LOGOS } from '../constants';

const Marquee: React.FC = () => {
  return (
    <section className="py-24 border-b border-gray-100">
      <div className="text-center mb-16">
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">العلامات التجارية التي نعمل معها</p>
      </div>
      
      <div className="flex overflow-hidden relative">
        <motion.div 
          animate={{ x: ["-50%", "0%"] }} // Reversed for RTL feel
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex whitespace-nowrap gap-24 py-4 px-12"
        >
          {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
            <div key={i} className="flex items-center gap-4 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-default duration-500">
              <div className="w-10 h-10 bg-black rounded-full shadow-lg" />
              <span className="text-3xl font-extrabold tracking-tighter">{logo}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Marquee;
