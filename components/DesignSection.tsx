import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../types';
import { SpotlightCard } from './ui/SpotlightCard';
import { Plus, X, ShoppingCart, Truck, ShieldCheck, Tag, Globe } from 'lucide-react';

const products: Product[] = [
  {
    id: '1',
    title: 'Banarasi Silk Lehenga',
    category: 'Lehenga',
    price: 15000,
    minOrder: 5,
    image: 'https://images.unsplash.com/photo-1583391733958-e026f1406d2d?q=80&w=800&auto=format&fit=crop',
    description: 'Authentic handwoven Banarasi silk lehenga with intricate zari work. Sourced directly from Varanasi weavers.',
    fabric: 'Pure Silk',
    origin: 'Varanasi, UP'
  },
  {
    id: '2',
    title: 'Kanjivaram Saree Gold',
    category: 'Saree',
    price: 12000,
    minOrder: 10,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    description: 'Classic Kanjivaram silk saree featuring temple borders and heavy gold pallu.',
    fabric: 'Mulberry Silk',
    origin: 'Kanchipuram, TN'
  },
  {
    id: '3',
    title: 'Chikankari Anarkali',
    category: 'Suit',
    price: 4500,
    minOrder: 20,
    image: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800&auto=format&fit=crop',
    description: 'Elegant georgette Anarkali suit with hand-embroidered Lucknowi Chikankari.',
    fabric: 'Georgette',
    origin: 'Lucknow, UP'
  },
  {
    id: '4',
    title: 'Bandhani Dupatta Set',
    category: 'Dupatta',
    price: 2200,
    minOrder: 15,
    image: 'https://images.unsplash.com/photo-1631252329306-053072223c2a?q=80&w=800&auto=format&fit=crop',
    description: 'Vibrant tie-dye Bandhani dupatta set on pure cotton.',
    fabric: 'Cotton',
    origin: 'Jaipur, RJ'
  },
  {
    id: '5',
    title: 'Phulkari Embroidered Shawl',
    category: 'Shawl',
    price: 3500,
    minOrder: 10,
    image: 'https://images.unsplash.com/photo-1621644783363-2a6285888e22?q=80&w=800&auto=format&fit=crop',
    description: 'Traditional Phulkari heavy embroidery on chiffon base.',
    fabric: 'Chiffon',
    origin: 'Amritsar, PB'
  },
  {
    id: '6',
    title: 'Zardosi Velvet Lehenga',
    category: 'Lehenga',
    price: 18000,
    minOrder: 3,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop',
    description: 'Royal velvet lehenga featuring rich gold Zardosi handwork.',
    fabric: 'Micro Velvet',
    origin: 'Agra, UP'
  },
  {
    id: '7',
    title: 'Kalamkari Print Saree',
    category: 'Saree',
    price: 2800,
    minOrder: 25,
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop',
    description: 'Natural dye Kalamkari block prints on soft cotton.',
    fabric: 'Cotton',
    origin: 'Pedana, AP'
  },
  {
    id: '8',
    title: 'Mysore Silk Crepe',
    category: 'Saree',
    price: 8000,
    minOrder: 10,
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800&auto=format&fit=crop',
    description: 'Lightweight and buttery soft Mysore silk crepe saree.',
    fabric: 'Silk Crepe',
    origin: 'Mysore, KA'
  },
  {
    id: '9',
    title: 'Chanderi Silk Suit',
    category: 'Suit Material',
    price: 3200,
    minOrder: 20,
    image: 'https://images.unsplash.com/photo-1583391733975-d227c10d0617?q=80&w=800&auto=format&fit=crop',
    description: 'Sheer texture Chanderi silk suit material with gold coin motifs.',
    fabric: 'Chanderi Silk',
    origin: 'Chanderi, MP'
  },
  {
    id: '10',
    title: 'Mirror Work Ghagra',
    category: 'Ghagra',
    price: 5500,
    minOrder: 12,
    image: 'https://images.unsplash.com/photo-1512101147095-d05249f0a0bb?q=80&w=800&auto=format&fit=crop',
    description: 'Festive cotton ghagra with authentic Rajasthani mirror work.',
    fabric: 'Cotton',
    origin: 'Jaisalmer, RJ'
  },
  {
    id: '11',
    title: 'Gota Patti Sharara',
    category: 'Sharara',
    price: 6800,
    minOrder: 8,
    image: 'https://images.unsplash.com/photo-1589810635657-232948472d98?q=80&w=800&auto=format&fit=crop',
    description: 'Georgette sharara set embellished with silver Gota Patti work.',
    fabric: 'Georgette',
    origin: 'Jaipur, RJ'
  },
  {
    id: '12',
    title: 'Sambalpuri Ikat',
    category: 'Fabric',
    price: 1800,
    minOrder: 50,
    image: 'https://images.unsplash.com/photo-1601055283742-855340af46a5?q=80&w=800&auto=format&fit=crop',
    description: 'Traditional Ikat tie-dye weave from Odisha. Sold by meter.',
    fabric: 'Cotton Ikat',
    origin: 'Sambalpur, OD'
  },
];

const FABRIC_TYPES = [
  "Pure Silk", "Mulberry Silk", "Georgette", "Cotton", 
  "Chiffon", "Micro Velvet", "Silk Crepe", "Chanderi Silk"
];

interface DesignSectionProps {
  onAddToCart: (product: Product) => void;
}

export const DesignSection: React.FC<DesignSectionProps> = ({ onAddToCart }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <section id="designs" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Curated Designs</h2>
        <p className="text-gray-400 max-w-2xl text-lg">
          Explore our exclusive collection of bulk-ready traditional wear. 
          Sourced from the heart of India's textile heritage.
        </p>
      </div>

      <div className="mb-12 overflow-x-auto pb-4">
        <div className="flex gap-3">
          {FABRIC_TYPES.map((fabric, idx) => (
            <div key={idx} className="flex-shrink-0 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 hover:border-white/30 hover:bg-white/10 transition-colors cursor-default whitespace-nowrap">
              {fabric}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <React.Fragment key={product.id}>
            <div className={`col-span-1 ${selectedId === product.id ? 'md:col-span-2 lg:col-span-4' : ''} transition-all duration-500`}>
              <SpotlightCard 
                onClick={() => setSelectedId(selectedId === product.id ? null : product.id)}
                className="cursor-pointer h-full group"
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-gray-900">
                   <img 
                    src={product.image} 
                    alt={product.title} 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
                  
                  <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-2 py-1 rounded bg-black/50 backdrop-blur-md border border-white/10 text-[10px] uppercase font-semibold tracking-wider text-gray-300">
                          {product.fabric}
                      </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs text-accent font-medium mb-1 tracking-wide">{product.category}</p>
                    <h3 className="text-lg font-semibold leading-tight text-white mb-2">{product.title}</h3>
                    <div className="flex justify-between items-end">
                       <div>
                           <span className="text-gray-400 text-xs uppercase tracking-wider block">Min Order</span>
                           <span className="text-white font-mono">{product.minOrder} pcs</span>
                       </div>
                       <div className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md transition-colors ${selectedId === product.id ? 'bg-white text-black' : 'bg-black/40 text-white'}`}>
                         {selectedId === product.id ? <X size={14} /> : <Plus size={14} />}
                       </div>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {selectedId === product.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden bg-[#0a0a0a] border-t border-white/10"
                    >
                      <div className="p-6 md:p-10 flex flex-col md:flex-row gap-10">
                         <div className="flex-1 space-y-6">
                            <div>
                                <h4 className="text-2xl font-bold text-white mb-2">Wholesale Details</h4>
                                <p className="text-gray-400 leading-relaxed text-sm md:text-base">{product.description}</p>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                                    <span className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider mb-1">
                                        <Tag size={12} /> Fabric
                                    </span>
                                    <span className="font-medium text-white">{product.fabric}</span>
                                </div>
                                <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                                    <span className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider mb-1">
                                        <Globe size={12} /> Origin
                                    </span>
                                    <span className="font-medium text-white">{product.origin}</span>
                                </div>
                            </div>
                         </div>

                         <div className="flex-1 flex flex-col justify-between border-l border-white/10 md:pl-10">
                            <div className="space-y-4 mb-8">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 rounded-full bg-green-500/10 text-green-500">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <div>
                                        <h5 className="font-semibold text-sm">Quality Verified</h5>
                                        <p className="text-xs text-gray-500 mt-1">Inspected by Prime experts before shipping.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 rounded-full bg-blue-500/10 text-blue-500">
                                        <Truck size={20} />
                                    </div>
                                    <div>
                                        <h5 className="font-semibold text-sm">Express Logistics</h5>
                                        <p className="text-xs text-gray-500 mt-1">Dispatched within 48 hours of order confirmation.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/10">
                                <div className="flex items-baseline gap-2 mb-6">
                                    <span className="text-4xl font-bold tracking-tight">₹{product.price.toLocaleString()}</span>
                                    <span className="text-gray-500 text-sm">/ piece</span>
                                </div>
                                <button 
                                  onClick={(e) => handleAddToCart(e, product)}
                                  className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                                >
                                    <ShoppingCart size={20} />
                                    Add to Bulk Cart
                                </button>
                            </div>
                         </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};