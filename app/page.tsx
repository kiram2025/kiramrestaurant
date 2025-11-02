"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, ChevronDown, ArrowUp } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [counts, setCounts] = useState({ guests: 0, dishes: 0, ingredients: 0 })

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

  useEffect(() => {
    const animateCounters = () => {
      const duration = 2000
      const steps = 60
      const guestsTarget = 10000
      const dishesTarget = 50
      const ingredientsTarget = 100

      let step = 0
      const interval = setInterval(() => {
        step++
        setCounts({
          guests: Math.floor((guestsTarget / steps) * step),
          dishes: Math.floor((dishesTarget / steps) * step),
          ingredients: Math.floor((ingredientsTarget / steps) * step),
        })
        if (step >= steps) clearInterval(interval)
      }, duration / steps)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounters()
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    const statsElement = document.getElementById("stats-section")
    if (statsElement) observer.observe(statsElement)

    return () => observer.disconnect()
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
      <section className="relative h-screen flex items-center justify-center overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url(/placeholder.svg?height=1080&width=1920&query=elegant+restaurant+table+setting+fine+dining)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#3C1E1E]/80 via-[#3C1E1E]/60 to-[#3C1E1E]/80" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-serif text-[#FFD700] mb-6 text-balance"
          >
            Welcome to Kiram Restaurant
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl md:text-2xl text-[#FFF8E7] mb-8 text-pretty"
          >
            Experience the art of fine dining — where every meal is crafted with passion, precision, and perfection.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/menu">
              <Button className="bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg px-8 py-6">View Menu</Button>
            </Link>
            <Link href="/reservation">
              <Button
                variant="outline"
                className="border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-[#3C1E1E] text-lg px-8 py-6 bg-transparent"
              >
                Reserve a Table
              </Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="flex flex-col items-center text-[#FFD700] animate-bounce">
              <span className="text-sm mb-2">Discover Our Story</span>
              <ChevronDown className="w-6 h-6" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-20 bg-[#3C1E1E]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-5xl font-bold text-[#FFD700]">{counts.guests.toLocaleString()}+</div>
              <div className="text-[#FFF8E7] text-lg">Happy Guests Served</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-bold text-[#FFD700]">{counts.dishes}+</div>
              <div className="text-[#FFF8E7] text-lg">Signature Dishes</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-bold text-[#FFD700]">{counts.ingredients}%</div>
              <div className="text-[#FFF8E7] text-lg">Premium Ingredients</div>
            </div>
            <div className="space-y-2">
              <div className="text-5xl font-bold text-[#FFD700]">1</div>
              <div className="text-[#FFF8E7] text-lg">Vision: Excellence in Every Bite</div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url(/placeholder.svg?height=800&width=1920&query=luxury+restaurant+interior+ambiance)",
          }}
        >
          <div className="absolute inset-0 bg-[#0B0B0B]/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif text-[#FFD700] mb-8">Our Philosophy</h2>
            <blockquote className="text-2xl md:text-3xl text-[#FFF8E7] italic mb-12 text-balance">
              "At Kiram Restaurant, food is more than a meal — it's a masterpiece."
            </blockquote>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="bg-[#3C1E1E]/80 backdrop-blur-sm p-6 rounded-lg border border-[#FFD700]/20">
                <h3 className="text-xl font-bold text-[#FFD700] mb-3">Fresh & Local</h3>
                <p className="text-[#FFF8E7]">Fresh, locally sourced ingredients for authentic flavors</p>
              </div>
              <div className="bg-[#3C1E1E]/80 backdrop-blur-sm p-6 rounded-lg border border-[#FFD700]/20">
                <h3 className="text-xl font-bold text-[#FFD700] mb-3">Global Fusion</h3>
                <p className="text-[#FFF8E7]">International & local cuisines combined perfectly</p>
              </div>
              <div className="bg-[#3C1E1E]/80 backdrop-blur-sm p-6 rounded-lg border border-[#FFD700]/20">
                <h3 className="text-xl font-bold text-[#FFD700] mb-3">Professional Service</h3>
                <p className="text-[#FFF8E7]">Family-friendly, professional service every time</p>
              </div>
              <div className="bg-[#3C1E1E]/80 backdrop-blur-sm p-6 rounded-lg border border-[#FFD700]/20">
                <h3 className="text-xl font-bold text-[#FFD700] mb-3">Quality Guaranteed</h3>
                <p className="text-[#FFF8E7]">Sustainability and quality in every dish</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#FFF8E7] dark:bg-[#0B0B0B]">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-serif text-[#3C1E1E] dark:text-[#FFD700] text-center mb-16">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "👨‍🍳",
                title: "Expert Chefs",
                description: "Expert Chefs from Around the World",
              },
              {
                icon: "🥩",
                title: "Premium Ingredients",
                description: "Premium Ingredients Only",
              },
              {
                icon: "🕯️",
                title: "Elegant Ambience",
                description: "Elegant & Family-Friendly Ambience",
              },
              {
                icon: "🌍",
                title: "Global Cuisine",
                description: "Global & Local Cuisine Blend",
              },
              {
                icon: "⚡",
                title: "Fast Service",
                description: "Fast Service, High Quality",
              },
              {
                icon: "💎",
                title: "Kiram Standards",
                description: "Powered by Kiram Organization Standards",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-[#3C1E1E] p-8 rounded-lg shadow-lg border-2 border-transparent hover:border-[#FFD700] transition-all duration-300 group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">{item.title}</h3>
                <p className="text-[#3C1E1E] dark:text-[#FFF8E7]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#3C1E1E]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-[#FFD700] mb-6">Ready to Experience Excellence?</h2>
          <p className="text-xl text-[#FFF8E7] mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied guests who have discovered the art of fine dining at Kiram Restaurant.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button className="bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg px-8 py-6">
                Explore Our Menu
              </Button>
            </Link>
            <Link href="/reservation">
              <Button
                variant="outline"
                className="border-[#FFD700] text-[#FFD700] hover:bg-[#FFD700] hover:text-[#3C1E1E] text-lg px-8 py-6 bg-transparent"
              >
                Reserve Your Table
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
