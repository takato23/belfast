import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function AboutSection() {
  const { siteConfig } = useStore();
  const { about } = siteConfig;

  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-brutal-white brutal-border-b">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] overflow-hidden bg-brutal-black brutal-border"
        >
          <img
            src={about.image}
            alt="Belfast Graphic Co. Studio"
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col justify-center max-w-lg mx-auto lg:mx-0"
        >
          <span className="text-sm font-bold tracking-[0.3em] uppercase text-brutal-accent mb-6 block bg-brutal-black px-4 py-1 self-start brutal-border">
            {about.badge}
          </span>
          <h2 className="text-6xl md:text-8xl font-display uppercase tracking-wider mb-8 leading-[0.9]">
            {about.title1} <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--color-brutal-black)' }}>{about.title2}</span>
          </h2>
          <p className="text-brutal-black/80 font-bold text-lg mb-8 leading-relaxed uppercase tracking-widest">
            {about.desc1}
          </p>
          <p className="text-brutal-black/70 text-base mb-12 leading-relaxed font-medium">
            {about.desc2}
          </p>
          
          <a
            href="#shop"
            className="inline-flex items-center gap-4 text-brutal-white bg-brutal-black px-8 py-4 font-display text-2xl tracking-widest uppercase hover:bg-brutal-accent hover:text-brutal-white transition-colors brutal-border self-start"
          >
            {about.button} <ArrowRight className="w-6 h-6" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
