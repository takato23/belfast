import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { products as initialProducts, looks as initialLooks, initialSiteConfig, initialStamps, Product, Look, SiteConfig, Stamp } from '../data/storeData';

export interface CartItem {
  id: string; // Unique ID for the cart item (e.g., productID + size + custom details)
  name: string;
  price: number;
  quantity: number;
  image: string;
  details?: string; // e.g., "Talle: M" or "Color: Negra, Estampa: The Doors"
}

interface StoreContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateCartItemQuantity: (id: string, quantity: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (val: boolean) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  toastMessage: string | null;
  closeToast: () => void;
  isCartAnimating: boolean;
  
  // CMS State
  isAdminOpen: boolean;
  setIsAdminOpen: (val: boolean) => void;
  siteConfig: SiteConfig;
  setSiteConfig: (config: SiteConfig) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  looks: Look[];
  setLooks: (looks: Look[]) => void;
  stamps: Stamp[];
  setStamps: (stamps: Stamp[]) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('belfast_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCartAnimating, setIsCartAnimating] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Initialize CMS state from localStorage or defaults
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('belfast_config');
    return saved ? JSON.parse(saved) : initialSiteConfig;
  });
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('belfast_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  
  const [looks, setLooks] = useState<Look[]>(() => {
    const saved = localStorage.getItem('belfast_looks');
    return saved ? JSON.parse(saved) : initialLooks;
  });

  const [stamps, setStamps] = useState<Stamp[]>(() => {
    const saved = localStorage.getItem('belfast_stamps');
    return saved ? JSON.parse(saved) : initialStamps;
  });

  // Persist to localStorage
  useEffect(() => { localStorage.setItem('belfast_cart', JSON.stringify(cartItems)); }, [cartItems]);
  useEffect(() => { localStorage.setItem('belfast_config', JSON.stringify(siteConfig)); }, [siteConfig]);
  useEffect(() => { localStorage.setItem('belfast_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('belfast_looks', JSON.stringify(looks)); }, [looks]);
  useEffect(() => { localStorage.setItem('belfast_stamps', JSON.stringify(stamps)); }, [stamps]);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const addToCart = (newItem: Omit<CartItem, 'id'>) => {
    // Generate a unique ID based on name and details to group identical items
    const id = `${newItem.name}-${newItem.details || ''}`.replace(/\s+/g, '-').toLowerCase();
    
    setCartItems(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity + newItem.quantity } : item);
      }
      return [...prev, { ...newItem, id }];
    });

    setToastMessage(`AGREGASTE ${newItem.quantity > 1 ? newItem.quantity + 'X ' : ''}"${newItem.name.toUpperCase()}" AL CARRITO`);
    
    // Trigger cart animation
    setIsCartAnimating(true);
    setTimeout(() => setIsCartAnimating(false), 500);
    
    // Auto-hide toast
    setTimeout(() => setToastMessage(null), 4000);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateCartItemQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const closeToast = () => setToastMessage(null);

  return (
    <StoreContext.Provider value={{ 
      cartItems,
      cartCount,
      cartTotal,
      addToCart, 
      removeFromCart,
      updateCartItemQuantity,
      isCartOpen,
      setIsCartOpen,
      searchQuery, 
      setSearchQuery, 
      toastMessage, 
      closeToast, 
      isCartAnimating,
      isAdminOpen,
      setIsAdminOpen,
      siteConfig,
      setSiteConfig,
      products,
      setProducts,
      looks,
      setLooks,
      stamps,
      setStamps
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
