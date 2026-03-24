import React from 'react';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onCartOpen: () => void;
  cartCount: number;
  onHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCartOpen, cartCount, onHome }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors">
            <Menu size={20} />
          </button>
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors hidden md:block">
            <Search size={20} />
          </button>
        </div>

        <button 
          onClick={onHome}
          className="text-2xl font-black tracking-tighter uppercase italic"
        >
          Ayzal
        </button>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors hidden md:block">
            <User size={20} />
          </button>
          <button 
            onClick={onCartOpen}
            className="p-2 hover:bg-gray-50 rounded-full transition-colors relative"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-1 right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
