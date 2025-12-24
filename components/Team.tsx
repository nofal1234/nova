
import React from 'react';
import { motion } from 'framer-motion';
import { TEAM } from '../constants';

const Team: React.FC = () => {
  return (
    <section className="py-32 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-start"
        >
          <div className="inline-block bg-nova-green px-8 py-3 rounded-full text-lg font-black uppercase tracking-widest mb-8 shadow-sm">
            مع من ستعمل
          </div>
          <h2 className="text-6xl md:text-7xl font-black leading-tight">فريقنا الإبداعي</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-14">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group"
            >
              <div className="aspect-[3/4] rounded-[3rem] overflow-hidden mb-8 bg-gray-50 relative shadow-2xl ring-1 ring-black/5">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-black text-3xl mb-2">{member.name}</h3>
              <p className="text-gray-500 text-lg font-bold uppercase tracking-widest">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
