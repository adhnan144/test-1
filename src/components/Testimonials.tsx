import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Eleanor Vance',
    role: 'Regular Client',
    content: 'The most luxurious spa experience I have ever had. The staff is incredibly attentive, and the facial treatment left my skin glowing for weeks. Truly a sanctuary in the city.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'Bride-to-be',
    content: 'I booked Luxe for my bridal makeup trial and was blown away. They listened to exactly what I wanted and made me feel like the most beautiful version of myself.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'First-time Visitor',
    content: 'Booked a deep tissue massage to relieve work stress. The ambiance, the professionalism, and the skill of the therapist were all top-notch. Highly recommended.',
    rating: 5,
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-gold-600 text-sm uppercase tracking-[0.2em] font-medium mb-4 block"
          >
            Client Stories
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-6"
          >
            Words of <span className="italic text-gold-600">Praise</span>
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute top-0 left-0 text-beige-200 -translate-x-4 -translate-y-8 md:-translate-x-12 md:-translate-y-12">
            <Quote size={120} className="opacity-50" />
          </div>

          <div className="relative bg-beige-50 p-8 md:p-12 rounded-sm shadow-sm overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-gold-500 fill-gold-500 mx-1" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif text-gray-800 leading-relaxed mb-8 italic">
                  "{testimonials[currentIndex].content}"
                </p>
                <div>
                  <h4 className="text-lg font-medium text-gray-900 uppercase tracking-wider">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center mt-8 space-x-4">
            <button 
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-colors duration-300"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-colors duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
