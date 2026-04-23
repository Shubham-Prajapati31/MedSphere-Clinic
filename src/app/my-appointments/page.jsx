'use client'
import { useState, useEffect } from 'react'
import Navbar from '../../Components/Navbar'
import Footer from '../../Components/Footer'
import { Calendar, Clock, User, Phone, Mail, FileText, Activity } from 'lucide-react'
import { motion } from 'framer-motion'

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('medsphere_appointments')
    if (stored) {
      setAppointments(JSON.parse(stored))
    }
  }, [])

  if (!mounted) return null // Prevent hydration mismatch

  return (
    <main className="min-h-screen bg-surface flex flex-col">
      <Navbar />
      
      <div className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-text font-serif mb-4">
              My <span className="italic font-light text-primary-dark">Appointments</span>
            </h1>
            <p className="text-lg text-text-light max-w-2xl mx-auto">
              View and manage your booked appointments with MedSphere Clinic.
            </p>
          </div>

          {appointments.length === 0 ? (
            <div className="text-center bg-white p-12 rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
              <Activity size={48} className="text-primary/40 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-text mb-2">No Appointments Yet</h2>
              <p className="text-text-light mb-8">You haven't booked any appointments from this browser.</p>
              <a href="/#appointments" className="btn-primary inline-flex">
                Book an Appointment
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {appointments.map((apt, index) => (
                <motion.div 
                  key={apt.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/40 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 bg-primary-dark text-white px-4 py-1 rounded-bl-xl text-sm font-medium">
                    {apt.status}
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-6 pt-2">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary-dark">
                      <Calendar size={28} />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-text">{apt.date}</h3>
                      <div className="flex items-center text-text-light mt-1">
                        <Clock size={16} className="mr-1" />
                        <span>{apt.time}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-100">
                    <div className="flex items-center text-text">
                      <User size={18} className="text-gray-400 mr-3" />
                      <span className="font-medium">{apt.name}</span>
                    </div>
                    <div className="flex items-center text-text">
                      <Phone size={18} className="text-gray-400 mr-3" />
                      <span>{apt.phone}</span>
                    </div>
                    <div className="flex items-center text-text">
                      <Mail size={18} className="text-gray-400 mr-3" />
                      <span>{apt.email}</span>
                    </div>
                    {apt.message && (
                      <div className="flex items-start text-text pt-2">
                        <FileText size={18} className="text-gray-400 mr-3 mt-1 shrink-0" />
                        <span className="text-sm bg-surface p-3 rounded-xl w-full">{apt.message}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
