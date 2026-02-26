import { Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { siteConfig } = useStore();

  return (
    <footer className="bg-brutal-black text-brutal-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <a href="#" className="text-4xl font-display tracking-wider uppercase text-brutal-white mb-6 block">
            {siteConfig.brand.name} <br />
            <span className="text-brutal-accent">{siteConfig.brand.subtitle}</span>
          </a>
          <p className="text-brutal-white/70 font-bold max-w-sm mb-8 uppercase tracking-widest text-sm">
            {siteConfig.footer.desc}
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 bg-brutal-white text-brutal-black brutal-border flex items-center justify-center hover:bg-brutal-accent hover:text-brutal-white transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="w-12 h-12 bg-brutal-white text-brutal-black brutal-border flex items-center justify-center hover:bg-brutal-accent hover:text-brutal-white transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="w-12 h-12 bg-brutal-white text-brutal-black brutal-border flex items-center justify-center hover:bg-brutal-accent hover:text-brutal-white transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="col-span-1">
          <h4 className="text-brutal-accent font-display tracking-widest uppercase mb-6 text-2xl">TIENDA</h4>
          <ul className="flex flex-col gap-4">
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Nuevos Ingresos</a></li>
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Remeras Bandas</a></li>
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Bermudas</a></li>
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Accesorios</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="col-span-1">
          <h4 className="text-brutal-accent font-display tracking-widest uppercase mb-6 text-2xl">SOPORTE</h4>
          <ul className="flex flex-col gap-4">
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Preguntas Frecuentes</a></li>
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Envíos y Devoluciones</a></li>
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Guía de Talles</a></li>
            <li><a href="#" className="font-bold uppercase tracking-widest hover:text-brutal-accent transition-colors">Contacto</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="text-brutal-accent font-display tracking-widest uppercase mb-6 text-2xl">NEWSLETTER</h4>
          <p className="text-brutal-white/70 font-bold uppercase tracking-widest text-sm mb-6">
            Suscribite para recibir novedades, descuentos exclusivos y acceso anticipado a nuevas colecciones.
          </p>
          <form className="flex gap-2">
            <input 
              type="email" 
              placeholder="TU EMAIL" 
              className="bg-brutal-white text-brutal-black brutal-border py-3 px-4 w-full focus:outline-none focus:border-brutal-accent font-bold placeholder:text-brutal-black/50"
            />
            <button type="submit" className="bg-brutal-accent text-brutal-white px-4 brutal-border hover:bg-brutal-white hover:text-brutal-black transition-colors">
              <ArrowRight className="w-6 h-6" />
            </button>
          </form>
        </div>

      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t-2 border-brutal-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-bold uppercase tracking-widest text-brutal-white/50">
        <p>&copy; {new Date().getFullYear()} {siteConfig.brand.name} {siteConfig.brand.subtitle}. TODOS LOS DERECHOS RESERVADOS.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-brutal-white transition-colors">TÉRMINOS</a>
          <a href="#" className="hover:text-brutal-white transition-colors">PRIVACIDAD</a>
        </div>
      </div>
    </footer>
  );
}
