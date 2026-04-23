'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

export default function DoctorsTeam() {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef
      const scrollAmount = direction === 'left' ? -320 : 320
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology Specialist",
      rating: "4.9",
      reviews: "120+",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Neurologist",
      rating: "4.8",
      reviews: "95+",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Dr. Emily Davis",
      specialty: "Pediatrician",
      rating: "5.0",
      reviews: "200+",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
    }
  ]

  return (
    <section id="doctors" className="py-24 bg-text text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Header & Nav */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
                Meet Our <br/>
                <span className="italic font-light text-primary">Specialists</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Our team of dedicated professionals are here to provide you with the best possible care.
              </p>
            </motion.div>

            {/* Custom Carousel Navigation */}
            <div className="flex space-x-4">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-800 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Right Side: Doctor Cards */}
          <div className="lg:col-span-8 overflow-hidden">
            <div 
              ref={scrollRef}
              className="flex space-x-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {doctors.map((doctor, index) => (
                <div
                  key={index}
                  className="min-w-[280px] md:min-w-[320px] snap-center bg-gray-800/50 rounded-[2rem] p-4 border border-gray-700/50 backdrop-blur-sm hover:bg-gray-800 transition-colors cursor-pointer group"
                >
                  <div className="relative w-full aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-4 left-4 z-20 flex items-center space-x-2 bg-white/20 backdrop-blur-md rounded-full px-3 py-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{doctor.rating}</span>
                      <span className="text-xs text-gray-300">({doctor.reviews})</span>
                    </div>
                  </div>
                  <div className="px-2">
                    <h3 className="text-xl font-bold mb-1">{doctor.name}</h3>
                    <p className="text-primary text-sm font-medium">{doctor.specialty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
