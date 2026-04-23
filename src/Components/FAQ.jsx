'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

export default function FAQ() {
  const faqs = [
    {
      question: "How do I book an appointment?",
      answer: "You can easily book an appointment through our online portal, by calling our reception, or by visiting the clinic in person. We recommend online booking for the fastest service."
    },
    {
      question: "Do you accept insurance?",
      answer: "Yes, we accept most major insurance plans. Please contact our billing department or check our insurance page for a comprehensive list of accepted providers."
    },
    {
      question: "What should I bring to my first visit?",
      answer: "Please bring your ID, insurance card, a list of current medications, and any relevant medical records or past test results to help us provide you with the best care."
    },
    {
      question: "Are virtual consultations available?",
      answer: "Yes, we offer 24/7 virtual care for certain conditions. You can schedule a telemedicine appointment through our portal."
    }
  ]

  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text font-serif mb-4">
            Smart Care Starts with <br/>
            <span className="italic font-light text-primary-dark">Good Information</span>
          </h2>
          <p className="text-lg text-text-light">
            Find answers to commonly asked questions about our services and policies.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-medium text-lg ${activeIndex === index ? 'text-primary-dark' : 'text-text'}`}>
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${activeIndex === index ? 'bg-primary-dark text-white' : 'bg-gray-100 text-text-light'}`}>
                  {activeIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-text-light border-t border-gray-50 pt-4">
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
  )
}
