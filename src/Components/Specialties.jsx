'use client'
import { motion } from 'framer-motion'
import { Heart, Brain, Baby, Eye, Bone, Stethoscope } from 'lucide-react'

export default function Specialties() {
  const specialties = [
    { name: "Cardiology", icon: <Heart className="w-8 h-8" />, desc: "Heart & cardiovascular care" },
    { name: "Neurology", icon: <Brain className="w-8 h-8" />, desc: "Brain & nervous system" },
    { name: "Pediatrics", icon: <Baby className="w-8 h-8" />, desc: "Child & infant care" },
    { name: "Ophthalmology", icon: <Eye className="w-8 h-8" />, desc: "Eye & vision care" },
    { name: "Orthopedics", icon: <Bone className="w-8 h-8" />, desc: "Bone & joint care" },
    { name: "General Medicine", icon: <Stethoscope className="w-8 h-8" />, desc: "Primary healthcare" },
  ]

  return (
    <section id="services" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text font-serif mb-4">
              Find Your <span className="italic font-light text-primary-dark">Specialist</span>
            </h2>
            <p className="text-lg text-text-light">
              We offer a wide range of medical specialties to ensure you receive the exact care you need under one roof.
            </p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((spec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-6">
                {spec.icon}
              </div>
              <h3 className="text-xl font-bold text-text mb-2">{spec.name}</h3>
              <p className="text-text-light">{spec.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
