import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function CartDrawer() {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cartItems, 
    removeFromCart, 
    updateCartItemQuantity, 
    cartTotal,
    siteConfig
  } = useStore();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // Build WhatsApp message
    let message = `¡Hola! Quiero hacer un pedido:\n\n`;
    
    cartItems.forEach(item => {
      message += `• ${item.quantity}x ${item.name}`;
      if (item.details) message += ` (${item.details})`;
      message += ` - $${(item.price * item.quantity).toLocaleString('es-AR')}\n`;
    });

    message += `\n*Total: $${cartTotal.toLocaleString('es-AR')}*`;

    // Encode and open WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-brutal-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-brutal-white brutal-border-l z-50 flex flex-col shadow-[-16px_0px_0px_0px_#e60000]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b-4 border-brutal-black">
              <h2 className="text-3xl font-display uppercase tracking-wider flex items-center gap-3">
                <ShoppingBag className="w-8 h-8" />
                TU CARRITO
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 bg-brutal-white brutal-border hover:bg-brutal-accent hover:text-brutal-white transition-colors"
                aria-label="Cerrar carrito"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                  <ShoppingBag className="w-16 h-16" />
                  <p className="font-bold uppercase tracking-widest">El carrito está vacío</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="flex gap-4 bg-brutal-white brutal-border p-3 relative group">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-24 object-cover brutal-border bg-brutal-black/5"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-display uppercase tracking-wide text-lg leading-none mb-1 pr-8">{item.name}</h3>
                        {item.details && (
                          <p className="text-xs font-bold text-brutal-black/60 uppercase tracking-widest">{item.details}</p>
                        )}
                        <p className="font-bold text-brutal-accent mt-1">${item.price.toLocaleString('es-AR')}</p>
                      </div>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center brutal-border h-8">
                          <button 
                            onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-full flex items-center justify-center font-bold hover:bg-brutal-black hover:text-brutal-white transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 h-full flex items-center justify-center font-bold text-sm border-x-2 border-brutal-black">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-full flex items-center justify-center font-bold hover:bg-brutal-black hover:text-brutal-white transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-3 right-3 p-2 text-brutal-black/40 hover:text-brutal-accent transition-colors"
                      aria-label="Eliminar producto"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t-4 border-brutal-black bg-brutal-black/5">
                <div className="flex justify-between items-end mb-6">
                  <span className="font-bold uppercase tracking-widest">TOTAL</span>
                  <span className="text-4xl font-display text-brutal-accent">${cartTotal.toLocaleString('es-AR')}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-brutal-black text-brutal-white py-5 font-display text-2xl tracking-widest uppercase flex items-center justify-center gap-3 hover:bg-[#25D366] brutal-border transition-colors shadow-[8px_8px_0px_0px_#e60000] hover:-translate-y-1 active:translate-y-0 active:shadow-[2px_2px_0px_0px_#e60000]"
                >
                  FINALIZAR COMPRA
                </button>
                <p className="text-center text-xs font-bold uppercase tracking-widest text-brutal-black/50 mt-4">
                  Serás redirigido a WhatsApp para coordinar el pago y envío.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
