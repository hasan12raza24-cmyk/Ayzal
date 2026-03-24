import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Star, Truck, RotateCcw, ShieldCheck, ChevronRight, Info, AlertCircle } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (item: CartItem) => void;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size');
      return;
    }
    onAddToCart({ ...product, selectedSize, quantity: 1 });
    setError('');
  };

  return (
    <div className="pt-24 pb-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-12">
          <button onClick={onBack} className="hover:text-black transition-colors">Home</button>
          <ChevronRight size={10} />
          <span className="text-black">{product.category}</span>
          <ChevronRight size={10} />
          <span className="text-black truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Image Gallery */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden bg-gray-50">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden bg-gray-50 hidden md:block">
              <img 
                src={`https://picsum.photos/seed/${product.id}2/800/1000?grayscale`} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden bg-gray-50 hidden md:block">
              <img 
                src={`https://picsum.photos/seed/${product.id}3/800/1000?grayscale`} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden bg-gray-50 hidden md:block">
              <img 
                src={`https://picsum.photos/seed/${product.id}4/800/1000?grayscale`} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] uppercase tracking-[0.3em] font-black bg-black text-white px-2 py-1">
                  Bestseller
                </span>
                <div className="flex items-center gap-1 ml-auto">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className={i < 4 ? "fill-current text-yellow-500" : "text-gray-200"} />
                  ))}
                  <span className="text-[10px] font-bold ml-1">4.8 (124 Reviews)</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic leading-[0.9] mb-6 transform -skew-x-6">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl font-black tracking-tighter">₹{product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-gray-400 line-through font-medium">₹{product.originalPrice}</span>
                    <span className="text-xs font-bold text-green-600 uppercase tracking-widest">
                      Save ₹{product.originalPrice - product.price}
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-10 font-light">
                {product.description}
              </p>

              {/* Size Selection */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold">Select Size</span>
                  <button className="text-[10px] uppercase tracking-widest font-bold underline flex items-center gap-1">
                    <Info size={10} /> Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setError(''); }}
                      className={`py-4 text-xs font-bold uppercase tracking-widest border transition-all ${
                        selectedSize === size 
                          ? 'bg-black text-white border-black' 
                          : 'bg-white text-black border-gray-200 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-2 text-red-600 text-[10px] font-bold uppercase tracking-widest mt-4"
                    >
                      <AlertCircle size={12} /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Scarcity Trigger */}
              {product.stock < 10 && (
                <div className="flex items-center gap-2 text-orange-600 text-[10px] font-bold uppercase tracking-widest mb-6 animate-pulse">
                  <AlertCircle size={12} /> Only {product.stock} left in stock - Order Soon!
                </div>
              )}

              {/* CTA */}
              <button 
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-6 font-bold uppercase tracking-[0.2em] text-sm hover:bg-gray-900 transition-all flex items-center justify-center gap-3 group mb-12"
              >
                <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" />
                Add to Shopping Bag
              </button>

              {/* Trust Signals */}
              <div className="grid grid-cols-3 gap-4 py-8 border-y border-gray-100">
                <div className="flex flex-col items-center text-center gap-2">
                  <Truck size={16} className="text-gray-400" />
                  <span className="text-[9px] uppercase tracking-widest font-bold leading-tight">Free Express Shipping</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2 border-x border-gray-100">
                  <RotateCcw size={16} className="text-gray-400" />
                  <span className="text-[9px] uppercase tracking-widest font-bold leading-tight">7-Day Easy Returns</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <ShieldCheck size={16} className="text-gray-400" />
                  <span className="text-[9px] uppercase tracking-widest font-bold leading-tight">Secure Checkout</span>
                </div>
              </div>

              {/* Delivery Promise */}
              <div className="mt-8 p-4 bg-gray-50 flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Delivery by <span className="text-black">Friday, 28 Mar</span> - Order in 02:45:12
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-32 border-t border-gray-100 pt-24">
          <div className="flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.4em] mb-4 font-bold text-gray-400">
                Customer Voices
              </span>
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85] transform -skew-x-6">
                Real Style <br />
                <span className="text-transparent border-text-black stroke-black" style={{ WebkitTextStroke: '1px black' }}>
                  Real People
                </span>
              </h2>
            </div>
            <div className="bg-black text-white p-8 flex flex-col items-center justify-center min-w-[200px]">
              <span className="text-5xl font-black tracking-tighter mb-2">4.8</span>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-current text-white" />
                ))}
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">Based on 124 reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {product.reviews.map(review => (
              <div key={review.id} className="p-8 border border-gray-100 bg-gray-50/50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className={i < review.rating ? "fill-current text-black" : "text-gray-200"} />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400">{review.date}</span>
                </div>
                <p className="text-sm font-medium mb-6 leading-relaxed italic">"{review.comment}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-black text-white flex items-center justify-center text-[10px] font-bold rounded-full">
                    {review.user.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest">{review.user}</span>
                    {review.verified && (
                      <span className="text-[8px] font-bold text-green-600 uppercase tracking-widest flex items-center gap-1">
                        <ShieldCheck size={8} /> Verified Buyer
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
