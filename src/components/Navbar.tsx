import { ShoppingBag, Menu, Search, X, Settings } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount, isCartAnimating, searchQuery, setSearchQuery, siteConfig, setIsAdminOpen, setIsCartOpen } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = '#shop';
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-brutal-white brutal-border-b' : 'bg-brutal-white brutal-border-b'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          {/* Left: Mobile Menu & Desktop Nav */}
          <div className="flex-1 flex justify-start">
            <button 
              className="lg:hidden p-2 -ml-2 text-brutal-black hover:text-brutal-accent transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>

            <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
              <a href="#shop" className="text-sm font-bold tracking-widest uppercase hover:text-brutal-accent transition-colors">SHOP</a>
              <a href="#customizer" className="text-sm font-bold tracking-widest uppercase hover:text-brutal-accent transition-colors text-brutal-accent">CREÁ TU REMERA</a>
              <a href="#lookbook" className="text-sm font-bold tracking-widest uppercase hover:text-brutal-accent transition-colors">LOOKBOOK</a>
              <a href="#about" className="text-sm font-bold tracking-widest uppercase hover:text-brutal-accent transition-colors">NOSOTROS</a>
            </nav>
          </div>

          {/* Center: Logo */}
          <div className="shrink-0 px-2 md:px-4 text-center">
            <a href="#" className="text-2xl md:text-3xl lg:text-4xl font-display uppercase tracking-wider whitespace-nowrap">
              {siteConfig.brand.name} <span className="text-brutal-accent hidden sm:inline">{siteConfig.brand.subtitle}</span>
            </a>
          </div>

          {/* Right: Actions */}
          <div className="flex-1 flex items-center justify-end gap-2 md:gap-6">
            {/* Admin Toggle */}
            <button 
              onClick={() => setIsAdminOpen(true)}
              className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-brutal-black text-brutal-white px-3 py-1.5 hover:bg-brutal-accent transition-colors brutal-border"
            >
              <Settings className="w-4 h-4" /> ADMIN
            </button>

            {/* Search Toggle */}
            <div className="relative hidden md:flex items-center">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.form 
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    onSubmit={handleSearchSubmit}
                    className="absolute right-10 overflow-hidden"
                  >
                    <input 
                      type="text" 
                      placeholder="BUSCAR..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-brutal-white text-brutal-black brutal-border py-1 px-3 font-bold uppercase text-sm focus:outline-none focus:ring-2 focus:ring-brutal-accent"
                      autoFocus
                    />
                  </motion.form>
                )}
              </AnimatePresence>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 -mr-2 text-brutal-black hover:text-brutal-accent transition-colors z-10 bg-brutal-white"
              >
                {isSearchOpen ? <X className="w-6 h-6" /> : <Search className="w-6 h-6" />}
              </button>
            </div>

            {/* Cart Icon */}
            <motion.button 
              onClick={() => setIsCartOpen(true)}
              animate={isCartAnimating ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="p-2 -mr-2 text-brutal-black hover:text-brutal-accent transition-colors relative"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-brutal-accent text-brutal-white text-[10px] font-bold flex items-center justify-center rounded-full brutal-border">
                  {cartCount}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brutal-black/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-4/5 max-w-sm bg-brutal-white brutal-border-r p-6 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-3xl font-display uppercase tracking-wider">{siteConfig.brand.name}</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 hover:text-brutal-accent transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleSearchSubmit} className="mb-8 flex">
                <input 
                  type="text" 
                  placeholder="BUSCAR..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-brutal-white text-brutal-black brutal-border py-3 px-4 font-bold uppercase text-sm focus:outline-none focus:ring-2 focus:ring-brutal-accent"
                />
                <button type="submit" className="bg-brutal-black text-brutal-white px-4 brutal-border ml-[-2px]">
                  <Search className="w-5 h-5" />
                </button>
              </form>

              <nav className="flex flex-col gap-6">
                <a href="#shop" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-display uppercase tracking-wide hover:text-brutal-accent transition-colors">SHOP</a>
                <a href="#customizer" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-display uppercase tracking-wide hover:text-brutal-accent transition-colors text-brutal-accent">CREÁ TU REMERA</a>
                <a href="#lookbook" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-display uppercase tracking-wide hover:text-brutal-accent transition-colors">LOOKBOOK</a>
                <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-display uppercase tracking-wide hover:text-brutal-accent transition-colors">NOSOTROS</a>
              </nav>

              <div className="mt-auto pt-8 border-t-2 border-brutal-black flex flex-col gap-4">
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); setIsAdminOpen(true); }}
                  className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest bg-brutal-black text-brutal-white py-3 brutal-border"
                >
                  <Settings className="w-4 h-4" /> PANEL DE CONTROL
                </button>
                <a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors text-center">LOGIN / REGISTER</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
