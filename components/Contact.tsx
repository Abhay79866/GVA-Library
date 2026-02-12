
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your inquiry has been sent. We'll get back to you soon.");
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-background-light dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-stretch">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 rounded-2xl overflow-hidden shadow-2xl shadow-primary/5 min-h-[450px] relative bg-slate-200 dark:bg-slate-800"
          >
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-white/40 dark:bg-slate-900/40 backdrop-blur-[2px] z-10">
              <div className="max-w-xs mx-auto">
                <span className="material-icons text-primary text-6xl mb-4">location_on</span>
                <h4 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">Visit Our Location</h4>
                <p className="text-slate-600 dark:text-slate-400 mb-6">123 Scholarly Lane, Education District, Metropolitan City</p>
                <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors font-semibold shadow-lg shadow-primary/30">
                  Open in Maps
                </button>
              </div>
            </div>
            <img 
              alt="Map Background" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-60" 
              src={IMAGES.map} 
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 bg-white dark:bg-slate-900 p-8 md:p-12 rounded-2xl border border-primary/5 shadow-sm"
          >
            <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Send an Inquiry</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">Have questions? Drop us a message and we'll get back within 24 hours.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name</label>
                  <input 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(p => ({...p, name: e.target.value}))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg p-3 focus:ring-primary focus:border-primary transition-all dark:text-white" 
                    placeholder="Aditya Sharma" 
                    type="text" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone Number</label>
                  <input 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData(p => ({...p, phone: e.target.value}))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg p-3 focus:ring-primary focus:border-primary transition-all dark:text-white" 
                    placeholder="+91 98765-43210" 
                    type="tel" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Message</label>
                <textarea 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData(p => ({...p, message: e.target.value}))}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg p-3 focus:ring-primary focus:border-primary transition-all dark:text-white" 
                  placeholder="Tell us what you're looking for..." 
                  rows={4}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-light transition-all shadow-xl shadow-primary/20"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
