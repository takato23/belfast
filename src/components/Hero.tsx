import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Hero() {
  const { siteConfig } = useStore();
  const { hero } = siteConfig;

  return (
    <section className="relative w-full flex flex-col pt-20">
      <div className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-brutal-black text-brutal-white brutal-border-b">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={hero.image}
            alt="Rock graphic tee style"
            className="w-full h-full object-cover object-center opacity-40 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brutal-black/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-base tracking-[0.3em] font-bold uppercase mb-6 text-brutal-accent bg-brutal-black px-4 py-1 brutal-border"
          >
            {hero.badge}
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-display tracking-wider mb-6 leading-[0.9] uppercase"
          >
            {hero.title1} <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--color-brutal-white)' }}>{hero.title2}</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-md mx-auto text-brutal-white text-lg mb-12 font-medium"
          >
            {hero.subtitle}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a
              href="#shop"
              className="group inline-flex items-center gap-4 bg-brutal-accent text-brutal-white px-8 py-4 font-display text-2xl tracking-wider hover:bg-brutal-white hover:text-brutal-black brutal-border transition-colors"
            >
              {hero.button}
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-container">
        <div className="marquee-content font-display text-2xl tracking-widest">
          <span className="mx-4">{hero.marquee}</span>
          <span className="mx-4">{hero.marquee}</span>
          <span className="mx-4">{hero.marquee}</span>
        </div>
      </div>
    </section>
  );
}
