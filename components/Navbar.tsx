import React from 'react';
import { NavItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, ShoppingCart } from 'lucide-react';

interface NavbarProps {
  items: NavItem[];
  onNavigate: (id: string) => void;
  onLoginClick: () => void;
  onCartClick: () => void;
  isLoggedIn: boolean;
  username?: string;
  cartCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  items, 
  onNavigate, 
  onLoginClick, 
  onCartClick, 
  isLoggedIn, 
  username,
  cartCount 
}) => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('hero')}>
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-black" />
          </div>
          <span className="font-bold text-xl tracking-tight">Prime Embroideries</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onCartClick}
            className="relative p-2 text-gray-400 hover:text-white transition-colors"
          >
            <ShoppingCart size={20} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute top-0 right-0 w-4 h-4 bg-accent text-black text-[10px] font-bold flex items-center justify-center rounded-full"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {isLoggedIn ? (
            <div className="flex items-center gap-2 text-sm text-gray-300 pl-2 border-l border-white/10">
              <User size={16} />
              <span>{username}</span>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="text-sm font-medium px-4 py-2 rounded-full border border-white/20 hover:border-white hover:bg-white/5 transition-all duration-300"
            >
              Log in
            </button>
          )}
        </div>
      </div>
    </motion.nav>
  );
};