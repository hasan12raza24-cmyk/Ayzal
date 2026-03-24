import React from 'react';
import { CartItem, Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Truck, ShieldCheck } from 'lucide-react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, size: string, delta: number) => void;
  onRemove: (id: string, size: string) => void;
  onCheckout: () => void;
  recommendations: Product[];
  onAddRecommendation: (product: Product) => void;
}

export const Cart: React.FC<CartProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove, 
  onCheckout,
  recommendations,
  onAddRecommendation
}) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 1499;
  const progress = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const remaining = Math.max(freeShippingThreshold - subtotal, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Cart Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} />
                <h2 className="text-xl font-black tracking-tighter uppercase italic transform -skew-x-6">
                  Your Bag <span className="text-gray-400 font-bold ml-2">({items.length})</span>
                </h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2">
                  <Truck size={12} />
                  {remaining > 0 
                    ? `Add ₹${remaining} more for FREE shipping` 
                    : "You've unlocked FREE shipping!"}
                </span>
                <span className="text-[10px] font-bold">{Math.round(progress)}%</span>
              </div>
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-black"
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} className="text-gray-200 mb-6" />
                  <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Your bag is empty</p>
                  <button 
                    onClick={onClose}
                    className="bg-black text-white px-8 py-4 font-bold uppercase tracking-widest text-xs"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <>
                  {items.map((item) => (
                    <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 group">
                      <div className="w-24 aspect-[3/4] bg-gray-50 overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="text-xs font-bold uppercase tracking-tight leading-tight">{item.name}</h3>
                          <button 
                            onClick={() => onRemove(item.id, item.selectedSize)}
                            className="text-gray-400 hover:text-black transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-4">
                          Size: {item.selectedSize}
                        </span>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center border border-gray-100">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, item.selectedSize, -1)}
                              className="p-2 hover:bg-gray-50 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, item.selectedSize, 1)}
                              className="p-2 hover:bg-gray-50 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm font-black tracking-tighter">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Recommendations (AOV Booster) */}
                  <div className="pt-8 border-t border-gray-100">
                    <h4 className="text-[10px] uppercase tracking-widest font-black mb-6 flex items-center gap-2">
                      Complete The Look <span className="text-gray-400">(Special Offers)</span>
                    </h4>
                    <div className="space-y-4">
                      {recommendations.slice(0, 2).map(rec => (
                        <div key={rec.id} className="flex items-center gap-4 p-3 border border-gray-100 hover:border-black transition-colors group cursor-pointer">
                          <div className="w-16 aspect-[3/4] bg-gray-50 overflow-hidden">
                            <img 
                              src={rec.image} 
                              alt={rec.name} 
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-[10px] font-bold uppercase tracking-tight mb-1">{rec.name}</h5>
                            <span className="text-xs font-black tracking-tighter">₹{rec.price}</span>
                          </div>
                          <button 
                            onClick={() => onAddRecommendation(rec)}
                            className="p-2 bg-black text-white hover:bg-gray-900 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Subtotal</span>
                  <span className="text-lg font-black tracking-tighter">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Shipping</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-green-600">
                    {subtotal >= freeShippingThreshold ? "FREE" : "Calculated at checkout"}
                  </span>
                </div>

                <button 
                  onClick={onCheckout}
                  className="w-full bg-black text-white py-5 font-bold uppercase tracking-[0.2em] text-xs hover:bg-gray-900 transition-all flex items-center justify-center gap-3 group mb-4"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="flex items-center justify-center gap-4 opacity-40 grayscale">
                  <ShieldCheck size={12} />
                  <span className="text-[8px] uppercase tracking-widest font-bold">Secure SSL Encrypted Checkout</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
