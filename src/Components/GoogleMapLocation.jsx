import React from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

export default function GoogleMapLocation() {
  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
            <MapPin size={18} className="text-primary-dark" />
            <span className="text-sm font-medium text-primary-dark">Find Us Here</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text font-serif">
            Visit Our <span className="italic font-light text-primary-dark">Clinic</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto w-full h-[300px] md:h-[380px] rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 bg-white p-3"
        >
          <iframe
            src="https://maps.google.com/maps?q=Jupiter%20Hospital%20Thane%20West&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinic Location"
            className="rounded-xl"
          ></iframe>
        </motion.div>
      </div>
    </section>
  )
}
