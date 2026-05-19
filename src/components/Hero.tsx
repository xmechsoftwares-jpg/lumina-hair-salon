import { motion } from 'motion/react';
import { ArrowRight, Scissors } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-900 border-b border-stone-800">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1521590832167-7bfcfaa6362f?q=80&w=2070&auto=format&fit=crop" 
          alt="Salon interior" 
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-stone-900/50" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 text-center flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <div className="mb-6 rounded-full bg-stone-800/60 backdrop-blur-md p-4 inline-flex items-center justify-center border border-stone-700">
            <Scissors className="w-6 h-6 text-stone-200" />
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif text-white mb-6 uppercase tracking-widest">
            Lumina
          </h1>
          <p className="text-lg sm:text-xl text-stone-300 max-w-2xl font-light mb-10">
            Where art meets aesthetics. Elevate your personal style with our curated styling and color treatments.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a href="#book" className="group px-8 py-4 bg-stone-100 text-stone-900 text-sm font-medium uppercase tracking-[0.2em] transition-all hover:bg-white flex items-center gap-3">
              Book Appointment
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#services" className="px-8 py-4 border border-stone-600 text-stone-100 text-sm font-medium uppercase tracking-[0.2em] transition-all hover:bg-stone-800">
              Our Services
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
