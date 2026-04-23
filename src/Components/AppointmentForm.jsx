'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react'

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.time) {
      setError('Please select a preferred time for your appointment.')
      return
    }

    // Save to localStorage
    const existingAppointments = JSON.parse(localStorage.getItem('medsphere_appointments') || '[]')
    const newAppointment = {
      ...formData,
      id: Date.now().toString(),
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString()
    }
    localStorage.setItem('medsphere_appointments', JSON.stringify([newAppointment, ...existingAppointments]))

    // Format WhatsApp message
    const waNumber = "7304398854" // Replace with actual WhatsApp number
    const waText = `Hello MedSphere Clinic, I would like to book an appointment.
    
*Patient Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

*Appointment Request:*
Date: ${formData.date}
Time: ${formData.time}
Notes: ${formData.message || 'None'}`

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`

    // Open WhatsApp in new tab
    window.open(waUrl, '_blank')

    // Show success state on the website
    setIsSubmitted(true)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8"
      >
        <CheckCircle size={80} className="text-accent mx-auto mb-6" />
        <h3 className="text-3xl font-bold text-text font-serif mb-3">Redirecting to WhatsApp...</h3>
        <p className="text-text-light text-lg mb-8">
          Your appointment details have been saved locally. Please send the WhatsApp message to complete your booking.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/my-appointments"
            className="btn-secondary"
          >
            View My Appointments
          </a>
          <button
            onClick={() => {
              setIsSubmitted(false)
              setFormData({ ...formData, time: '', message: '' }) // reset some fields
            }}
            className="btn-primary"
          >
            Book Another
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-3xl mx-auto bg-white p-6 sm:p-8 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-text font-serif mb-4">
          Book Your <span className="italic font-light text-primary-dark">Appointment</span>
        </h2>
        <p className="text-lg text-text-light">
          Take the first step towards better health. Schedule your visit today.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-text font-medium ml-1">
              <User size={16} className="text-primary-dark" />
              <span>Full Name</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none"
              placeholder="John Doe"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-text font-medium ml-1">
              <Mail size={16} className="text-primary-dark" />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none"
              placeholder="john@example.com"
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-text font-medium ml-1">
              <Phone size={16} className="text-primary-dark" />
              <span>Phone Number</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-5 py-4 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none"
              placeholder="+1 (555) 000-0000"
            />
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-text font-medium ml-1">
              <Calendar size={16} className="text-primary-dark" />
              <span>Preferred Date</span>
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-5 py-4 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none"
            />
          </div>
        </div>

        {/* Time Slots */}
        <div className="space-y-3 pt-2">
          <label className="flex items-center space-x-2 text-text font-medium ml-1">
            <Clock size={16} className="text-primary-dark" />
            <span>Preferred Time</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => {
                  setFormData({ ...formData, time })
                  setError('')
                }}
                className={`py-3 px-2 border rounded-xl text-center text-sm font-medium transition-all ${formData.time === time
                    ? 'bg-primary-dark text-white border-primary-dark shadow-md'
                    : 'border-gray-200 text-text-light hover:border-primary-dark/50 hover:bg-surface'
                  }`}
              >
                {time}
              </button>
            ))}
          </div>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm flex items-center space-x-1 mt-2"
            >
              <AlertCircle size={14} />
              <span>{error}</span>
            </motion.p>
          )}
        </div>

        {/* Message */}
        <div className="space-y-2 pt-2">
          <label className="flex items-center space-x-2 text-text font-medium ml-1">
            <MessageSquare size={16} className="text-primary-dark" />
            <span>Additional Notes (Optional)</span>
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full px-5 py-4 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none resize-none"
            placeholder="Any specific concerns or symptoms we should know about..."
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full btn-primary text-lg py-4 flex items-center justify-center space-x-2 shadow-primary-dark/20 shadow-xl"
          >
            <span>Confirm Appointment</span>
            <CheckCircle size={20} />
          </button>
        </div>
      </form>
    </motion.div>
  )
}