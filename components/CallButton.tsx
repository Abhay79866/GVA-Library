
import React from 'react';

export const CallButton: React.FC = () => {
  return (
    <a 
      href="tel:+911234567890" 
      className="fixed bottom-8 right-8 z-[60] w-14 h-14 md:w-16 md:h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 animate-pulse-soft hover:bg-primary-light transition-all active:scale-95"
    >
      <span className="material-icons md:text-3xl text-2xl">call</span>
    </a>
  );
};
