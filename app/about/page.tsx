"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, ArrowUp } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function AboutPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)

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
              <Link href="/about" className="text-[#FFD700]">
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
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/placeholder.svg?height=800&width=1920&query=elegant+restaurant+dining+room)",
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
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl text-[#FFF8E7]"
          >
            From Vision to Flavor
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-xl text-[#3C1E1E] dark:text-[#FFF8E7] leading-relaxed mb-6">
                Kiram Restaurant is part of the <span className="text-[#FFD700] font-bold">Kiram Organization</span>,
                founded by <span className="text-[#FFD700] font-bold">Kiramuddin</span>, dedicated to bringing
                excellence to every field — from technology to taste.
              </p>
              <p className="text-xl text-[#3C1E1E] dark:text-[#FFF8E7] leading-relaxed">
                We believe dining should be an experience that unites people, culture, and creativity. Every dish we
                serve tells a story, every ingredient is carefully selected, and every moment spent in our restaurant is
                designed to create lasting memories.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Connection */}
      <section className="py-20 bg-white dark:bg-[#3C1E1E]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-lg bg-[#FFF8E7] dark:bg-[#0B0B0B] border-2 border-[#FFD700]/20 hover:border-[#FFD700] transition-all duration-300"
            >
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-serif text-[#FFD700] mb-4">Our Vision</h3>
              <p className="text-[#3C1E1E] dark:text-[#FFF8E7] leading-relaxed">
                To redefine fine dining with innovation and passion, creating unforgettable culinary experiences that
                inspire and delight.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-lg bg-[#FFF8E7] dark:bg-[#0B0B0B] border-2 border-[#FFD700]/20 hover:border-[#FFD700] transition-all duration-300"
            >
              <div className="text-5xl mb-4">🎖️</div>
              <h3 className="text-2xl font-serif text-[#FFD700] mb-4">Our Mission</h3>
              <p className="text-[#3C1E1E] dark:text-[#FFF8E7] leading-relaxed">
                To serve food that touches both heart and mind, combining exceptional quality with warm hospitality in
                every interaction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-lg bg-[#FFF8E7] dark:bg-[#0B0B0B] border-2 border-[#FFD700]/20 hover:border-[#FFD700] transition-all duration-300"
            >
              <div className="text-5xl mb-4">🌐</div>
              <h3 className="text-2xl font-serif text-[#FFD700] mb-4">Our Connection</h3>
              <p className="text-[#3C1E1E] dark:text-[#FFF8E7] leading-relaxed">
                Proudly part of the Kiram Network — along with Kiram Academy, Kiram Coffeeshop, Kiram Store, and Kiram
                Airport.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-8">Experience Our Excellence</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button className="bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg px-8 py-6">
                Explore Our Menu
              </Button>
            </Link>
            <Link href="/team">
              <Button
                variant="outline"
                className="border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-[#3C1E1E] text-lg px-8 py-6 bg-transparent"
              >
                Meet Our Team
              </Button>
            </Link>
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
