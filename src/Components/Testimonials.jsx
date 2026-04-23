'use client'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Emma Thompson",
      role: "Patient since 2021",
      content: "The level of care at MedSphere is exceptional. Dr. Johnson took the time to truly listen to my concerns. It's the first time I've felt completely comfortable at a clinic.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=47"
    },
    {
      name: "David Rodriguez",
      role: "Patient since 2023",
      content: "From the front desk to the specialist's office, everything runs smoothly. The virtual care option saved me when I needed a quick consultation late at night.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=11"
    },
    {
      name: "Sarah Williams",
      role: "Patient since 2020",
      content: "I trust them completely with my children's healthcare. The pediatric team is fantastic, making every visit stress-free for both me and my kids.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=32"
    }
  ]

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-surface rounded-l-full opacity-50 -z-10 transform translate-x-1/4"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text font-serif mb-4">
            Hear From Our <br/>
            <span className="italic font-light text-primary-dark">Patients</span>
          </h2>
          <p className="text-lg text-text-light">
            Don't just take our word for it. Read what our community has to say about their experiences.
          </p>
        </div>

        <div className="flex overflow-hidden">
          <div className="flex w-max animate-marquee space-x-8 px-4 hover:[animation-play-state:paused]">
            {/* Double the testimonials to create a seamless loop */}
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div
                key={index}
                className="w-[350px] shrink-0 bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 relative mt-8"
              >
                <div className="absolute -top-8 left-8">
                  <div className="w-16 h-16 rounded-full border-4 border-white overflow-hidden shadow-md">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                
                <div className="absolute top-6 right-8 text-primary/20">
                  <Quote size={40} />
                </div>

                <div className="pt-8">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-text-light leading-relaxed mb-6 italic min-h-[100px]">
                    "{testimonial.content}"
                  </p>
                  
                  <div>
                    <h4 className="font-bold text-text">{testimonial.name}</h4>
                    <p className="text-sm text-text-light">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
