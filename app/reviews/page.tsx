"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, ArrowUp, Star } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function ReviewsPage() {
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

  const reviews = [
    {
      id: 1,
      name: "A. Rahman",
      rating: 5,
      review:
        "The most elegant dining experience I've ever had. The food, the ambiance, and the service are unmatched.",
      image: "/placeholder.svg?height=100&width=100",
      date: "March 2025",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      rating: 5,
      review:
        "Absolutely phenomenal! The Kiram Royal Steak is a masterpiece. Every bite was perfection. Will definitely return!",
      image: "/placeholder.svg?height=100&width=100",
      date: "March 2025",
    },
    {
      id: 3,
      name: "Michael Chen",
      rating: 5,
      review:
        "Outstanding service and incredible food. The attention to detail is remarkable. This is fine dining at its best.",
      image: "/placeholder.svg?height=100&width=100",
      date: "February 2025",
    },
    {
      id: 4,
      name: "Emma Williams",
      rating: 5,
      review:
        "A truly unforgettable experience. The ambiance is luxurious, the staff is attentive, and the food is divine.",
      image: "/placeholder.svg?height=100&width=100",
      date: "February 2025",
    },
    {
      id: 5,
      name: "David Martinez",
      rating: 5,
      review:
        "Best restaurant in the city! The wine selection is excellent and pairs perfectly with their signature dishes.",
      image: "/placeholder.svg?height=100&width=100",
      date: "January 2025",
    },
    {
      id: 6,
      name: "Lisa Anderson",
      rating: 5,
      review:
        "Celebrated our anniversary here and it was magical. The staff made us feel so special. Highly recommend!",
      image: "/placeholder.svg?height=100&width=100",
      date: "January 2025",
    },
    {
      id: 7,
      name: "James Thompson",
      rating: 5,
      review:
        "The desserts alone are worth the visit! Chef Maria's creations are works of art. Everything was perfect.",
      image: "/placeholder.svg?height=100&width=100",
      date: "December 2024",
    },
    {
      id: 8,
      name: "Sophia Lee",
      rating: 5,
      review: "Impeccable service, exquisite food, and a beautiful atmosphere. This is what fine dining should be.",
      image: "/placeholder.svg?height=100&width=100",
      date: "December 2024",
    },
  ]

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
              <Link href="/reviews" className="text-[#FFD700]">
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
            backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=happy+customers+restaurant)",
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
            What Our Guests Say
          </motion.h1>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-[#3C1E1E] rounded-lg p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#FFD700]"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={review.image || "/placeholder.svg"}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[#3C1E1E] dark:text-[#FFD700]">{review.name}</h3>
                    <p className="text-sm text-[#3C1E1E] dark:text-[#FFF8E7] opacity-70">{review.date}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
                  ))}
                </div>
                <p className="text-[#3C1E1E] dark:text-[#FFF8E7] leading-relaxed italic">"{review.review}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#3C1E1E]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif text-[#FFD700] mb-6">Share Your Experience</h2>
          <p className="text-xl text-[#FFF8E7] mb-8 max-w-2xl mx-auto">
            We'd love to hear about your dining experience at Kiram Restaurant. Your feedback helps us continue to
            deliver excellence.
          </p>
          <Link href="/contact">
            <Button className="bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg px-8 py-6">
              Contact Us to Share Your Review
            </Button>
          </Link>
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
