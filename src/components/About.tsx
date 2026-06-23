import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop"
                alt="Spa Treatment"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-beige-200 -z-10 hidden md:block"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-gold-400 -z-10 hidden md:block"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pl-8"
          >
            <span className="text-gold-600 text-sm uppercase tracking-[0.2em] font-medium mb-4 block">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-6 leading-tight">
              Elevating Beauty to an <span className="italic text-gold-600">Art Form</span>
            </h2>
            <div className="space-y-6 text-gray-600 font-light leading-relaxed">
              <p>
                Founded on the belief that beauty is a deeply personal journey, Luxe was created to be a sanctuary where transformation and relaxation meet. Our passion lies in unveiling your natural radiance through bespoke treatments and unparalleled care.
              </p>
              <p>
                With over a decade of experience, our founder envisioned a space that transcends the traditional salon experience. Every detail, from our carefully curated premium products to our serene environment, is designed to make you feel truly valued and exquisitely pampered.
              </p>
            </div>
            
            <div className="mt-10">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Signature_of_John_Hancock.svg/1200px-Signature_of_John_Hancock.svg.png" 
                alt="Founder Signature" 
                className="h-12 opacity-60"
                referrerPolicy="no-referrer"
              />
              <p className="mt-2 text-sm text-gray-500 uppercase tracking-widest">Founder & Lead Stylist</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
