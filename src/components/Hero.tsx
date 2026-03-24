import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#050505] text-white pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/hero/1920/1080?grayscale" 
          alt="Ayzal Hero" 
          className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] mb-6 font-bold text-gray-400">
            Urban Indian Streetwear
          </span>
          
          <h1 className="text-[18vw] md:text-[12vw] font-black leading-[0.82] tracking-tighter uppercase italic mb-8 transform -skew-x-6">
            Ayzal <br />
            <span className="text-transparent border-text-white stroke-white" style={{ WebkitTextStroke: '1px white' }}>
              Elite
            </span>
          </h1>

          <p className="max-w-md mx-auto text-sm md:text-base text-gray-300 mb-10 leading-relaxed font-light">
            High-Street Luxury. Street-Smart Prices. <br />
            Tailored for the urban fit.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group">
              Shop New Arrivals
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/30 backdrop-blur-sm px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all">
              Explore Collection
            </button>
          </div>
        </motion.div>
      </div>

      {/* Trust Badges Floating (Mobile-Optimized) */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden">
        <div className="flex items-center gap-12 animate-marquee whitespace-nowrap px-4 opacity-50 text-[10px] uppercase tracking-widest font-bold">
          <span>Free Shipping Over ₹1499</span>
          <span>7-Day Easy Returns</span>
          <span>Secure Checkout</span>
          <span>4.8/5 Rating</span>
          <span>Free Shipping Over ₹1499</span>
          <span>7-Day Easy Returns</span>
          <span>Secure Checkout</span>
          <span>4.8/5 Rating</span>
        </div>
      </div>
    </section>
  );
};
