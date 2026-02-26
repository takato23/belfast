import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Plus, Trash2, Save, Settings, Upload } from 'lucide-react';
import { Product, Look, Stamp } from '../data/storeData';

export function AdminDashboard() {
  const { isAdminOpen, setIsAdminOpen, siteConfig, setSiteConfig, products, setProducts, looks, setLooks, stamps, setStamps } = useStore();
  const [activeTab, setActiveTab] = useState('textos');

  const handleImageUpload = (callback: (base64: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      callback(base64String);
    };
    reader.readAsDataURL(file);
  };

  if (!isAdminOpen) return null;

  const handleConfigChange = (section: string, field: string, value: string) => {
    setSiteConfig({
      ...siteConfig,
      [section]: {
        ...(siteConfig as any)[section],
        [field]: value
      }
    });
  };

  const addProduct = () => {
    const newProduct: Product = { 
      id: Date.now().toString(), 
      name: 'Nuevo Producto', 
      price: 0, 
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop', 
      category: 'Remeras', 
      description: 'Descripción del producto' 
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id: string, field: keyof Product, value: any) => {
    setProducts(products.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const addStamp = () => {
    const newStamp: Stamp = {
      id: Date.now().toString(),
      name: 'Nueva Estampa',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/512px-React-icon.svg.png',
      type: 'both'
    };
    setStamps([...stamps, newStamp]);
  };

  const updateStamp = (id: string, field: keyof Stamp, value: any) => {
    setStamps(stamps.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const deleteStamp = (id: string) => {
    setStamps(stamps.filter(s => s.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[200] bg-brutal-white text-brutal-black overflow-y-auto brutal-border-8 border-brutal-accent">
      <div className="max-w-6xl mx-auto p-6 md:p-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-12 border-b-4 border-brutal-black pb-6">
          <h2 className="text-4xl md:text-6xl font-display uppercase tracking-wider flex items-center gap-4">
            <Settings className="w-10 h-10 text-brutal-accent" />
            PANEL DE CONTROL
          </h2>
          <button 
            onClick={() => setIsAdminOpen(false)}
            className="p-3 bg-brutal-black text-brutal-white hover:bg-brutal-accent brutal-border transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-12">
          {['textos', 'productos', 'estampas', 'lookbook'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-display text-xl uppercase tracking-widest brutal-border transition-all ${
                activeTab === tab 
                  ? 'bg-brutal-accent text-brutal-white shadow-[4px_4px_0px_0px_#050505] translate-x-[-2px] translate-y-[-2px]' 
                  : 'bg-brutal-white text-brutal-black hover:bg-brutal-black hover:text-brutal-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-brutal-white brutal-border p-6 md:p-10 shadow-[12px_12px_0px_0px_#050505]">
          
          {/* TEXTOS E IMÁGENES */}
          {activeTab === 'textos' && (
            <div className="space-y-12">
              <section>
                <h3 className="text-2xl font-display uppercase tracking-wider mb-6 border-b-2 border-brutal-black pb-2 text-brutal-accent">SECCIÓN HERO (INICIO)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-bold uppercase text-sm mb-2">Etiqueta (Badge)</label>
                    <input type="text" value={siteConfig.hero.badge} onChange={(e) => handleConfigChange('hero', 'badge', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-sm mb-2">Título Línea 1</label>
                    <input type="text" value={siteConfig.hero.title1} onChange={(e) => handleConfigChange('hero', 'title1', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-sm mb-2">Título Línea 2 (Transparente)</label>
                    <input type="text" value={siteConfig.hero.title2} onChange={(e) => handleConfigChange('hero', 'title2', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-sm mb-2">Subtítulo</label>
                    <input type="text" value={siteConfig.hero.subtitle} onChange={(e) => handleConfigChange('hero', 'subtitle', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-bold uppercase text-sm mb-2">URL Imagen de Fondo</label>
                    <input type="text" value={siteConfig.hero.image} onChange={(e) => handleConfigChange('hero', 'image', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-bold uppercase text-sm mb-2">Texto Marquesina (Separado por //)</label>
                    <input type="text" value={siteConfig.hero.marquee} onChange={(e) => handleConfigChange('hero', 'marquee', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-2xl font-display uppercase tracking-wider mb-6 border-b-2 border-brutal-black pb-2 text-brutal-accent">SECCIÓN NOSOTROS</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-bold uppercase text-sm mb-2">Título Línea 1</label>
                    <input type="text" value={siteConfig.about.title1} onChange={(e) => handleConfigChange('about', 'title1', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-sm mb-2">Título Línea 2</label>
                    <input type="text" value={siteConfig.about.title2} onChange={(e) => handleConfigChange('about', 'title2', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-bold uppercase text-sm mb-2">Párrafo 1</label>
                    <textarea value={siteConfig.about.desc1} onChange={(e) => handleConfigChange('about', 'desc1', e.target.value)} className="w-full brutal-border p-3 font-bold h-24" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-bold uppercase text-sm mb-2">Párrafo 2</label>
                    <textarea value={siteConfig.about.desc2} onChange={(e) => handleConfigChange('about', 'desc2', e.target.value)} className="w-full brutal-border p-3 font-bold h-24" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-bold uppercase text-sm mb-2">URL Imagen</label>
                    <input type="text" value={siteConfig.about.image} onChange={(e) => handleConfigChange('about', 'image', e.target.value)} className="w-full brutal-border p-3 font-bold" />
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* PRODUCTOS */}
          {activeTab === 'productos' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display uppercase tracking-wider text-brutal-accent">CATÁLOGO DE PRODUCTOS</h3>
                <button onClick={addProduct} className="flex items-center gap-2 bg-brutal-black text-brutal-white px-4 py-2 font-bold uppercase brutal-border hover:bg-brutal-accent transition-colors">
                  <Plus className="w-5 h-5" /> AGREGAR PRODUCTO
                </button>
              </div>
              
              <div className="space-y-6">
                {products.map(product => (
                  <div key={product.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start bg-brutal-white brutal-border p-4">
                    <div className="md:col-span-2">
                      <img src={product.image} alt={product.name} className="w-full aspect-square object-cover brutal-border bg-brutal-black" />
                    </div>
                    <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold uppercase text-xs mb-1">Nombre</label>
                        <input type="text" value={product.name} onChange={(e) => updateProduct(product.id, 'name', e.target.value)} className="w-full brutal-border p-2 font-bold text-sm" />
                      </div>
                      <div>
                        <label className="block font-bold uppercase text-xs mb-1">Precio ($)</label>
                        <input type="number" value={product.price} onChange={(e) => updateProduct(product.id, 'price', Number(e.target.value))} className="w-full brutal-border p-2 font-bold text-sm" />
                      </div>
                      <div>
                        <label className="block font-bold uppercase text-xs mb-1">Categoría</label>
                        <select value={product.category} onChange={(e) => updateProduct(product.id, 'category', e.target.value)} className="w-full brutal-border p-2 font-bold text-sm">
                          <option value="Remeras">Remeras</option>
                          <option value="Bermudas">Bermudas</option>
                          <option value="Accesorios">Accesorios</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-bold uppercase text-xs mb-1">Imagen</label>
                        <div className="flex gap-2 items-center">
                          <label className="cursor-pointer bg-brutal-black text-brutal-white px-3 py-2 font-bold text-xs uppercase brutal-border hover:bg-brutal-accent transition-colors text-center flex-1 flex items-center justify-center gap-2">
                            <Upload className="w-3 h-3" /> SUBIR
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={handleImageUpload((base64) => updateProduct(product.id, 'image', base64))} 
                            />
                          </label>
                          <span className="text-xs font-bold uppercase text-brutal-black/50">O</span>
                          <input 
                            type="text" 
                            value={product.image} 
                            onChange={(e) => updateProduct(product.id, 'image', e.target.value)} 
                            className="flex-1 brutal-border p-2 font-bold text-sm focus:ring-2 focus:ring-brutal-accent outline-none" 
                            placeholder="Pegar URL..." 
                          />
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-bold uppercase text-xs mb-1">Descripción</label>
                        <textarea value={product.description} onChange={(e) => updateProduct(product.id, 'description', e.target.value)} className="w-full brutal-border p-2 font-bold text-sm h-16" />
                      </div>
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <button onClick={() => deleteProduct(product.id)} className="p-3 bg-brutal-white text-brutal-accent brutal-border hover:bg-brutal-accent hover:text-brutal-white transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ESTAMPAS */}
          {activeTab === 'estampas' && (
            <div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h3 className="text-2xl font-display uppercase tracking-wider text-brutal-accent">GESTIÓN DE ESTAMPAS</h3>
                  <p className="text-sm font-bold text-brutal-black/70 mt-1">Configurá los logos para la sección "Creá tu Remera". Usá imágenes PNG con fondo transparente.</p>
                </div>
                <button onClick={addStamp} className="flex items-center gap-2 bg-brutal-black text-brutal-white px-4 py-3 font-bold uppercase brutal-border hover:bg-brutal-accent transition-colors shrink-0">
                  <Plus className="w-5 h-5" /> AGREGAR ESTAMPA
                </button>
              </div>
              
              <div className="space-y-6">
                {stamps.map(stamp => (
                  <div key={stamp.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-brutal-white brutal-border p-6 shadow-[4px_4px_0px_0px_#050505]">
                    <div className="md:col-span-3 bg-brutal-black/5 flex items-center justify-center p-4 brutal-border aspect-square relative group">
                      <img src={stamp.image} alt={stamp.name} className="w-full h-full object-contain drop-shadow-md" />
                      <div className="absolute inset-0 bg-brutal-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                        <span className="text-brutal-white font-bold text-xs uppercase tracking-widest">Vista Previa</span>
                      </div>
                    </div>
                    <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold uppercase text-xs mb-2">Nombre de la Estampa</label>
                        <input type="text" value={stamp.name} onChange={(e) => updateStamp(stamp.id, 'name', e.target.value)} className="w-full brutal-border p-3 font-bold text-sm focus:ring-2 focus:ring-brutal-accent outline-none" placeholder="Ej: Logo The Doors" />
                      </div>
                      <div>
                        <label className="block font-bold uppercase text-xs mb-2">
                          Tipo de Remera <span className="text-brutal-accent">*</span>
                        </label>
                        <select value={stamp.type} onChange={(e) => updateStamp(stamp.id, 'type', e.target.value)} className="w-full brutal-border p-3 font-bold text-sm focus:ring-2 focus:ring-brutal-accent outline-none bg-brutal-white">
                          <option value="both">Ambas (Claras y Oscuras)</option>
                          <option value="light">Solo Claras (Blancas)</option>
                          <option value="dark">Solo Oscuras (Negras)</option>
                        </select>
                        <p className="text-[10px] uppercase font-bold text-brutal-black/50 mt-1">Evita que un logo negro se pierda en una remera negra.</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-bold uppercase text-xs mb-2">Imagen (PNG Transparente)</label>
                        <div className="flex gap-2 items-center">
                          <label className="cursor-pointer bg-brutal-black text-brutal-white px-4 py-3 font-bold text-sm uppercase brutal-border hover:bg-brutal-accent transition-colors text-center flex-1 flex items-center justify-center gap-2">
                            <Upload className="w-4 h-4" /> SUBIR ARCHIVO
                            <input 
                              type="file" 
                              accept="image/png, image/webp" 
                              className="hidden" 
                              onChange={handleImageUpload((base64) => updateStamp(stamp.id, 'image', base64))} 
                            />
                          </label>
                          <span className="text-xs font-bold uppercase text-brutal-black/50">O</span>
                          <input 
                            type="text" 
                            value={stamp.image} 
                            onChange={(e) => updateStamp(stamp.id, 'image', e.target.value)} 
                            className="flex-1 brutal-border p-3 font-bold text-sm focus:ring-2 focus:ring-brutal-accent outline-none" 
                            placeholder="Pegar URL..." 
                          />
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <button onClick={() => deleteStamp(stamp.id)} className="p-3 bg-brutal-white text-brutal-accent brutal-border hover:bg-brutal-accent hover:text-brutal-white transition-colors" title="Eliminar Estampa">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
                {stamps.length === 0 && (
                  <div className="text-center py-12 border-4 border-dashed border-brutal-black/20">
                    <p className="font-bold uppercase text-brutal-black/50">No hay estampas configuradas.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* LOOKBOOK */}
          {activeTab === 'lookbook' && (
            <div>
              <h3 className="text-2xl font-display uppercase tracking-wider mb-8 text-brutal-accent">GESTIÓN DE LOOKS</h3>
              <p className="font-bold mb-8">Para editar los looks, por favor contactar al desarrollador en esta versión de demostración.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-50 pointer-events-none">
                {looks.map(look => (
                  <div key={look.id} className="brutal-border p-4 bg-brutal-black text-brutal-white">
                    <img src={look.image} className="w-full aspect-square object-cover mb-4 brutal-border" />
                    <h4 className="font-display text-xl uppercase">{look.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
