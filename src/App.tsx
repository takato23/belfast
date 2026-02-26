/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Shop } from './components/Shop';
import { Lookbook } from './components/Lookbook';
import { Customizer } from './components/Customizer';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { StoreProvider, useStore } from './context/StoreContext';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

function Toast() {
  const { toastMessage, closeToast } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-[100] bg-brutal-accent text-brutal-white px-6 py-4 brutal-border shadow-[8px_8px_0px_0px_#050505] flex items-center gap-4 max-w-sm"
        >
          <span className="font-bold uppercase tracking-widest text-sm leading-tight">
            {toastMessage}
          </span>
          <button 
            onClick={closeToast}
            className="p-1 hover:bg-brutal-white hover:text-brutal-accent transition-colors brutal-border"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-brutal-white text-brutal-black font-sans selection:bg-brutal-accent selection:text-brutal-white">
        <Navbar />
        
        <main>
          <Hero />
          <Shop />
          <Customizer />
          <Lookbook />
          <AboutSection />
        </main>

        <Footer />
        <Toast />
        <CartDrawer />
        <AdminDashboard />
      </div>
    </StoreProvider>
  );
}
