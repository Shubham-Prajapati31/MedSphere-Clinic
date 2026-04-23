'use client'
import { motion } from 'framer-motion'
import { Calendar, Star, Users, Video } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-surface pt-28 pb-20 overflow-hidden flex items-center">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-primary-dark/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm border border-gray-100 rounded-full px-4 py-2">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary-dark opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-dark"></span>
              </span>
              <span className="text-sm font-medium text-text-light">Accepting New Patients</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text leading-[1.1]">
              Modern <span className="font-serif italic text-primary-dark font-light">healthcare</span> <br/>
              for your family
            </h1>
            
            <p className="text-lg md:text-xl text-text-light max-w-lg leading-relaxed">
              Experience exceptional medical care with our dedicated team of professionals. We combine expertise with deep compassion.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#appointments" className="btn-primary flex items-center justify-center space-x-2 text-lg px-8 py-4 shadow-primary-dark/20 shadow-xl hover:scale-105 hover:shadow-primary-dark/40 transition-all duration-300">
                <span>Book Appointment</span>
                <Calendar size={20} />
              </a>
              <a href="#about" className="btn-secondary flex items-center justify-center space-x-2 text-lg px-8 py-4 bg-white/50 backdrop-blur-sm hover:scale-105 hover:bg-white/80 transition-all duration-300">
                Learn More
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-8 border-t border-gray-200/60">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-dark flex items-center justify-center text-white text-xs font-bold z-10">
                  5k+
                </div>
              </div>
              <div>
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} className="fill-current" />
                  ))}
                </div>
                <p className="text-sm text-text-light font-medium mt-1">From happy patients</p>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Hero Image & Floating Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Main Image Container */}
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              {/* Fallback gradient if image not found */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark to-primary opacity-20"></div>
              <img 
                src="/images/Doctor Pic.jpg" 
                alt="Professional Doctor"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>

            {/* Floating Card 1 - Video Consultation */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="hidden sm:flex absolute top-12 -right-4 md:-right-12 glass-card p-4 rounded-2xl items-center space-x-4 animate-float z-20"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Video size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-text">24/7 Virtual Care</p>
                <p className="text-xs text-text-light">Available anytime</p>
              </div>
            </motion.div>

            {/* Floating Card 2 - Stats */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute bottom-10 sm:bottom-20 left-0 sm:-left-4 md:-left-12 glass-card p-4 sm:p-5 rounded-2xl animate-float-delayed z-20 scale-90 sm:scale-100"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Users size={16} />
                </div>
                <div>
                  <p className="text-xs text-text-light font-medium">Monthly Patients</p>
                  <p className="text-lg font-bold text-text">1,200+</p>
                </div>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                <div className="bg-primary-dark h-1.5 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}