import { motion } from 'motion/react';
import { Scissors, Sparkles, Droplets, Heart } from 'lucide-react';

const services = [
  {
    title: 'Hair Treatments',
    description: 'Precision cuts, vibrant coloring, and restorative treatments tailored to your unique style.',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'Skin Treatments',
    description: 'Advanced clinical skincare to rejuvenate, clear, and illuminate your complexion.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Facial & Spa',
    description: 'Luxurious massages and holistic facials designed to melt away stress and restore balance.',
    icon: Droplets,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Bridal Makeup',
    description: 'Flawless, long-lasting artistry to make you feel breathtaking on your special day.',
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2071&auto=format&fit=crop'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-gold-600 text-sm uppercase tracking-[0.2em] font-medium mb-4 block"
          >
            What We Offer
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-6"
          >
            Our Signature <span className="italic text-gold-600">Services</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" style={{ perspective: 1000 }}>
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ 
                y: -15, 
                rotateX: 5, 
                rotateY: -5,
                scale: 1.03,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
              }}
              className="group cursor-pointer bg-beige-50 rounded-sm overflow-hidden"
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <motion.img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <div className="w-12 h-12 bg-beige-50/90 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 text-gray-900 shadow-lg">
                    <service.icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-serif text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-200 font-light text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
