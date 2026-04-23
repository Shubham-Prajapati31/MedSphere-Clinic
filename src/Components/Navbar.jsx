'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Doctors', href: '/#doctors' },
  ]

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 w-full bg-white/80 backdrop-blur-lg border-b border-gray-100 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <div className="w-10 h-10 bg-primary-dark rounded-xl flex items-center justify-center transform rotate-3">
                <span className="text-white font-serif font-bold text-xl -rotate-3">M</span>
              </div>
              <span className="text-2xl font-serif font-bold text-text tracking-tight">MedSphere</span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-text-light hover:text-primary-dark transition-colors duration-300 font-medium text-sm tracking-wide"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/my-appointments"
              className="text-text-light hover:text-primary-dark transition-colors duration-300 font-medium text-sm tracking-wide"
            >
              My Appointments
            </Link>
            <Link
              href="/contact"
              className="text-text-light hover:text-primary-dark transition-colors duration-300 font-medium text-sm tracking-wide"
            >
              Contact Us
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/#appointments" className="btn-primary text-sm shadow-primary-dark/20 shadow-lg hover:scale-105 transition-transform duration-300">
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-text hover:bg-gray-50 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-6 border-t border-gray-100"
            >
              <div className="flex flex-col space-y-4">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-text px-2 py-1 rounded-lg hover:bg-gray-50 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/my-appointments"
                  className="text-lg font-medium text-text px-2 py-1 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  My Appointments
                </Link>
                <Link
                  href="/contact"
                  className="text-lg font-medium text-text px-2 py-1 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Us
                </Link>
                <div className="pt-4 px-2">
                  <Link href="/#appointments" onClick={() => setIsOpen(false)} className="btn-primary w-full shadow-lg shadow-primary-dark/20 text-center block">
                    Book Appointment
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}