
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../constants';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 py-10 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-start group"
      >
        <h3 className="text-2xl md:text-3xl font-black text-gray-800 group-hover:text-black transition-colors leading-snug">
          {question}
        </h3>
        <div className={`shrink-0 ms-6 p-3 rounded-full ${isOpen ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'} transition-all duration-300`}>
          {isOpen ? <Minus size={24} /> : <Plus size={24} />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <p className="mt-8 text-gray-500 leading-loose text-xl font-semibold max-w-4xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-gray-50/40">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-sm border border-gray-100/80">
          <div className="text-center mb-20">
             <div className="inline-block bg-gray-100 px-8 py-3 rounded-full text-lg font-black uppercase tracking-widest mb-8 shadow-sm">
              الأسئلة الشائعة
            </div>
            <h2 className="text-5xl md:text-6xl font-black">لديك أسئلة؟ لدينا إجابات.</h2>
          </div>
          
          <div className="divide-y divide-gray-100">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} {...faq} />
            ))}
          </div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="mt-24 bg-nova-green rounded-[4rem] p-14 md:p-24 text-center shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-black mb-10 leading-tight">لا تزال لديك أسئلة؟</h2>
              <p className="text-gray-900 text-2xl mb-14 max-w-2xl mx-auto font-bold leading-relaxed">
                تواصل مع أحد خبرائنا لمعرفة كيف يمكننا مساعدة عملك اليوم والارتقاء به لمستويات جديدة.
              </p>
              <button className="bg-black text-white px-14 py-6 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-black/30">
                تواصل معنا الآن
              </button>
            </div>
            <div className="absolute top-0 end-0 w-[500px] h-[500px] bg-white/20 rounded-full -me-60 -mt-60 blur-3xl" />
            <div className="absolute bottom-0 start-0 w-[500px] h-[500px] bg-black/5 rounded-full -ms-60 -mb-60 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
