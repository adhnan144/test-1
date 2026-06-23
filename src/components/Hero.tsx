import { motion } from 'motion/react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Full Background Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: "easeOut" }}
          src="/KING BARBER.jpg"
          alt="Luxe Beauty Care - Premium Salon Interior in Calicut, Kerala"
          className="w-full h-full object-cover object-[center_30%]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gray-900/50"></div>
      </motion.div>

      {/* Massive Background Text (Subtle) */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none overflow-hidden select-none opacity-20">
        <h1 className="sr-only">Premium Salon and Bridal Makeup Studio in Calicut</h1>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[25vw] font-bold text-beige-100 leading-none tracking-tighter"
        >
          LUXE
        </motion.div>
      </div>

      {/* Centered LUXE Text with Small Animation */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
        transition={{ 
          opacity: { duration: 1.2, delay: 0.8 },
          scale: { duration: 1.2, delay: 0.8 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }
        }}
      >
        <span className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-[0.3em] drop-shadow-2xl">
          LUXE
        </span>
      </motion.div>

      {/* Foreground Elements Container */}
      <div className="relative z-30 w-full max-w-7xl px-4 h-full flex flex-col justify-between py-24 md:py-32 pointer-events-none">
        
        {/* Top Elements */}
        <div className="flex justify-between items-start w-full">
          <div className="hidden md:block">
            <p className="text-beige-100/80 text-xs uppercase tracking-widest">Luxe Beauty Studio</p>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-beige-100/80 text-xs uppercase tracking-widest mb-1">— Premium Care</p>
            <p className="text-beige-100/80 text-xs uppercase tracking-widest mb-1">— Minimalist Design</p>
            <p className="text-beige-100/80 text-xs uppercase tracking-widest">— Expert Stylists</p>
          </div>
        </div>

        {/* Bottom Elements */}
        <div className="flex flex-col md:flex-row justify-between items-end w-full mt-auto">
          {/* Glassmorphism Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-5 md:p-6 rounded-sm w-64 text-beige-50 shadow-2xl pointer-events-auto mb-8 md:mb-0"
          >
            <div className="space-y-2 text-xs font-light tracking-wide">
              <p><span className="font-medium text-white">Studio:</span> Luxe Beauty Care</p>
              <p><span className="font-medium text-white">Location:</span> Calicut, Kerala</p>
              <p><span className="font-medium text-white">Area:</span> 2,500 sq ft</p>
              <p><span className="font-medium text-white">Est:</span> 2026</p>
              <p><span className="font-medium text-white">Category:</span> Premium Salon</p>
            </div>
          </motion.div>

          {/* Overlapping Cursive Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block absolute bottom-24 right-4 lg:right-12 pointer-events-none"
          >
            <span className="font-serif italic text-6xl md:text-8xl lg:text-[9rem] text-beige-50/90 drop-shadow-xl">
              beauty
            </span>
          </motion.div>

          <div className="hidden md:block max-w-xs text-right mt-8 md:mt-0 pointer-events-auto">
            <p className="text-beige-100/90 text-xs font-light leading-relaxed mb-6">
              A modern sanctuary for transformation. Experience unparalleled luxury and personalized care in our minimalist space.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
      >
        <button
          onClick={onOpenBooking}
          className="bg-beige-50 text-gray-900 px-8 py-3 text-xs uppercase tracking-widest shadow-lg hover:bg-gray-800 hover:text-beige-50 transition-colors duration-300"
        >
          Book Appointment
        </button>
      </motion.div>
    </section>
  );
}
