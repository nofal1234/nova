
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md py-5 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-black text-white px-5 py-2 rounded-xl font-bold text-3xl tracking-tight">
            نوفا.
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-12 text-lg font-bold text-gray-700">
          <a href="#" className="hover:text-black transition-colors">من نحن</a>
          <a href="#" className="hover:text-black transition-colors">خدماتنا</a>
          <a href="#" className="hover:text-black transition-colors">دراسات الحالة</a>
          <a href="#" className="hover:text-black transition-colors">المدونة</a>
        </div>
        
        <button className="bg-black text-white px-10 py-3.5 rounded-full text-base font-black hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-black/10">
          تواصل معنا
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
