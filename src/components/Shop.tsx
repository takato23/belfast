import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Filter, Eye, X, Share2 } from 'lucide-react';
import { Product } from '../data/storeData';
import { useStore } from '../context/StoreContext';

const categories = ['Todas', 'Remeras', 'Bermudas', 'Accesorios'];
const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

export function Shop() {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [activeSize, setActiveSize] = useState('Todos');
  const [activePrice, setActivePrice] = useState('Todos');
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewQuantity, setQuickViewQuantity] = useState(1);
  const [shareProduct, setShareProduct] = useState<Product | null>(null);
  const [animatingProductId, setAnimatingProductId] = useState<string | null>(null);
  const { searchQuery, addToCart, products } = useStore();

  const handleAddToCart = (productName: string, quantity: number = 1, productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      addToCart({
        name: product.name,
        price: product.price,
        quantity: quantity,
        image: product.image
      });
      setAnimatingProductId(productId);
      setTimeout(() => setAnimatingProductId(null), 600);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'Todas' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Simple price logic mapping
    let matchesPrice = true;
    if (activePrice === 'Hasta $20.000') matchesPrice = p.price < 20000;
    if (activePrice === '$20.000 - $30.000') matchesPrice = p.price >= 20000 && p.price <= 30000;
    if (activePrice === 'Más de $30.000') matchesPrice = p.price > 30000;

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (quickViewProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [quickViewProduct]);

  return (
    <section id="shop" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative scroll-mt-20">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b-4 border-brutal-black pb-6">
        <div>
          <h2 className="text-5xl md:text-7xl font-display tracking-wider uppercase">CATÁLOGO</h2>
          <p className="text-brutal-black/70 font-bold mt-2 uppercase tracking-widest">Nuevos diseños. Actitud de sobra.</p>
        </div>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
          aria-controls="filters-panel"
          className="md:hidden mt-6 flex items-center gap-2 font-bold uppercase tracking-widest bg-brutal-black text-brutal-white px-4 py-2 brutal-border focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
        >
          <Filter className="w-5 h-5" aria-hidden="true" />
          Filtros
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside 
          id="filters-panel"
          className={`w-full md:w-64 shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}
        >
          <div className="sticky top-32 space-y-10">
            
            {/* Categorías */}
            <fieldset>
              <legend className="text-2xl font-display uppercase tracking-wider mb-4 border-b-2 border-brutal-black pb-2 w-full">CATEGORÍAS</legend>
              <div className="flex flex-col gap-2">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={activeCategory === cat}
                    className={`px-4 py-3 font-bold uppercase tracking-widest text-sm text-left brutal-border transition-all focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none ${
                      activeCategory === cat 
                        ? 'bg-brutal-black text-brutal-white shadow-[4px_4px_0px_0px_#e60000] translate-x-[-2px] translate-y-[-2px]' 
                        : 'bg-brutal-white text-brutal-black hover:bg-brutal-accent hover:text-brutal-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Talles */}
            <fieldset>
              <legend className="text-2xl font-display uppercase tracking-wider mb-4 border-b-2 border-brutal-black pb-2 w-full">TALLES</legend>
              <div className="grid grid-cols-3 gap-2">
                {sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setActiveSize(size)}
                    aria-pressed={activeSize === size}
                    className={`h-12 flex items-center justify-center font-bold uppercase text-sm brutal-border transition-all focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none ${
                      activeSize === size
                        ? 'bg-brutal-black text-brutal-white shadow-[4px_4px_0px_0px_#e60000] translate-x-[-2px] translate-y-[-2px]' 
                        : 'bg-brutal-white text-brutal-black hover:bg-brutal-accent hover:text-brutal-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </fieldset>

            {/* Precio */}
            <fieldset>
              <legend className="text-2xl font-display uppercase tracking-wider mb-4 border-b-2 border-brutal-black pb-2 w-full">PRECIO</legend>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'Todos', label: 'Todos los precios' },
                  { id: 'Hasta $20.000', label: 'Menos de $20.000' },
                  { id: '$20.000 - $30.000', label: '$20.000 - $30.000' },
                  { id: 'Más de $30.000', label: 'Más de $30.000' }
                ].map(price => (
                  <button 
                    key={price.id}
                    onClick={() => setActivePrice(price.id)}
                    aria-pressed={activePrice === price.id}
                    className={`px-4 py-3 font-bold uppercase tracking-widest text-sm text-left brutal-border transition-all focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none ${
                      activePrice === price.id
                        ? 'bg-brutal-black text-brutal-white shadow-[4px_4px_0px_0px_#e60000] translate-x-[-2px] translate-y-[-2px]' 
                        : 'bg-brutal-white text-brutal-black hover:bg-brutal-accent hover:text-brutal-white'
                    }`}
                  >
                    {price.label}
                  </button>
                ))}
              </div>
            </fieldset>

          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 flex flex-col">
          {/* Product Count & Search Info */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div 
              aria-live="polite" 
              className="text-sm font-bold uppercase tracking-widest text-brutal-black/60 bg-brutal-black/5 inline-block px-3 py-1 brutal-border"
            >
              Mostrando {filteredProducts.length} de {products.length} productos
            </div>
            {searchQuery && (
              <div className="text-sm font-bold uppercase tracking-widest text-brutal-white bg-brutal-accent inline-block px-3 py-1 brutal-border">
                Búsqueda: "{searchQuery}"
              </div>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-12 text-center border-4 border-dashed border-brutal-black/20">
              <p className="text-2xl font-display uppercase tracking-wider text-brutal-black/50">No se encontraron productos.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  id={`product-${product.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  animate={animatingProductId === product.id ? { 
                    scale: [1, 0.95, 1.05, 1],
                    rotate: [0, -2, 2, 0],
                    filter: ['brightness(1)', 'brightness(1.2)', 'brightness(1)']
                  } : {}}
                  className="group flex flex-col scroll-mt-24"
                >
                  {/* Image Container with Hover Effects */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-brutal-black brutal-border mb-4 transition-all duration-300 group-hover:shadow-[8px_8px_0px_0px_#050505] group-hover:-translate-y-1 group-hover:-translate-x-1">
                    {product.isNew && (
                      <span className="absolute top-4 left-4 z-10 bg-brutal-accent text-brutal-white text-xs font-bold px-3 py-1 uppercase tracking-widest brutal-border">
                        NUEVO
                      </span>
                    )}
                    <button 
                      onClick={() => setShareProduct(product)}
                      className="absolute top-4 right-4 z-10 bg-brutal-white text-brutal-black p-2 brutal-border hover:bg-brutal-accent hover:text-brutal-white transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
                      aria-label={`Compartir ${product.name}`}
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transform transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Hover Actions Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex flex-col gap-2 bg-gradient-to-t from-brutal-black/80 to-transparent pt-12">
                      <button 
                        onClick={() => {
                          setQuickViewQuantity(1);
                          setQuickViewProduct(product);
                        }}
                        aria-label={`Vista rápida de ${product.name}`}
                        className="w-full bg-brutal-white text-brutal-black py-2.5 font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-brutal-black hover:text-brutal-white brutal-border transition-colors focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
                      >
                        <Eye className="w-4 h-4" aria-hidden="true" />
                        VISTA RÁPIDA
                      </button>
                      <button 
                        onClick={() => handleAddToCart(product.name, 1, product.id)}
                        aria-label={`Comprar ${product.name}`}
                        className="w-full bg-brutal-accent text-brutal-white py-2.5 font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-brutal-white hover:text-brutal-black brutal-border transition-colors focus-visible:ring-4 focus-visible:ring-brutal-white outline-none"
                      >
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        COMPRAR
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-brutal-black/60 font-bold uppercase tracking-widest">{product.category}</span>
                    <h3 className="text-xl font-display uppercase tracking-wide text-brutal-black leading-tight">
                      <a href={`#product-${product.id}`} className="hover:text-brutal-accent transition-colors focus-visible:ring-2 focus-visible:ring-brutal-accent outline-none">
                        {product.name}
                      </a>
                    </h3>
                    <p className="text-brutal-accent font-bold text-lg">${product.price.toLocaleString('es-AR')}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brutal-black/80 backdrop-blur-sm"
            onClick={() => setQuickViewProduct(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brutal-white brutal-border w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row relative shadow-[16px_16px_0px_0px_#e60000]"
            >
              <button 
                onClick={() => setQuickViewProduct(null)}
                aria-label="Cerrar vista rápida"
                className="absolute top-4 right-4 z-10 p-2 bg-brutal-white brutal-border hover:bg-brutal-accent hover:text-brutal-white transition-colors focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>

              {/* Modal Image */}
              <div className="w-full md:w-1/2 bg-brutal-black brutal-border-r">
                <img 
                  src={quickViewProduct.image} 
                  alt={quickViewProduct.name} 
                  className="w-full h-full object-cover aspect-[3/4] md:aspect-auto"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Modal Details */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <span className="text-sm font-bold tracking-widest uppercase text-brutal-black/60 mb-2">
                  {quickViewProduct.category}
                </span>
                <h2 id="modal-title" className="text-4xl md:text-5xl font-display uppercase tracking-wider mb-4">
                  {quickViewProduct.name}
                </h2>
                <p className="text-3xl font-bold text-brutal-accent mb-6">
                  ${quickViewProduct.price.toLocaleString('es-AR')}
                </p>
                
                <p className="text-brutal-black/80 font-medium mb-8 leading-relaxed">
                  {quickViewProduct.description || 'Prenda de alta calidad con diseño exclusivo. Ideal para destacar tu estilo urbano y alternativo.'}
                </p>

                <div className="mb-8">
                  <span className="block text-sm font-bold tracking-widest uppercase mb-3">SELECCIONAR TALLE:</span>
                  <div className="flex flex-wrap gap-3">
                    {sizes.map(size => (
                      <button 
                        key={size}
                        className="w-12 h-12 flex items-center justify-center font-bold uppercase brutal-border hover:bg-brutal-black hover:text-brutal-white transition-colors focus-visible:ring-4 focus-visible:ring-brutal-accent outline-none"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <span className="block text-sm font-bold tracking-widest uppercase mb-3">CANTIDAD:</span>
                  <div className="flex items-center brutal-border w-fit">
                    <button 
                      onClick={() => setQuickViewQuantity(Math.max(1, quickViewQuantity - 1))}
                      className="w-12 h-12 flex items-center justify-center font-bold text-xl hover:bg-brutal-black hover:text-brutal-white transition-colors"
                      aria-label="Disminuir cantidad"
                    >
                      -
                    </button>
                    <span className="w-16 h-12 flex items-center justify-center font-bold text-lg border-x-2 border-brutal-black">
                      {quickViewQuantity}
                    </span>
                    <button 
                      onClick={() => setQuickViewQuantity(quickViewQuantity + 1)}
                      className="w-12 h-12 flex items-center justify-center font-bold text-xl hover:bg-brutal-black hover:text-brutal-white transition-colors"
                      aria-label="Aumentar cantidad"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    handleAddToCart(quickViewProduct.name, quickViewQuantity, quickViewProduct.id);
                    setQuickViewProduct(null);
                  }}
                  className="w-full bg-brutal-accent text-brutal-white py-4 font-display text-2xl tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-brutal-black brutal-border transition-colors focus-visible:ring-4 focus-visible:ring-brutal-black outline-none"
                >
                  <ShoppingBag className="w-6 h-6" aria-hidden="true" />
                  AGREGAR AL CARRITO
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {shareProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-brutal-black/80 backdrop-blur-sm"
            onClick={() => setShareProduct(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brutal-white brutal-border p-8 max-w-sm w-full shadow-[8px_8px_0px_0px_#e60000] relative"
            >
              <button 
                onClick={() => setShareProduct(null)}
                className="absolute top-4 right-4 p-2 hover:bg-brutal-black hover:text-brutal-white brutal-border transition-colors"
                aria-label="Cerrar modal de compartir"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h3 className="text-2xl font-display uppercase tracking-wider mb-2">COMPARTIR</h3>
              <p className="text-sm font-bold text-brutal-black/60 uppercase tracking-widest mb-6">{shareProduct.name}</p>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}/#product-${shareProduct.id}`);
                    setShareProduct(null);
                  }} 
                  className="w-full py-3 brutal-border font-bold uppercase tracking-widest text-sm hover:bg-brutal-black hover:text-brutal-white transition-colors"
                >
                  COPIAR LINK
                </button>
                <button 
                  onClick={() => {
                    window.open(`https://wa.me/?text=Mirá este producto: ${window.location.origin}/#product-${shareProduct.id}`, '_blank');
                    setShareProduct(null);
                  }}
                  className="w-full py-3 brutal-border font-bold uppercase tracking-widest text-sm hover:bg-[#25D366] hover:text-brutal-white transition-colors"
                >
                  WHATSAPP
                </button>
                <button 
                  onClick={() => {
                    window.open(`https://twitter.com/intent/tweet?text=Mirá este producto de Belfast&url=${window.location.origin}/#product-${shareProduct.id}`, '_blank');
                    setShareProduct(null);
                  }}
                  className="w-full py-3 brutal-border font-bold uppercase tracking-widest text-sm hover:bg-[#1DA1F2] hover:text-brutal-white transition-colors"
                >
                  X (TWITTER)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
