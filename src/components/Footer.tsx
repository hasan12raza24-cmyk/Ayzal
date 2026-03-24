import React from 'react';
import { Instagram, Twitter, Facebook, Youtube, ArrowRight, ShieldCheck, Truck, RotateCcw, Star } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] text-white pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-32 border-b border-white/10">
          <div className="flex flex-col items-center text-center gap-4 group">
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <Truck size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black tracking-widest uppercase mb-1">Free Shipping</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">On orders above ₹1499</span>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-4 group">
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <RotateCcw size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black tracking-widest uppercase mb-1">7-Day Returns</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">No questions asked</span>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-4 group">
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <ShieldCheck size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black tracking-widest uppercase mb-1">Secure Payment</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">100% encrypted</span>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-4 group">
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <Star size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black tracking-widest uppercase mb-1">4.8/5 Rating</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">10,000+ Happy Customers</span>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 py-32">
          <div className="lg:col-span-4">
            <h2 className="text-4xl font-black tracking-tighter uppercase italic mb-8 transform -skew-x-6">
              Ayzal
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-12 font-light max-w-xs">
              High-Street Luxury. Street-Smart Prices. <br />
              Building the future of Indian urban fashion.
            </p>
            <div className="flex items-center gap-6">
              <Instagram size={20} className="hover:text-gray-400 cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-gray-400 cursor-pointer transition-colors" />
              <Facebook size={20} className="hover:text-gray-400 cursor-pointer transition-colors" />
              <Youtube size={20} className="hover:text-gray-400 cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-black tracking-widest uppercase mb-8 text-gray-500">Shop</h3>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
              <li className="hover:text-gray-400 cursor-pointer transition-colors">New Arrivals</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Bestsellers</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Shirts</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Tees</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Bottoms</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-black tracking-widest uppercase mb-8 text-gray-500">Support</h3>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Track Order</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Returns & Exchanges</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Shipping Policy</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-gray-400 cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-[10px] font-black tracking-widest uppercase mb-8 text-gray-500">Join The Elite</h3>
            <p className="text-xs text-gray-400 mb-8 leading-relaxed font-light">
              Get early access to drops, exclusive offers, and style guides.
            </p>
            <div className="flex items-center border-b border-white/20 pb-4 group focus-within:border-white transition-colors">
              <input 
                type="email" 
                placeholder="YOUR EMAIL ADDRESS" 
                className="bg-transparent border-none outline-none flex-1 text-xs font-bold uppercase tracking-widest placeholder:text-gray-700"
              />
              <button className="p-2 hover:translate-x-1 transition-transform">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <span>© 2026 Ayzal Elite Fashion. All Rights Reserved.</span>
          <div className="flex items-center gap-8">
            <span>Made with ❤️ in India</span>
            <span className="text-white">Privacy</span>
            <span className="text-white">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
