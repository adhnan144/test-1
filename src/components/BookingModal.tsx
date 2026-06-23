import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Calendar, Clock, User, Phone, Mail, Sparkles } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);
    }, 2000);
  };

  const handleClose = () => {
    onClose();
    // Reset form after exit animation completes
    setTimeout(() => setStep(1), 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}
            className="relative w-full max-w-4xl bg-beige-50 shadow-2xl overflow-hidden rounded-sm flex flex-col md:flex-row"
          >
            {/* Left Side - Image/Info */}
            <div className="hidden md:block md:w-2/5 relative bg-gray-900">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop" 
                alt="Spa Treatment" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <h3 className="text-2xl font-serif mb-2">Your Journey Begins Here</h3>
                <p className="text-gray-300 font-light text-sm">Reserve your moment of tranquility and transformation.</p>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full md:w-3/5 p-8 md:p-12 relative">
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
              >
                <X size={24} />
              </button>

              <AnimatePresence mode="wait">
                {step === 1 ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full flex flex-col justify-center"
                  >
                    <div className="mb-8">
                      <span className="text-gold-600 text-xs uppercase tracking-[0.2em] font-medium mb-2 block">Reservation</span>
                      <h2 className="text-3xl font-serif text-gray-900">Book Appointment</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1">
                          <label className="text-xs text-gray-500 uppercase tracking-wider">Full Name</label>
                          <div className="relative">
                            <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input required type="text" className="w-full pl-10 pr-4 py-3 bg-beige-50 border border-beige-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all text-sm" placeholder="Jane Doe" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-gray-500 uppercase tracking-wider">Phone Number</label>
                          <div className="relative">
                            <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input required type="tel" className="w-full pl-10 pr-4 py-3 bg-beige-50 border border-beige-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all text-sm" placeholder="+1 (555) 000-0000" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-gray-500 uppercase tracking-wider">Email Address</label>
                        <div className="relative">
                          <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input required type="email" className="w-full pl-10 pr-4 py-3 bg-beige-50 border border-beige-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all text-sm" placeholder="jane@example.com" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs text-gray-500 uppercase tracking-wider">Service</label>
                        <div className="relative">
                          <Sparkles size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <select required className="w-full pl-10 pr-4 py-3 bg-beige-50 border border-beige-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all text-sm appearance-none">
                            <option value="">Select a treatment...</option>
                            <option value="hair">Signature Hair Treatment</option>
                            <option value="skin">Advanced Clinical Facial</option>
                            <option value="spa">Deep Tissue Massage & Spa</option>
                            <option value="bridal">Bridal Makeup Package</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-1">
                          <label className="text-xs text-gray-500 uppercase tracking-wider">Date</label>
                          <div className="relative">
                            <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input required type="date" className="w-full pl-10 pr-4 py-3 bg-beige-50 border border-beige-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all text-sm" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs text-gray-500 uppercase tracking-wider">Time</label>
                          <div className="relative">
                            <Clock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input required type="time" className="w-full pl-10 pr-4 py-3 bg-beige-50 border border-beige-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all text-sm" />
                          </div>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isSubmitting}
                        className="w-full bg-gray-900 text-white py-4 text-sm uppercase tracking-widest hover:bg-gold-500 transition-colors duration-300 mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center shadow-lg"
                      >
                        {isSubmitting ? (
                          <motion.div 
                            animate={{ rotate: 360 }} 
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                          />
                        ) : (
                          "Confirm Booking"
                        )}
                      </motion.button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", bounce: 0.4 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                      className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-500"
                    >
                      <CheckCircle size={40} />
                    </motion.div>
                    <h2 className="text-3xl font-serif text-gray-900 mb-4">Booking Confirmed!</h2>
                    <p className="text-gray-500 font-light mb-8 max-w-sm">
                      Thank you for choosing Luxe. We've sent a confirmation email with your appointment details.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClose}
                      className="bg-gray-900 text-white px-8 py-3 text-sm uppercase tracking-widest hover:bg-gold-500 transition-colors duration-300 shadow-md"
                    >
                      Return Home
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
