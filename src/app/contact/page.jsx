'use client'
import { useState } from 'react'
import Navbar from '../../Components/Navbar'
import Footer from '../../Components/Footer'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import GoogleMapLocation from '../../Components/GoogleMapLocation'

export default function Contact() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);
    formData.append("access_key", "0205d842-48a8-40bc-8946-d8550967eed3");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        setResult("Form Submitted Successfully!");
        event.target.reset();
        setTimeout(() => setResult(""), 5000);
      } else {
        setResult("Error: " + data.message);
      }
    } catch (error) {
      setResult("An error occurred. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-surface flex flex-col">
      <Navbar />
      
      <div className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-text font-serif mb-4">
              Get in <span className="italic font-light text-primary-dark">Touch</span>
            </h1>
            <p className="text-lg text-text-light max-w-2xl mx-auto">
              We're here to help. Contact us for any inquiries, or to book an appointment with our specialists.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-bold text-text mb-6">Contact Information</h2>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary-dark shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-text">Our Location</h3>
                  <p className="text-text-light mt-1">
                    123 Medical Center Blvd, Suite 100<br />
                    Healthcare City, HC 90210
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary-dark shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-text">Phone Number</h3>
                  <p className="text-text-light mt-1">+1 (555) 123-4567</p>
                  <p className="text-text-light">Emergency: +1 (555) 911-0000</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary-dark shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-text">Email Address</h3>
                  <p className="text-text-light mt-1">contact@medsphere.clinic</p>
                  <p className="text-text-light">support@medsphere.clinic</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary-dark shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-text">Working Hours</h3>
                  <p className="text-text-light mt-1">Monday - Friday: 8:00 AM - 8:00 PM</p>
                  <p className="text-text-light">Saturday: 9:00 AM - 5:00 PM</p>
                  <p className="text-text-light">Sunday: Closed (Emergency Only)</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 sm:p-8 rounded-[2rem] sm:rounded-3xl shadow-lg border border-gray-100"
            >
              <h2 className="text-2xl font-bold text-text mb-6">Send us a Message</h2>
              <form className="space-y-6" onSubmit={onSubmit}>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    className="w-full px-4 py-3 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    className="w-full px-4 py-3 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none"
                    placeholder="Your email"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Subject</label>
                  <input 
                    type="text" 
                    name="subject" 
                    className="w-full px-4 py-3 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none"
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Message</label>
                  <textarea 
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 bg-surface text-text border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-all outline-none resize-none"
                    placeholder="Your message here..."
                    required
                  />
                </div>
                <button type="submit" disabled={result === "Sending..."} className="w-full btn-primary py-4 text-lg disabled:opacity-70 disabled:cursor-not-allowed">
                  {result === "Sending..." ? "Sending..." : "Send Message"}
                </button>
                {result && result !== "Sending..." && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className={`text-center font-medium mt-4 ${result.includes("Success") ? "text-green-600" : "text-red-500"}`}
                  >
                    {result}
                  </motion.p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      <GoogleMapLocation />

      <Footer />
    </main>
  )
}
