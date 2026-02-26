import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Trash2 } from 'lucide-react';

type ShirtColor = 'black' | 'white';
type Placement = 'center' | 'heart' | 'back';

const SHIRT_IMAGES = {
  black: {
    front: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1974&auto=format&fit=crop',
    back: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop'
  },
  white: {
    front: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop',
    back: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1974&auto=format&fit=crop'
  }
};

const PLACEMENT_STYLES = {
  center: 'top-[35%] left-1/2 -translate-x-1/2 w-[35%]',
  heart: 'top-[32%] left-[65%] -translate-x-1/2 w-[15%]',
  back: 'top-[35%] left-1/2 -translate-x-1/2 w-[35%]'
};

export function Customizer() {
  const { stamps, addToCart } = useStore();
  const [color, setColor] = useState<ShirtColor>('black');
  const [placement, setPlacement] = useState<Placement>('center');
  const [selectedStampId, setSelectedStampId] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const selectedStamp = stamps.find(s => s.id === selectedStampId);

  // Filter stamps based on shirt color to prevent invisible stamps (e.g. white on white)
  const availableStamps = stamps.filter(s => 
    s.type === 'both' || 
    (color === 'black' ? s.type === 'dark' : s.type === 'light')
  );

  // If the current selected stamp is no longer available after color change, deselect it
  useEffect(() => {
    if (selectedStampId && !availableStamps.find(s => s.id === selectedStampId)) {
      setSelectedStampId(null);
    }
  }, [color, availableStamps, selectedStampId]);

  const handleAddToCart = () => {
    if (!selectedStamp) return;
    const colorName = color === 'black' ? 'Negra' : 'Blanca';
    const placementName = placement === 'center' ? 'Centro' : placement === 'heart' ? 'Corazón' : 'Espalda';
    
    addToCart({
      name: 'Remera Personalizada',
      price: 25000, // Base price for custom shirts
      quantity: 1,
      image: selectedStamp.image, // Show the stamp as the main image in the cart
      details: `Color: ${colorName}, Estampa: ${selectedStamp.name} (${placementName})`
    });
  };

  const handleStampSelect = (id: string) => {
    setSelectedStampId(id);
    // On mobile, scroll back up to see the preview
    if (window.innerWidth < 1024 && previewRef.current) {
      const y = previewRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="customizer" className="py-16 md:py-24 bg-brutal-white text-brutal-black brutal-border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center mb-10 md:mb-16 border-b-4 border-brutal-black pb-6 md:pb-8">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display tracking-wider uppercase mb-4 text-brutal-accent">CREÁ TU REMERA</h2>
          <p className="text-brutal-black/70 font-bold max-w-xl mx-auto uppercase tracking-widest text-sm md:text-base">
            Elegí el color, la posición y la estampa. Nosotros nos encargamos del resto. Simple y directo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Preview Area - Sticky on Desktop */}
          <div className="lg:sticky lg:top-28" ref={previewRef}>
            <div className="relative aspect-square sm:aspect-[4/5] lg:aspect-[3/4] bg-brutal-black brutal-border overflow-hidden group shadow-[8px_8px_0px_0px_#050505]">
              <img 
                src={SHIRT_IMAGES[color][placement === 'back' ? 'back' : 'front']} 
                alt={`Remera ${color} ${placement === 'back' ? 'espalda' : 'frente'}`}
                className={`w-full h-full object-cover transition-all duration-500 ${color === 'black' ? 'grayscale' : ''}`}
                referrerPolicy="no-referrer"
              />
              
              {/* Stamp Overlay */}
              {selectedStamp && (
                <motion.div 
                  key={`${selectedStamp.id}-${placement}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`absolute ${PLACEMENT_STYLES[placement]} z-10 drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]`}
                >
                  <img 
                    src={selectedStamp.image} 
                    alt={selectedStamp.name}
                    className="w-full h-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              )}

              {/* Back indicator */}
              {placement === 'back' && (
                <div className="absolute top-4 left-4 bg-brutal-white text-brutal-black px-3 py-1 font-bold text-xs uppercase tracking-widest brutal-border shadow-[2px_2px_0px_0px_#e60000] z-20">
                  VISTA ESPALDA
                </div>
              )}
            </div>
          </div>

          {/* Controls Area */}
          <div className="flex flex-col gap-8 md:gap-10">
            
            {/* 1. Color */}
            <div className="bg-brutal-white brutal-border p-6 shadow-[4px_4px_0px_0px_#050505]">
              <h3 className="text-xl md:text-2xl font-display uppercase tracking-wider mb-4 border-b-2 border-brutal-black pb-2">1. COLOR DE REMERA</h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => setColor('black')}
                  className={`w-14 h-14 md:w-16 md:h-16 rounded-full brutal-border transition-transform ${color === 'black' ? 'scale-110 shadow-[4px_4px_0px_0px_#e60000] ring-4 ring-brutal-accent ring-offset-2' : 'hover:scale-105'}`}
                  style={{ backgroundColor: '#1a1a1a' }}
                  aria-label="Remera Negra"
                />
                <button 
                  onClick={() => setColor('white')}
                  className={`w-14 h-14 md:w-16 md:h-16 rounded-full brutal-border transition-transform ${color === 'white' ? 'scale-110 shadow-[4px_4px_0px_0px_#e60000] ring-4 ring-brutal-accent ring-offset-2' : 'hover:scale-105'}`}
                  style={{ backgroundColor: '#f4f4f0' }}
                  aria-label="Remera Blanca"
                />
              </div>
            </div>

            {/* 2. Posición */}
            <div className="bg-brutal-white brutal-border p-6 shadow-[4px_4px_0px_0px_#050505]">
              <h3 className="text-xl md:text-2xl font-display uppercase tracking-wider mb-4 border-b-2 border-brutal-black pb-2">2. POSICIÓN</h3>
              <div className="grid grid-cols-3 gap-2 md:gap-4">
                <button 
                  onClick={() => setPlacement('center')}
                  className={`py-3 md:py-4 font-bold uppercase tracking-widest text-xs md:text-sm brutal-border transition-all ${placement === 'center' ? 'bg-brutal-black text-brutal-white shadow-[4px_4px_0px_0px_#e60000] -translate-y-1 -translate-x-1' : 'bg-brutal-white text-brutal-black hover:bg-brutal-black/5'}`}
                >
                  CENTRO
                </button>
                <button 
                  onClick={() => setPlacement('heart')}
                  className={`py-3 md:py-4 font-bold uppercase tracking-widest text-xs md:text-sm brutal-border transition-all ${placement === 'heart' ? 'bg-brutal-black text-brutal-white shadow-[4px_4px_0px_0px_#e60000] -translate-y-1 -translate-x-1' : 'bg-brutal-white text-brutal-black hover:bg-brutal-black/5'}`}
                >
                  CORAZÓN
                </button>
                <button 
                  onClick={() => setPlacement('back')}
                  className={`py-3 md:py-4 font-bold uppercase tracking-widest text-xs md:text-sm brutal-border transition-all ${placement === 'back' ? 'bg-brutal-black text-brutal-white shadow-[4px_4px_0px_0px_#e60000] -translate-y-1 -translate-x-1' : 'bg-brutal-white text-brutal-black hover:bg-brutal-black/5'}`}
                >
                  ESPALDA
                </button>
              </div>
            </div>

            {/* 3. Estampa */}
            <div className="bg-brutal-white brutal-border p-6 shadow-[4px_4px_0px_0px_#050505]">
              <div className="flex justify-between items-end mb-4 border-b-2 border-brutal-black pb-2">
                <h3 className="text-xl md:text-2xl font-display uppercase tracking-wider">3. DISEÑO</h3>
                {selectedStampId && (
                  <button 
                    onClick={() => setSelectedStampId(null)}
                    className="text-xs font-bold uppercase text-brutal-accent hover:text-brutal-black transition-colors flex items-center gap-1 bg-brutal-black/5 px-3 py-2 brutal-border"
                  >
                    <Trash2 className="w-4 h-4" /> QUITAR ESTAMPA
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 md:gap-4 max-h-[300px] overflow-y-auto p-1">
                {stamps.map(stamp => {
                  const isAvailable = stamp.type === 'both' || (color === 'black' ? stamp.type === 'dark' : stamp.type === 'light');
                  
                  return (
                    <button
                      key={stamp.id}
                      onClick={() => isAvailable && handleStampSelect(stamp.id)}
                      disabled={!isAvailable}
                      className={`aspect-square p-2 brutal-border flex items-center justify-center transition-all relative ${
                        !isAvailable 
                          ? 'opacity-30 cursor-not-allowed grayscale' 
                          : selectedStampId === stamp.id 
                            ? 'bg-brutal-accent/10 border-brutal-accent shadow-[4px_4px_0px_0px_#e60000] -translate-y-1 -translate-x-1 ring-2 ring-brutal-accent' 
                            : 'bg-brutal-white hover:bg-brutal-black/5 hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_#050505]'
                      }`}
                    >
                      <img 
                        src={stamp.image} 
                        alt={stamp.name} 
                        className="w-full h-full object-contain drop-shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                      {!isAvailable && (
                        <div className="absolute inset-0 flex items-center justify-center bg-brutal-white/50">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-brutal-black bg-brutal-white px-1 brutal-border">
                            NO VISIBLE
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
                {stamps.length === 0 && (
                  <div className="col-span-full py-8 text-center text-brutal-black/50 font-bold uppercase text-sm">
                    No hay estampas disponibles para este color de remera.
                  </div>
                )}
              </div>
            </div>

            {/* Action */}
            <div className="mt-4 lg:mt-auto">
              <button 
                onClick={handleAddToCart}
                disabled={!selectedStampId}
                className={`w-full py-5 md:py-6 font-display text-xl md:text-2xl tracking-widest uppercase flex items-center justify-center gap-3 brutal-border transition-all ${
                  selectedStampId 
                    ? 'bg-brutal-accent text-brutal-white hover:bg-brutal-black hover:text-brutal-white shadow-[8px_8px_0px_0px_#050505] hover:-translate-y-1 active:translate-y-0 active:shadow-[2px_2px_0px_0px_#050505]' 
                    : 'bg-brutal-black/10 text-brutal-black/40 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-6 h-6" />
                {selectedStampId ? 'AGREGAR AL CARRITO' : 'SELECCIONÁ UNA ESTAMPA'}
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
