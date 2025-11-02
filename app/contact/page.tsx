"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Moon, Sun, ArrowUp, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function ContactPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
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
              <Link href="/reservation" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Reservation
              </Link>
              <Link href="/reviews" className="text-[#FFF8E7] hover:text-[#FFD700] transition-colors">
                Reviews
              </Link>
              <Link href="/contact" className="text-[#FFD700]">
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
            backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=restaurant+contact+reception)",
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
            Get in Touch
          </motion.h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-8">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#FFD700] p-3 rounded-full">
                    <Mail className="w-6 h-6 text-[#3C1E1E]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">Email</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7]">kiramofficialorganization@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#FFD700] p-3 rounded-full">
                    <Phone className="w-6 h-6 text-[#3C1E1E]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">WhatsApp</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7]">0794297276</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#FFD700] p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-[#3C1E1E]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">Location</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7]">Main Street, City Center</p>
                  </div>
                </div>
              </div>

              {/* Mock Map */}
              <div className="mt-8 bg-[#3C1E1E] rounded-lg overflow-hidden h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-[#FFD700] mx-auto mb-4" />
                  <p className="text-[#FFF8E7] text-lg">Map Location</p>
                  <p className="text-[#FFF8E7] text-sm">Main Street, City Center</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-white dark:bg-[#3C1E1E] rounded-lg border-2 border-[#FFD700]/20">
                <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-4">Part of Kiram Network</h3>
                <div className="space-y-2 text-[#3C1E1E] dark:text-[#FFF8E7]">
                  <div>• Kiram Academy</div>
                  <div>• Kiram Coffeeshop</div>
                  <div>• Kiram Restaurant</div>
                  <div>• Kiram Store</div>
                  <div>• Kiram Airport</div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-[#3C1E1E] rounded-lg shadow-2xl p-8 border-2 border-[#FFD700]/20"
            >
              <h2 className="text-3xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-6">Send Us a Message</h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-6xl mb-6">✓</div>
                  <h3 className="text-2xl font-serif text-[#FFD700] mb-4">Thank you for reaching out!</h3>
                  <p className="text-lg text-[#3C1E1E] dark:text-[#FFF8E7]">Our team will get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[#3C1E1E] dark:text-[#FFD700] font-semibold mb-2">Message *</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full border-[#FFD700]/30 focus:border-[#FFD700] dark:bg-[#0B0B0B] dark:text-[#FFF8E7]"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg py-6 font-bold"
                  >
                    Submit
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
