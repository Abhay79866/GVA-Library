
import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Students Enrolled', value: '500+' },
  { label: 'Books & Resources', value: '10k+' },
  { label: 'CCTV Monitoring', value: '24/7' },
  { label: 'Focus Guaranteed', value: '100%' }
];

export const Stats: React.FC = () => {
  return (
    <section className="bg-white dark:bg-slate-900 py-12 border-y border-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-1"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-slate-500 dark:text-slate-400 font-medium text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
