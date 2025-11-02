"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, ArrowUp } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function TeamPage() {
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

  const teamMembers = [
    {
      id: 1,
      name: "Chef Alessandro Romano",
      role: "Executive Chef",
      bio: "With 20 years of experience in Michelin-starred restaurants across Europe, Chef Alessandro brings passion and precision to every dish.",
      quote: "Cooking is my language of love.",
      image: "/executive-chef.png",
    },
    {
      id: 2,
      name: "Chef Maria Santos",
      role: "Pastry Chef",
      bio: "Award-winning pastry chef specializing in French and Italian desserts, creating sweet masterpieces that delight the senses.",
      quote: "Every dessert tells a story.",
      image: "/pastry-chef-portrait.png",
    },
    {
      id: 3,
      name: "Chef Hiroshi Tanaka",
      role: "Sushi Master",
      bio: "Trained in Tokyo for 15 years, Chef Hiroshi brings authentic Japanese culinary artistry to our kitchen.",
      quote: "Perfection is in the details.",
      image: "/sushi-chef-portrait.jpg",
    },
    {
      id: 4,
      name: "Chef Pierre Dubois",
      role: "Sous Chef",
      bio: "French culinary expert with a passion for innovative fusion cuisine and sustainable cooking practices.",
      quote: "Tradition meets innovation.",
      image: "/sous-chef-portrait.jpg",
    },
    {
      id: 5,
      name: "Sophia Martinez",
      role: "Head Sommelier",
      bio: "Certified sommelier with expertise in pairing wines from around the world with our exquisite dishes.",
      quote: "Wine is poetry in a bottle.",
      image: "/placeholder.svg?height=400&width=400",
    },
    {
      id: 6,
      name: "James Anderson",
      role: "Restaurant Manager",
      bio: "Hospitality professional ensuring every guest receives exceptional service and an unforgettable dining experience.",
      quote: "Service is an art form.",
      image: "/placeholder.svg?height=400&width=400",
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
              <Link href="/team" className="text-[#FFD700]">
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
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=professional+kitchen+chefs+working)",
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
            Meet the Culinary Masters
          </motion.h1>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-[#3C1E1E] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3C1E1E] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-[#FFD700] italic text-lg">"{member.quote}"</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">{member.name}</h3>
                  <p className="text-[#FFD700] dark:text-[#FFD700] font-semibold mb-4">{member.role}</p>
                  <p className="text-[#3C1E1E] dark:text-[#FFF8E7] leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20 bg-[#3C1E1E]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif text-[#FFD700] mb-6">Join Our Culinary Family</h2>
          <p className="text-xl text-[#FFF8E7] mb-8 max-w-2xl mx-auto">
            We're always looking for passionate culinary professionals who share our commitment to excellence.
          </p>
          <Link href="/contact">
            <Button className="bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg px-8 py-6">
              Contact Us About Opportunities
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
