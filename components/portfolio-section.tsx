"use client"

import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { X, ZoomIn, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "corporate", label: "Corporate" },
    { id: "packaging", label: "Packaging" },
    { id: "marketing", label: "Marketing" },
    { id: "large-format", label: "Large Format" },
  ]

  const portfolioItems = [
    {
      id: 1,
      title: "Corporate Annual Report",
      category: "corporate",
      image: "/corporate-annual-report.png",
      description: "Premium annual report design for Fortune 500 company",
    },
    {
      id: 2,
      title: "Product Packaging Design",
      category: "packaging",
      image: "/placeholder-hjwbr.png",
      description: "Innovative packaging solution for consumer electronics",
    },
    {
      id: 3,
      title: "Marketing Brochure",
      category: "marketing",
      image: "/colorful-marketing-brochure.png",
      description: "Eye-catching tri-fold brochure for real estate company",
    },
    {
      id: 4,
      title: "Trade Show Banner",
      category: "large-format",
      image: "/trade-show-banner.png",
      description: "Large format banner for international trade exhibition",
    },
    {
      id: 5,
      title: "Business Card Collection",
      category: "corporate",
      image: "/elegant-business-cards.png",
      description: "Premium business cards with spot UV and embossing",
    },
    {
      id: 6,
      title: "Food Packaging Labels",
      category: "packaging",
      image: "/placeholder-e5621.png",
      description: "FDA compliant food packaging labels with vibrant colors",
    },
    {
      id: 7,
      title: "Event Poster Series",
      category: "marketing",
      image: "/event-poster-series.png",
      description: "Concert poster series with metallic foil accents",
    },
    {
      id: 8,
      title: "Retail Signage System",
      category: "large-format",
      image: "/retail-signage.png",
      description: "Complete signage system for retail chain stores",
    },
    {
      id: 9,
      title: "Magazine Layout",
      category: "corporate",
      image: "/professional-magazine-layout.png",
      description: "Quarterly magazine design for industry publication",
    },
  ]

  const filteredItems =
    selectedCategory === "all" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section id="portfolio" className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23e63946' fillOpacity='0.1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="brand-red">Our</span> <span className="brand-blue">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our finest work across various printing categories and industries
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-brand-red hover:bg-red-700 text-white"
                  : "border-gray-300 text-gray-700 hover:border-[var(--primary-red)] hover:text-[var(--primary-red)] bg-transparent"
              }`}
            >
              <Filter className="w-4 h-4 mr-2" />
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedImage(item.id)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-200 mb-4">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wide bg-white/20 px-3 py-1 rounded-full">
                        {categories.find((cat) => cat.id === item.category)?.label}
                      </span>
                      <ZoomIn className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white"
                  onClick={() => setSelectedImage(null)}
                >
                  <X className="w-6 h-6" />
                </Button>

                {portfolioItems.find((item) => item.id === selectedImage) && (
                  <>
                    <img
                      src={portfolioItems.find((item) => item.id === selectedImage)?.image || "/placeholder.svg"}
                      alt={portfolioItems.find((item) => item.id === selectedImage)?.title}
                      className="w-full h-auto max-h-[70vh] object-contain"
                    />
                    <div className="p-6">
                      <h3 className="text-2xl font-bold mb-2">
                        {portfolioItems.find((item) => item.id === selectedImage)?.title}
                      </h3>
                      <p className="text-gray-600">
                        {portfolioItems.find((item) => item.id === selectedImage)?.description}
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">Ready to bring your vision to life?</p>
          <Button size="lg" className="bg-brand-red hover:bg-red-700 text-white px-8">
            Start Your Project
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
