'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Users, Clock, CheckCircle, Search } from 'lucide-react'

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientName: 'John Doe',
      email: 'john@example.com',
      phone: '+1-555-0123',
      date: '2024-01-15',
      time: '10:00 AM',
      status: 'confirmed',
      message: 'Regular checkup'
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1-555-0124',
      date: '2024-01-15',
      time: '02:30 PM',
      status: 'pending',
      message: 'Consultation'
    }
  ])

  const stats = {
    total: appointments.length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    pending: appointments.filter(a => a.status === 'pending').length,
    today: appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length
  }

  const updateStatus = (id, status) => {
    setAppointments(appointments.map(apt => 
      apt.id === id ? { ...apt, status } : apt
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Clinic Dashboard</h1>
          <p className="text-gray-600">Manage appointments and clinic schedule</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <Users className="text-blue-600 mx-auto mb-2" size={32} />
            <h3 className="text-2xl font-bold text-gray-800">{stats.total}</h3>
            <p className="text-gray-600">Total Appointments</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <CheckCircle className="text-green-500 mx-auto mb-2" size={32} />
            <h3 className="text-2xl font-bold text-gray-800">{stats.confirmed}</h3>
            <p className="text-gray-600">Confirmed</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <Clock className="text-yellow-500 mx-auto mb-2" size={32} />
            <h3 className="text-2xl font-bold text-gray-800">{stats.pending}</h3>
            <p className="text-gray-600">Pending</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <Calendar className="text-cyan-500 mx-auto mb-2" size={32} />
            <h3 className="text-2xl font-bold text-gray-800">{stats.today}</h3>
            <p className="text-gray-600">Today</p>
          </motion.div>
        </div>

        {/* Appointments Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Appointments</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search appointments..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-gray-800 font-medium">Patient</th>
                  <th className="text-left py-3 text-gray-800 font-medium">Contact</th>
                  <th className="text-left py-3 text-gray-800 font-medium">Date & Time</th>
                  <th className="text-left py-3 text-gray-800 font-medium">Status</th>
                  <th className="text-left py-3 text-gray-800 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt, index) => (
                  <motion.tr
                    key={apt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 * index }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-gray-800">{apt.patientName}</p>
                        <p className="text-sm text-gray-600">{apt.message}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <p className="text-gray-800">{apt.email}</p>
                      <p className="text-sm text-gray-600">{apt.phone}</p>
                    </td>
                    <td className="py-4">
                      <p className="text-gray-800">{apt.date}</p>
                      <p className="text-sm text-gray-600">{apt.time}</p>
                    </td>
                    <td className="py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        apt.status === 'confirmed' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="py-4 space-x-2">
                      {apt.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateStatus(apt.id, 'confirmed')}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => updateStatus(apt.id, 'cancelled')}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}