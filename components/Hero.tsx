
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="pt-48 pb-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-nova-green px-8 py-3 rounded-full text-lg font-black uppercase tracking-widest mb-10 shadow-md"
        >
          مرحباً بك في نوفا!
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tight mb-12 leading-[1.15]"
        >
          نربط علامتك التجارية بالعالم، ضغطة واحدة في كل مرة.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-600 text-xl md:text-2xl max-w-3xl mx-auto mb-14 leading-relaxed font-medium"
        >
          نحن لسنا مجرد وكالة تسويق عبر وسائل التواصل الاجتماعي - نحن تذكرتك للتميز الرقمي ونمو التفاعل. مع مساحة شاسعة مثل الإنترنت، يمتلك عملك إمكانات غير محدودة للتواصل مع جمهوره. ونحن هنا لنرسم تلك الصورة من النجاح.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <button className="w-full sm:w-auto bg-black text-white px-12 py-6 rounded-full font-black text-xl hover:bg-gray-800 transition-all hover:shadow-2xl shadow-black/20">
            تواصل معنا
          </button>
          <button className="w-full sm:w-auto border-2 border-gray-200 px-12 py-6 rounded-full font-black text-xl hover:bg-gray-50 transition-all">
            احجز مكالمة
          </button>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="max-w-6xl mx-auto mt-32"
      >
        <div className="relative aspect-[16/9] rounded-[4rem] overflow-hidden shadow-2xl ring-1 ring-black/5">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
            alt="مساحة عمل مكتبية" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
