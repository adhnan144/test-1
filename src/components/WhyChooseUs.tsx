import { motion } from 'motion/react';

const features = [
  {
    title: 'Expert Professionals',
    description: 'Our team consists of highly trained and certified beauty experts dedicated to bringing out your best self through personalized, attentive care.',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop',
  },
  {
    title: 'Premium Products',
    description: 'We exclusively use top-tier, cruelty-free, and clinically proven products to ensure the highest quality results for your skin and hair.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1974&auto=format&fit=crop',
  },
  {
    title: 'Pristine Environment',
    description: 'Strict sanitation protocols and a beautifully designed space ensure a safe, relaxing, and pristine experience from the moment you walk in.',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Unmatched Experience',
    description: 'Your happiness is our priority. Experience high-end treatments and affordable luxury that leaves you feeling rejuvenated and confident.',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop',
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-beige-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-gold-600 text-sm uppercase tracking-[0.2em] font-medium mb-4 block"
          >
            The Luxe Difference
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-6"
          >
            Why Choose <span className="italic text-gold-600">Us</span>
          </motion.h2>
        </div>

        <div className="space-y-0">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group flex flex-col md:flex-row items-center justify-between py-16 border-b border-gray-100 last:border-0 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Text Content */}
              <div className={`w-full md:w-1/2 ${index % 2 === 1 ? 'md:pl-16 lg:pl-24' : 'md:pr-16 lg:pr-24'} mb-10 md:mb-0 text-center md:text-left`}>
                <h3 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4 group-hover:text-gold-600 transition-colors duration-500">
                  {feature.title}
                </h3>
                <div className={`w-12 h-[2px] bg-gold-400 mb-6 mx-auto md:mx-0 transition-all duration-500 group-hover:w-24`}></div>
                <p className="text-gray-500 font-light leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>

              {/* Number Mask */}
              <div className="w-full md:w-1/2 flex justify-center overflow-hidden">
                <div
                  className="text-[10rem] md:text-[14rem] lg:text-[18rem] font-black leading-none tracking-tighter select-none transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${feature.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  0{index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
