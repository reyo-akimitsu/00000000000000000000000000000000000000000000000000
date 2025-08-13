"use client"

import { useRef, Suspense } from "react"
import { motion, useInView } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { Float, OrbitControls } from "@react-three/drei"
import { FileText, Printer, Building2, Package, Maximize, Shirt, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ServiceIcon3D from "@/components/3d/service-icon-3d"

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const scrollToContact = () => {
    const attemptScroll = () => {
      const contactSection = document.getElementById("contact")
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" })
        return true
      }
      return false
    }

    // Try immediate scroll first
    if (!attemptScroll()) {
      // If contact section not found, wait a bit for lazy loading
      setTimeout(() => {
        if (!attemptScroll()) {
          // If still not found, try one more time after a longer delay
          setTimeout(attemptScroll, 500)
        }
      }, 100)
    }
  }

  const services = [
    {
      icon: FileText,
      title: "Offset Printing",
      description:
        "High-quality brochures, flyers, catalogs, and marketing materials with superior color reproduction.",
      features: ["Brochures & Flyers", "Catalogs", "Marketing Materials", "Bulk Orders"],
      color: "#e63946",
      model: "brochure",
    },
    {
      icon: Printer,
      title: "Digital Printing",
      description: "Short-run, high-quality prints with quick turnaround times for urgent requirements.",
      features: ["Short Run Prints", "Variable Data", "Quick Turnaround", "Photo Quality"],
      color: "#3a86ff",
      model: "printer",
    },
    {
      icon: Building2,
      title: "Corporate Printing",
      description: "Professional stationery, reports, and branded merchandise for corporate identity.",
      features: ["Business Cards", "Letterheads", "Reports", "Branded Items"],
      color: "#ffbe0b",
      model: "business",
    },
    {
      icon: Package,
      title: "Packaging Printing",
      description: "Custom boxes, labels, and packaging solutions that protect and promote your products.",
      features: ["Custom Boxes", "Product Labels", "Packaging Design", "Food Safe Printing"],
      color: "#06d6a0",
      model: "package",
    },
    {
      icon: Maximize,
      title: "Large Format Printing",
      description: "Eye-catching banners, posters, and signage for events, retail, and outdoor advertising.",
      features: ["Banners & Posters", "Signage", "Exhibition Displays", "Outdoor Advertising"],
      color: "#f72585",
      model: "banner",
    },
    {
      icon: Shirt,
      title: "Customized Printing",
      description: "Personalized t-shirts, mugs, and promotional gifts for events and corporate branding.",
      features: ["T-shirt Printing", "Promotional Mugs", "Custom Gifts", "Event Merchandise"],
      color: "#7209b7",
      model: "custom",
    },
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[var(--primary-red)] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[var(--secondary-blue)] rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-[var(--accent-yellow)] rounded-full blur-3xl" />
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
            <span className="brand-red">Our</span> <span className="brand-blue">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive printing solutions tailored to meet all your business and personal needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                {/* 3D Icon */}
                <div className="relative h-32 mb-6">
                  <Canvas className="w-full h-full">
                    <ambientLight intensity={0.6} />
                    <directionalLight position={[5, 5, 5]} intensity={0.8} />

                    <Suspense fallback={null}>
                      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
                        <ServiceIcon3D type={service.model} color={service.color} />
                      </Float>
                    </Suspense>

                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={3} />
                  </Canvas>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <service.icon className="h-8 w-8" style={{ color: service.color }} />
                    <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed">{service.description}</p>

                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: service.color }} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant="outline"
                    onClick={scrollToContact}
                    className="w-full mt-6 group-hover:bg-gray-900 group-hover:text-white transition-colors bg-transparent"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Hover Effect */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: service.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center bg-white rounded-2xl p-12 shadow-lg"
        >
          <h3 className="text-3xl font-bold mb-4">
            <span className="brand-red">Need Custom</span> <span className="brand-blue">Solutions?</span>
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Can't find exactly what you're looking for? We specialize in custom printing solutions tailored to your
            unique requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={scrollToContact} className="bg-brand-red hover:bg-red-700 text-white px-8">
              Get Custom Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
              className="border-2 border-[var(--secondary-blue)] text-[var(--secondary-blue)] hover:bg-[var(--secondary-blue)] hover:text-white bg-transparent"
            >
              View Portfolio
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
