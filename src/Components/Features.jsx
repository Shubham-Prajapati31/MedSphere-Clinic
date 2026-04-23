'use client'
import { motion } from 'framer-motion'
import { CheckCircle2, TrendingUp, MonitorPlay } from 'lucide-react'

export default function Features() {
  const features = [
    {
      title: "AI-Optimized Diagnostics",
      description: "We use advanced algorithms to support our doctors in making faster and more accurate diagnoses.",
      icon: <TrendingUp className="w-6 h-6 text-primary-dark" />
    },
    {
      title: "Real-time Monitoring",
      description: "Continuous health tracking through integrated wearable technology and personalized health dashboards.",
      icon: <MonitorPlay className="w-6 h-6 text-primary-dark" />
    },
    {
      title: "Seamless Booking",
      description: "Book, reschedule, or cancel appointments with just a few taps on our modern digital platform.",
      icon: <CheckCircle2 className="w-6 h-6 text-primary-dark" />
    }
  ]

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/80 to-primary/40 mix-blend-multiply z-10 rounded-[2rem]"></div>
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Medical Technology"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Element */}
            <div className="hidden sm:block absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 glass-card p-4 md:p-6 rounded-2xl z-20 w-52 md:w-64">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <ActivityLine />
                </div>
                <div>
                  <p className="text-sm text-text-light font-medium">Accuracy Rate</p>
                  <p className="text-2xl font-bold text-text">99.8%</p>
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-primary-dark h-2 rounded-full w-[99%]"></div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Text & Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text font-serif mb-4">
                The Right <span className="italic font-light text-primary-dark">Specialist</span> <br/>
                Makes All the Difference
              </h2>
              <p className="text-lg text-text-light">
                Our approach combines top-tier medical expertise with cutting-edge technology to deliver precise, effective, and personalized care.
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-surface border border-gray-100 rounded-xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text mb-2">{feature.title}</h3>
                    <p className="text-text-light">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button className="btn-primary">
                Learn About Our Technology
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

function ActivityLine() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-dark">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  )
}
