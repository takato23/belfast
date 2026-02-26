import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ShoppingBag, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Look, Product } from '../data/storeData';
import { useStore } from '../context/StoreContext';

export function Lookbook() {
  const [activeLook, setActiveLook] = useState<Look | null>(null);
  const [expandedLookId, setExpandedLookId] = useState<string | null>(null);
  const { addToCart, looks, products } = useStore();

  // Mix & Match State
  const tops = products.filter(p => p.category === 'Remeras');
  const bottoms = products.filter(p => p.category === 'Bermudas');
  const accessories = products.filter(p => p.category === 'Accesorios');

  const [selectedTopIndex, setSelectedTopIndex] = useState(0);
  const [selectedBottomIndex, setSelectedBottomIndex] = useState(0);
  const [selectedAccessoryIndex, setSelectedAccessoryIndex] = useState(0);

  const selectedTop = tops[selectedTopIndex];
  const selectedBottom = bottoms[selectedBottomIndex];
  const selectedAccessory = accessories[selectedAccessoryIndex];

  const outfitTotal = (selectedTop?.price || 0) + (selectedBottom?.price || 0) + (selectedAccessory?.price || 0);

  const handleAddOutfitToCart = () => {
    if (selectedTop) addToCart({ name: selectedTop.name, price: selectedTop.price, quantity: 1, image: selectedTop.image });
    if (selectedBottom) addToCart({ name: selectedBottom.name, price: selectedBottom.price, quantity: 1, image: selectedBottom.image });
    if (selectedAccessory) addToCart({ name: selectedAccessory.name, price: selectedAccessory.price, quantity: 1, image: selectedAccessory.image });
    
    // Optional: show a success message or trigger the cart drawer
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeLook) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeLook]);

  const renderSelector = (
    items: Product[], 
    currentIndex: number, 
    setIndex: (index: number) => void, 
    label: string
  ) => {
    if (items.length === 0) return null;
    const currentItem = items[currentIndex];

    const next = () => setIndex((currentIndex + 1) % items.length);
    const prev = () => setIndex((currentIndex - 1 + items.length) % items.length);

    return (
      <div className="flex flex-col items-center bg-brutal-white brutal-border p-4 relative group">
        <div className="absolute top-0 left-0 bg-brutal-black text-brutal-white px-3 py-1 text-xs font-bold uppercase tracking-widest z-10">
          {label}
        </div>
        <div className="relative w-full aspect-square mb-4 overflow-hidden bg-brutal-white">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentItem.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              src={currentItem.image}
              alt={currentItem.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          <button 
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-brutal-white brutal-border p-1 hover:bg-brutal-accent hover:text-brutal-white transition-colors z-10"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-brutal-white brutal-border p-1 hover:bg-brutal-accent hover:text-brutal-white transition-colors z-10"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        <div className="text-center w-full">
          <h4 className="font-display uppercase tracking-wide text-lg truncate px-2">{currentItem.name}</h4>
          <p className="text-brutal-accent font-bold">${currentItem.price.toLocaleString('es-AR')}</p>
        </div>
      </div>
    );
  };

  return (
    <section id="lookbook" className="py-24 bg-brutal-black text-brutal-white brutal-border-y">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 border-b-4 border-brutal-white pb-8">
          <h2 className="text-6xl md:text-8xl font-display tracking-wider uppercase mb-4">LOOKBOOK</h2>
          <p className="text-brutal-white/70 font-bold max-w-md mx-auto uppercase tracking-widest">Inspiración para tu día a día. Combiná nuestras prendas y armá tu propio estilo.</p>
        </div>

        {/* Interactive Mix & Match Section */}
        <div className="mb-24 bg-brutal-white text-brutal-black brutal-border p-6 md:p-12 shadow-[16px_16px_0px_0px_#e60000]">
          <div className="text-center mb-10">
            <h3 className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-2">ARMÁ TU OUTFIT</h3>
            <p className="text-brutal-black/70 font-bold uppercase tracking-widest text-sm">Creá tu propia combinación interactiva</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {renderSelector(tops, selectedTopIndex, setSelectedTopIndex, 'TOP')}
            {renderSelector(bottoms, selectedBottomIndex, setSelectedBottomIndex, 'BOTTOM')}
            {renderSelector(accessories, selectedAccessoryIndex, setSelectedAccessoryIndex, 'ACCESORIO')}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-t-4 border-brutal-black pt-8 gap-6">
            <div className="text-center md:text-left">
              <p className="text-sm font-bold uppercase tracking-widest text-brutal-black/60 mb-1">TOTAL DEL OUTFIT</p>
              <p className="text-4xl font-display text-brutal-accent">${outfitTotal.toLocaleString('es-AR')}</p>
            </div>
            <button 
              onClick={handleAddOutfitToCart}
              className="w-full md:w-auto bg-brutal-black text-brutal-white px-12 py-4 font-display text-2xl tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-brutal-accent brutal-border transition-all hover:scale-[1.02] active:scale-95 focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
            >
              <ShoppingBag className="w-6 h-6" />
              COMPRAR OUTFIT
            </button>
          </div>
        </div>

        {/* Existing Lookbook Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {looks.map((look, index) => {
            const lookProducts = look.productIds.map(id => products.find(p => p.id === id)).filter(Boolean);
            const isExpanded = expandedLookId === look.id;

            return (
              <motion.div
                layout
                key={look.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative flex flex-col bg-brutal-white brutal-border"
              >
                <div 
                  className="relative h-[60vh] min-h-[400px] cursor-pointer overflow-hidden"
                  onClick={() => setExpandedLookId(isExpanded ? null : look.id)}
                >
                  <motion.img
                    layout="position"
                    src={look.image}
                    alt={look.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transform transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brutal-black/90 via-brutal-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-80" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end">
                    <h3 className="text-4xl font-display uppercase tracking-wider text-brutal-white mb-2">{look.title}</h3>
                    <p className="text-brutal-accent font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                      {isExpanded ? 'OCULTAR PRENDAS' : 'VER PRENDAS'} 
                      <ArrowRight className={`w-4 h-4 transition-transform ${isExpanded ? '-rotate-90' : 'rotate-90'}`} />
                    </p>
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t-4 border-brutal-black bg-brutal-white text-brutal-black"
                    >
                      <div className="p-6 md:p-8 flex flex-col gap-6">
                        {lookProducts.map(product => product && (
                          <div key={product.id} className="flex gap-4 items-start">
                            <img 
                              src={product.image} 
                              alt={product.name} 
                              className="w-20 h-20 object-cover brutal-border bg-brutal-black shrink-0" 
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <a 
                                href={`#product-${product.id}`} 
                                className="text-lg font-display uppercase tracking-wide hover:text-brutal-accent hover:underline underline-offset-4 decoration-brutal-accent transition-colors"
                              >
                                {product.name}
                              </a>
                              <p className="text-brutal-accent font-bold text-lg mb-1">${product.price.toLocaleString('es-AR')}</p>
                              <p className="text-sm font-medium text-brutal-black/70 line-clamp-2">{product.description}</p>
                            </div>
                          </div>
                        ))}
                        <button 
                          onClick={() => setActiveLook(look)}
                          className="w-full mt-4 bg-brutal-black text-brutal-white py-4 font-display text-2xl tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-brutal-accent brutal-border transition-all hover:scale-[1.02] active:scale-95 focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
                        >
                          COMPRAR LOOK <ArrowRight className="w-6 h-6" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Shop This Look Modal */}
      <AnimatePresence>
        {activeLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brutal-black/80 backdrop-blur-sm"
            onClick={() => setActiveLook(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="look-modal-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brutal-white text-brutal-black brutal-border w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row relative shadow-[16px_16px_0px_0px_#e60000]"
            >
              <button 
                onClick={() => setActiveLook(null)}
                aria-label="Cerrar modal de look"
                className="absolute top-4 right-4 z-10 p-2 bg-brutal-white brutal-border hover:bg-brutal-accent hover:text-brutal-white transition-colors focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>

              {/* Look Image */}
              <div className="w-full md:w-2/5 bg-brutal-black brutal-border-r relative">
                <img 
                  src={activeLook.image} 
                  alt={activeLook.title} 
                  className="w-full h-full object-cover aspect-square md:aspect-auto"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brutal-black/80 to-transparent flex items-end p-8">
                  <h2 id="look-modal-title" className="text-4xl font-display uppercase tracking-wider text-brutal-white">
                    {activeLook.title}
                  </h2>
                </div>
              </div>

              {/* Look Products */}
              <div className="w-full md:w-3/5 p-6 md:p-10 flex flex-col">
                <h3 className="text-2xl font-display uppercase tracking-wider mb-6 border-b-2 border-brutal-black pb-4">
                  PRENDAS EN ESTE LOOK
                </h3>
                
                <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                  {activeLook.productIds.map(id => {
                    const product = products.find(p => p.id === id);
                    if (!product) return null;
                    
                    return (
                      <div key={product.id} className="flex gap-4 items-center bg-brutal-white border-2 border-brutal-black/10 p-4 hover:border-brutal-black transition-colors">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-24 h-24 object-cover brutal-border bg-brutal-black shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1">
                          <span className="text-xs font-bold uppercase tracking-widest text-brutal-black/60">{product.category}</span>
                          <h4 className="text-lg font-display uppercase tracking-wide leading-tight mt-1">{product.name}</h4>
                          <p className="text-brutal-accent font-bold">${product.price.toLocaleString('es-AR')}</p>
                        </div>
                        <button 
                          onClick={() => addToCart({
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            image: product.image
                          })}
                          aria-label={`Agregar ${product.name} al carrito`}
                          className="p-3 bg-brutal-white brutal-border hover:bg-brutal-accent hover:text-brutal-white transition-colors focus-visible:ring-2 focus-visible:ring-brutal-accent outline-none"
                        >
                          <ShoppingBag className="w-5 h-5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-brutal-black">
                  <button 
                    onClick={() => {
                      activeLook.productIds.forEach(id => {
                        const product = products.find(p => p.id === id);
                        if (product) {
                          addToCart({
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            image: product.image
                          });
                        }
                      });
                      setActiveLook(null);
                    }}
                    className="w-full bg-brutal-black text-brutal-white py-4 font-display text-2xl tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-brutal-accent brutal-border transition-colors focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
                  >
                    <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                    AGREGAR TODO AL CARRITO
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
