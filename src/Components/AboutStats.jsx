'use client'
import { motion } from 'framer-motion'
import { Activity, ShieldCheck, HeartPulse } from 'lucide-react'

export default function AboutStats() {
  const stats = [
    {
      icon: <Activity className="w-8 h-8 text-primary" />,
      value: "5k+",
      label: "Happy Patients",
      description: "Successfully treated over the years"
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      value: "100%",
      label: "Secure & Private",
      description: "Your health records are protected"
    },
    {
      icon: <HeartPulse className="w-8 h-8 text-primary" />,
      value: "50+",
      label: "Expert Doctors",
      description: "Specialists from top medical institutes"
    }
  ]

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text font-serif">
              Our dedicated medical team <br/>
              <span className="italic font-light text-primary-dark">puts your health first</span>
            </h2>
            <p className="text-lg text-text-light leading-relaxed">
              We believe that access to quality healthcare should be seamless and compassionate. 
              Our clinic brings together world-class medical professionals equipped with the 
              latest technology to provide comprehensive care for you and your family.
            </p>
            <ul className="space-y-3 pt-4">
              {[
                "Personalized treatment plans",
                "State-of-the-art medical equipment",
                "Comfortable and welcoming environment"
              ].map((item, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-text font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Side: Stats Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 rounded-2xl border border-gray-100 bg-surface shadow-sm hover:shadow-md transition-shadow ${
                  index === 2 ? 'sm:col-span-2 sm:w-1/2 sm:mx-auto' : ''
                }`}
              >
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-text mb-1">{stat.value}</h3>
                <p className="text-lg font-medium text-text mb-2">{stat.label}</p>
                <p className="text-sm text-text-light">{stat.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
