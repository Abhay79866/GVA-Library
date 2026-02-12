
import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Our Spaces
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Explore our modern aesthetic designed to foster concentration and peace.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:h-[600px] h-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-2 row-span-2 rounded-2xl overflow-hidden relative group"
          >
            <img alt="Main Study Hall" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={IMAGES.space1} />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
               <span className="text-white font-bold text-xl">Main Study Hall</span>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden relative group"
          >
            <img alt="Individual Desk" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={IMAGES.space2} />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden relative group"
          >
            <img alt="Library Shelves" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={IMAGES.space3} />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-2 rounded-2xl overflow-hidden relative group"
          >
            <img alt="Common Area" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={IMAGES.space4} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
