import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Where is Luxe Beauty Care located in Calicut?",
    answer: "We are centrally located in the heart of Calicut (Kozhikode), easily accessible from PT Usha Road. Our premium salon offers a relaxing, minimalist sanctuary away from the city bustle."
  },
  {
    question: "Do you offer bridal makeup trials in Calicut?",
    answer: "Yes! We highly recommend bridal makeup trials. Our expert makeup artists will work with you to perfect your look for your special day, whether it's a traditional Kerala Hindu, Muslim, or Christian wedding."
  },
  {
    question: "What premium hair and skin products do you use?",
    answer: "We exclusively use internationally renowned, premium brands like L'Oréal Professionnel, Kérastase, MAC, and Huda Beauty to ensure the highest quality results for our clients."
  },
  {
    question: "Do I need to book an appointment in advance?",
    answer: "While we do accept walk-ins based on availability, we strongly recommend booking an appointment in advance to ensure you receive the dedicated time and attention you deserve."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-gold-600 text-sm uppercase tracking-[0.2em] font-medium mb-4 block"
          >
            Common Questions
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-6"
          >
            Frequently Asked <span className="italic text-gold-600">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-200 rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center p-6 bg-beige-50 hover:bg-beige-100 transition-colors text-left"
              >
                <span className="font-serif text-lg text-gray-900">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-gold-600" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 bg-white text-gray-600 font-light leading-relaxed border-t border-gray-100">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
