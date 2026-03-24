import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onProductClick }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.4em] mb-4 font-bold text-gray-400">
              Curated Selection
            </span>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85] transform -skew-x-6">
              Bestsellers <br />
              <span className="text-transparent border-text-black stroke-black" style={{ WebkitTextStroke: '1px black' }}>
                Collection
              </span>
            </h2>
          </div>
          <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group hover:text-gray-600 transition-colors">
            View All Collection
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-gray-100">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onProductClick(product)}
              className="group relative border-r border-b border-gray-100 p-6 cursor-pointer hover:bg-black hover:text-white transition-all duration-500"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </div>
                )}
                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-white/10 backdrop-blur-md">
                  <button className="w-full py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest">
                    Quick Add
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-50">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star size={10} className="fill-current text-yellow-500" />
                    <span className="text-[10px] font-bold">4.8</span>
                  </div>
                </div>
                <h3 className="text-sm font-bold uppercase tracking-tight leading-tight group-hover:text-white transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-black tracking-tighter">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through font-medium">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
