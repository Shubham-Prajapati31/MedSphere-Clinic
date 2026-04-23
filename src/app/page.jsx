'use client'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Hero'
import AboutStats from '../Components/AboutStats'
import Specialties from '../Components/Specialties'
import Features from '../Components/Features'
import DoctorsTeam from '../Components/DoctorsTeam'
import FAQ from '../Components/FAQ'
import Testimonials from '../Components/Testimonials'
import AppointmentForm from '../Components/AppointmentForm'
import GoogleMapLocation from '../Components/GoogleMapLocation'
import Footer from '../Components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      
      <Hero />
      
      <AboutStats />
      
      <Specialties />
      
      <Features />
      
      <DoctorsTeam />
      
      <Testimonials />
      
      {/* Appointment Section */}
      <section id="appointments" className="py-24 bg-surface relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-primary-dark/5 blur-[100px]" />
        </div>
        
        <div className="relative z-10 px-6 lg:px-8">
          <AppointmentForm />
        </div>
      </section>

      <FAQ />

      <GoogleMapLocation />

      <Footer />
    </main>
  )
}