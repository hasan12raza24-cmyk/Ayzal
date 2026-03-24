import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { Footer } from './components/Footer';
import { PRODUCTS, BRAND_STRATEGY } from './constants';
import { Product, CartItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Info, CheckCircle2, AlertCircle, TrendingUp, Users, ShieldCheck } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'product'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showStrategy, setShowStrategy] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedProduct]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product');
  };

  const handleAddToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.selectedSize === item.selectedSize);
      if (existing) {
        return prev.map(i => i.id === item.id && i.selectedSize === item.selectedSize 
          ? { ...i, quantity: i.quantity + 1 } 
          : i
        );
      }
      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id && item.selectedSize === size 
        ? { ...item, quantity: Math.max(1, item.quantity + delta) } 
        : item
    ));
  };

  const handleRemoveFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const handleCheckout = () => {
    alert("Proceeding to secure checkout... (Simulation)");
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-black selection:text-white">
      <Navbar 
        onCartOpen={() => setIsCartOpen(true)} 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onHome={() => setCurrentView('home')}
      />

      <main>
        <AnimatePresence mode="wait">
          {currentView === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero />
              
              {/* Social Proof / As Seen On */}
              <section className="py-12 border-b border-gray-100 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                  <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
                    <span className="text-xl font-black tracking-tighter uppercase italic">Vogue India</span>
                    <span className="text-xl font-black tracking-tighter uppercase italic">GQ</span>
                    <span className="text-xl font-black tracking-tighter uppercase italic">Grazia</span>
                    <span className="text-xl font-black tracking-tighter uppercase italic">Elle</span>
                    <span className="text-xl font-black tracking-tighter uppercase italic">Cosmopolitan</span>
                  </div>
                </div>
              </section>

              <ProductGrid products={PRODUCTS} onProductClick={handleProductClick} />

              {/* Lifestyle / Influencer Section */}
              <section className="py-24 bg-black text-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.4em] mb-6 font-bold text-gray-500">
                        Community Style
                      </span>
                      <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85] transform -skew-x-6 mb-8">
                        Worn By <br />
                        <span className="text-transparent border-text-white stroke-white" style={{ WebkitTextStroke: '1px white' }}>
                          The Elite
                        </span>
                      </h2>
                      <p className="text-sm text-gray-400 leading-relaxed mb-12 font-light max-w-md">
                        Join 50,000+ urban trendsetters who define the Ayzal aesthetic. 
                        Tag us @AyzalElite to get featured.
                      </p>
                      <button className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-gray-200 transition-all">
                        View Lookbook
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-4">
                        <img src="https://picsum.photos/seed/style1/400/500?grayscale" alt="Style 1" className="w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
                        <img src="https://picsum.photos/seed/style2/400/500?grayscale" alt="Style 2" className="w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="space-y-4 pt-12">
                        <img src="https://picsum.photos/seed/style3/400/500?grayscale" alt="Style 3" className="w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
                        <img src="https://picsum.photos/seed/style4/400/500?grayscale" alt="Style 4" className="w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="product"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {selectedProduct && (
                <ProductDetail 
                  product={selectedProduct} 
                  onAddToCart={handleAddToCart}
                  onBack={() => setCurrentView('home')}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
        recommendations={PRODUCTS.filter(p => p.id !== selectedProduct?.id)}
        onAddRecommendation={(p) => handleAddToCart({ ...p, selectedSize: p.sizes[0], quantity: 1 })}
      />

      {/* Strategy Toggle Button */}
      <button 
        onClick={() => setShowStrategy(!showStrategy)}
        className="fixed bottom-6 right-6 z-[100] bg-black text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
      >
        <Info size={20} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-xs font-bold uppercase tracking-widest">
          View CRO Strategy
        </span>
      </button>

      {/* Strategy Overlay */}
      <AnimatePresence>
        {showStrategy && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-x-6 bottom-24 z-[100] max-w-4xl mx-auto bg-white border-2 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] p-8 overflow-y-auto max-h-[70vh]"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black tracking-tighter uppercase italic transform -skew-x-6">
                Ayzal Elite <span className="text-gray-400">CRO Strategy</span>
              </h2>
              <button onClick={() => setShowStrategy(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <Info size={20} className="rotate-180" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <TrendingUp className="text-black shrink-0" size={24} />
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest mb-2">Conversion Psychology</h3>
                    <p className="text-[10px] text-gray-600 leading-relaxed">
                      We use <strong>Anchoring Pricing</strong> (showing original vs current) to trigger the "deal" instinct. 
                      <strong>Scarcity Triggers</strong> ("Only 3 left") drive impulse buying.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Users className="text-black shrink-0" size={24} />
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest mb-2">Social Proof Loops</h3>
                    <p className="text-[10px] text-gray-600 leading-relaxed">
                      Reviews are placed right below the CTA to eliminate last-minute doubt. 
                      "Verified Buyer" badges build instant trust for a new brand.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <ShieldCheck className="text-black shrink-0" size={24} />
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-widest mb-2">Trust Building</h3>
                    <p className="text-[10px] text-gray-600 leading-relaxed">
                      Trust badges (Returns, Shipping, Security) are visible at every critical touchpoint: 
                      Product Page, Cart, and Footer.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-gray-50 border border-gray-100">
                  <h3 className="text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-green-600" /> AOV Strategy
                  </h3>
                  <ul className="text-[10px] text-gray-600 space-y-2">
                    <li>• <strong>Free Shipping Threshold:</strong> Progress bar in cart incentivizes adding one more item.</li>
                    <li>• <strong>Complete The Look:</strong> Smart recommendations inside the cart for easy 1-click upsells.</li>
                  </ul>
                </div>
                <div className="p-4 bg-gray-50 border border-gray-100">
                  <h3 className="text-xs font-black uppercase tracking-widest mb-3 flex items-center gap-2">
                    <AlertCircle size={14} className="text-orange-600" /> Mobile-First UX
                  </h3>
                  <ul className="text-[10px] text-gray-600 space-y-2">
                    <li>• <strong>Thumb-Friendly:</strong> Large CTAs and easy-to-tap size selectors.</li>
                    <li>• <strong>Minimal Friction:</strong> Slide-out cart keeps the user in the flow without page reloads.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest">Brand Personality</span>
                  <span className="text-[10px] text-gray-500">{BRAND_STRATEGY.personality.join(' • ')}</span>
                </div>
              </div>
              <button 
                onClick={() => setShowStrategy(false)}
                className="bg-black text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest"
              >
                Got it, Let's Shop
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
