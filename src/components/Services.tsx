import { motion } from 'motion/react';

const SERVICES = [
  {
    title: "Signature Haircut",
    description: "Tailored to your unique bone structure and lifestyle. Includes consultation, artisanal wash, and styling.",
    price: "From $85",
  },
  {
    title: "Balayage & Color",
    description: "Hand-painted highlights for a seamless, sun-kissed finish. Features bond-building treatments to maintain hair health.",
    price: "From $220",
  },
  {
    title: "Event Styling",
    description: "Elegant updos, sleek blowouts, or Hollywood waves crafted exclusively for your special occasions.",
    price: "From $110",
  },
  {
    title: "Revitalizing Scalp Spa",
    description: "Deep-cleansing exfoliation layered with botanical oils to rejuvenate the scalp and encourage healthy hair growth.",
    price: "From $90",
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 px-6 bg-stone-50 text-stone-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-stone-200 pb-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Artistry & Technique</h2>
            <p className="text-stone-500 max-w-lg font-light text-lg">
              We leverage modern techniques and luxury organic products to bring your vision to life.
            </p>
          </div>
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-stone-400">
            01 — Services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {SERVICES.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col group"
            >
              <div className="flex items-center justify-between mb-4 border-b border-stone-200 pb-4">
                <h3 className="text-2xl font-serif text-stone-900">{service.title}</h3>
                <span className="text-sm font-mono text-stone-500">{service.price}</span>
              </div>
              <p className="text-stone-600 font-light leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
