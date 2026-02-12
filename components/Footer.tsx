
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="material-icons text-white text-sm">menu_book</span>
            </div>
            <span className="text-xl font-bold font-display">GVA <span className="text-primary">Library</span></span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
            Dedicated to providing the highest quality study environment for serious aspirants and lifelong learners.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <span className="material-icons text-sm">facebook</span>
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <span className="material-icons text-sm">alternate_email</span>
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <span className="material-icons text-sm">share</span>
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 font-display">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 text-sm font-medium">
            <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
            <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
            <li><a href="#admission" className="hover:text-primary transition-colors">Admission</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 font-display">Timings</h4>
          <ul className="space-y-4 text-slate-400 text-sm font-medium">
            <li>Monday - Friday: 06:00 - 22:00</li>
            <li>Saturday: 07:00 - 20:00</li>
            <li>Sunday: 08:00 - 18:00</li>
            <li className="text-primary font-bold">Holidays: Check Notifications</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 font-display">Newsletter</h4>
          <p className="text-slate-400 text-sm mb-4 font-light">Get updates on seat availability and exam news.</p>
          <div className="flex space-x-2">
            <input 
              className="bg-white/5 border-none rounded-lg p-2 text-sm w-full focus:ring-1 focus:ring-primary font-medium placeholder-slate-600" 
              placeholder="Your email" 
              type="email" 
            />
            <button className="bg-primary px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary-light">Join</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-8 text-center text-slate-500 text-xs font-medium">
        © 2024 GVA Library Premium Services. All rights reserved. Designed for Excellence.
      </div>
    </footer>
  );
};
