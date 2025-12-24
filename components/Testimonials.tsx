
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <div className="inline-block bg-gray-50 px-8 py-3 rounded-full text-lg font-black uppercase tracking-widest mb-8 shadow-sm">
            آراء العملاء
          </div>
          <h2 className="text-5xl md:text-6xl font-black">ماذا يقول شركاؤنا</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-gray-50/80 p-12 rounded-[3rem] border border-gray-100 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
            >
              <div>
                <div className="flex gap-2 mb-10">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="p-2.5 bg-nova-green rounded-xl shadow-sm">
                      <Star size={20} fill="black" className="text-black" />
                    </div>
                  ))}
                </div>
                <p className="text-gray-800 leading-loose italic mb-12 text-xl font-bold">
                  "{testimonial.content}"
                </p>
              </div>
              <div className="border-t border-gray-200/50 pt-8">
                <h4 className="font-black text-2xl mb-2">{testimonial.name}</h4>
                <p className="text-gray-400 text-base font-black uppercase tracking-widest">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
