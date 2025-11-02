"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun, ArrowUp, Heart } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function MenuPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])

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

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  const menuItems = {
    starters: [
      {
        id: 1,
        name: "Truffle Mushroom Soup",
        description: "Creamy wild mushroom soup with black truffle oil",
        price: "$12",
        image: "/truffle-mushroom-soup.jpg",
      },
      {
        id: 2,
        name: "Caesar Salad Supreme",
        description: "Crisp romaine, parmesan, croutons, classic dressing",
        price: "$10",
        image: "/caesar-salad.png",
      },
      {
        id: 3,
        name: "Bruschetta Trio",
        description: "Three varieties of artisan bruschetta",
        price: "$14",
        image: "/classic-bruschetta.png",
      },
    ],
    mains: [
      {
        id: 4,
        name: "Kiram Royal Steak",
        description: "Premium aged beef, perfectly grilled, signature sauce",
        price: "$45",
        image: "/premium-grilled-steak.jpg",
        signature: true,
      },
      {
        id: 5,
        name: "Lobster Thermidor",
        description: "Fresh lobster in creamy cognac sauce",
        price: "$52",
        image: "/lobster-thermidor.png",
      },
      {
        id: 6,
        name: "Herb Crusted Lamb",
        description: "Tender lamb rack with rosemary and mint jus",
        price: "$42",
        image: "/herb-crusted-lamb.jpg",
      },
    ],
    burgers: [
      {
        id: 7,
        name: "Kiram Signature Burger",
        description: "Wagyu beef, truffle aioli, caramelized onions",
        price: "$22",
        image: "/gourmet-burger.png",
      },
      {
        id: 8,
        name: "Mediterranean Chicken",
        description: "Grilled chicken, feta, sun-dried tomatoes",
        price: "$18",
        image: "/delicious-chicken-burger.png",
      },
    ],
    desserts: [
      {
        id: 9,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with molten center",
        price: "$12",
        image: "/chocolate-lava-cake.png",
      },
      {
        id: 10,
        name: "Crème Brûlée",
        description: "Classic French custard with caramelized sugar",
        price: "$10",
        image: "/classic-creme-brulee.png",
      },
    ],
    beverages: [
      {
        id: 11,
        name: "Vintage Wine Selection",
        description: "Curated collection of fine wines",
        price: "$15-$200",
        image: "/elegant-wine-glass.png",
      },
      {
        id: 12,
        name: "Artisan Cocktails",
        description: "Handcrafted signature cocktails",
        price: "$14",
        image: "/vibrant-cocktail.png",
      },
    ],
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
              <Link href="/menu" className="text-[#FFD700]">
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
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=elegant+restaurant+menu+food)",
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
            Our Culinary Creations
          </motion.h1>
        </div>
      </section>

      {/* Signature Dish Highlight */}
      <section className="py-20 bg-[#3C1E1E]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif text-[#FFD700] mb-6">Our Signature Dish</h2>
              <blockquote className="text-2xl text-[#FFF8E7] italic mb-8 text-balance">
                "The Kiram Royal Steak – perfectly grilled, elegantly served, unforgettable taste."
              </blockquote>
              <Link href="/reservation">
                <Button className="bg-[#FFD700] text-[#3C1E1E] hover:bg-[#FFD700]/90 text-lg px-8 py-6">
                  Reserve a Table to Experience It
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Starters */}
          <div className="mb-20">
            <h2 className="text-4xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-12 text-center">Starters</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.starters.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-[#3C1E1E] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                      />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">{item.name}</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7] mb-4">{item.description}</p>
                    <div className="text-2xl font-bold text-[#FFD700]">{item.price}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Main Dishes */}
          <div className="mb-20">
            <h2 className="text-4xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-12 text-center">Main Dishes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.mains.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-[#3C1E1E] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group relative"
                >
                  {item.signature && (
                    <div className="absolute top-4 left-4 bg-[#FFD700] text-[#3C1E1E] px-4 py-2 rounded-full font-bold text-sm z-10">
                      SIGNATURE
                    </div>
                  )}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                      />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">{item.name}</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7] mb-4">{item.description}</p>
                    <div className="text-2xl font-bold text-[#FFD700]">{item.price}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Burgers & Grills */}
          <div className="mb-20">
            <h2 className="text-4xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-12 text-center">
              Burgers & Grills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {menuItems.burgers.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-[#3C1E1E] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                      />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">{item.name}</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7] mb-4">{item.description}</p>
                    <div className="text-2xl font-bold text-[#FFD700]">{item.price}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Desserts */}
          <div className="mb-20">
            <h2 className="text-4xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-12 text-center">Desserts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {menuItems.desserts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-[#3C1E1E] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                      />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">{item.name}</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7] mb-4">{item.description}</p>
                    <div className="text-2xl font-bold text-[#FFD700]">{item.price}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Beverages */}
          <div>
            <h2 className="text-4xl font-serif text-[#3C1E1E] dark:text-[#FFD700] mb-12 text-center">Beverages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {menuItems.beverages.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-[#3C1E1E] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                      />
                    </button>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#3C1E1E] dark:text-[#FFD700] mb-2">{item.name}</h3>
                    <p className="text-[#3C1E1E] dark:text-[#FFF8E7] mb-4">{item.description}</p>
                    <div className="text-2xl font-bold text-[#FFD700]">{item.price}</div>
                  </div>
                </motion.div>
              ))}
            </div>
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
