"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Moon, Sun, ArrowUp } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function ReservationPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "",
        message: "",
      })
    }, 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7] dark:bg-[#0B0B0B] transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#3C1E1E]/95 backdrop-blur-sm z-50 border-b border-[#FFD700]/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-serif text-[#FFD700] font-bold">
              Kiram Restaurant
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                About
              </Link>
              <Link href="/menu" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Menu
              </Link>
              <Link href="/gallery" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Gallery
              </Link>
              <Link href="/team" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Team
              </Link>
              <Link href="/reservation" className="text-[#FFD700]">
                Reservation
              </Link>
              <Link href="/reviews" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Reviews
              </Link>
              <Link href="/contact" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Contact
              </Link>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-[#FFD700]/20 hover:bg-[#FFD700]/30 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-[#FFD700]" /> : <Moon className="w-5 h-5 text-[#FFD700]" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=elegant+restaurant+table+reservation)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#3C1E1E]/80 to-[#3C1E1E]/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-serif text-[#FFD700] mb-4"
          >
            Reserve Your Table Today
          </motion.h1>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#3C1E1E] rounded-lg shadow-2xl p-8 md:p-12 border-2 border-[#FFD700]/20"
            >
              <p className="text-xl text-[#3C1E1E] dark:text-[#FFF8E7] text-center mb-8 leading-relaxed">
                Whether it's a romantic dinner, a business meeting, or a family gathering — we'll make it unforgettable.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-6xl mb-6">✓</div>
                  <h3 className="text-3xl font-serif text-[#FFD700] mb-4">Your table is reserved!</h3>
                  <p className="text-xl text-[#3C1E1E] dark:text-[#FFF8E7]">
                    We look forward to serving you at Kiram Restaurant.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Full Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Email *</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Phone *</label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Date *</label>
                      <Input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      />
                    </div>

                    <div>
                      <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Time *</label>
                      <Input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">
                      Number of Guests *
                    </label>
                    <Input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      min="1"
                      max="20"
                      className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      placeholder="2"
                    />
                  </div>

                  <div>
                    <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">
                      Special Requests
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      placeholder="Any dietary restrictions, special occasions, or preferences..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg py-6 font-bold"
                  >
                    Book Now
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3C1E1E] border-t border-[#FFD700]/20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif text-[#FFD700] mb-4">Kiram Restaurant</h3>
              <p className="text-[#FFF8E7] mb-4">Part of Kiram Organization</p>
              <p className="text-[#FFF8E7] text-sm">Founded by Kiramuddin</p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#FFD700] mb-4">Kiram Network</h4>
              <div className="space-y-2 text-[#FFF8E7]">
                <div>Kiram Academy</div>
                <div>Kiram Coffeeshop</div>
                <div>Kiram Restaurant</div>
                <div>Kiram Store</div>
                <div>Kiram Airport</div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#FFD700] mb-4">Contact Us</h4>
              <div className="space-y-2 text-[#FFF8E7]">
                <div>📧 kiramofficialorganization@gmail.com</div>
                <div>📱 WhatsApp: 0794297276</div>
                <div>📍 Main Street, City Center</div>
              </div>
            </div>
          </div>
          <div className="border-t border-[#FFD700]/20 pt-8 text-center text-[#FFF8E7]">
            <p>Copyright © 2025 Kiram Organization. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#FFD700] text-[#3C1E1E] p-3 rounded-full shadow-lg hover:bg-[#FFD700]/90 transition-all duration-300 z-50"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </div>
  )
}
