"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ChevronLeft, ChevronRight, Star, Quote, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      position: "CEO, TechVision Solutions",
      company: "TechVision Solutions",
      rating: 5,
      text: "Total Print Solutions has been our go-to printing partner for over 3 years. Their quality is exceptional, and they always deliver on time. The team understands our corporate branding requirements perfectly.",
      image: "/indian-businessman-portrait.png",
    },
    {
      id: 2,
      name: "Priya Sharma",
      position: "Marketing Director, FreshFoods Ltd",
      company: "FreshFoods Ltd",
      rating: 5,
      text: "The packaging solutions provided by Total Print Solutions helped us increase our product visibility by 40%. Their attention to detail and creative approach is remarkable. Highly recommended!",
      image: "/indian-businesswoman-portrait.png",
    },
    {
      id: 3,
      name: "Amit Patel",
      position: "Event Manager, EventCraft",
      company: "EventCraft",
      rating: 5,
      text: "From banners to brochures, Total Print Solutions handles all our event printing needs. Their quick turnaround time and competitive pricing make them our preferred choice for all projects.",
      image: "/professional-indian-man-portrait.png",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      position: "Founder, Artisan Crafts",
      company: "Artisan Crafts",
      rating: 5,
      text: "As a small business owner, I appreciate their personalized service and flexibility. They helped us create beautiful product catalogs that perfectly showcase our handmade items.",
      image: "/placeholder-c8hrl.png",
    },
    {
      id: 5,
      name: "Vikram Singh",
      position: "Operations Head, RetailMax",
      company: "RetailMax",
      rating: 5,
      text: "Their large format printing capabilities are outstanding. We've used them for store signage across 50+ locations, and the consistency in quality is impressive. Great team to work with!",
      image: "/placeholder.svg?height=80&width=80",
    },
  ]

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-5 h-5 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-40 h-40 bg-[var(--primary-red)] rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-[var(--secondary-blue)] rounded-full blur-3xl" />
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
            <span className="brand-red">Client</span> <span className="brand-blue">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear what our satisfied clients have to say about our printing services
          </p>
        </motion.div>

        {/* Main Testimonial Display */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 opacity-10">
              <Quote className="w-16 h-16 brand-red" />
            </div>

            <div className="relative z-10">
              {/* Rating */}
              <div className="flex justify-center mb-6">{renderStars(testimonials[currentSlide].rating)}</div>

              {/* Testimonial Text */}
              <motion.blockquote
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xl lg:text-2xl text-gray-700 text-center leading-relaxed mb-8 font-medium"
              >
                "{testimonials[currentSlide].text}"
              </motion.blockquote>

              {/* Client Info */}
              <motion.div
                key={`client-${currentSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center justify-center space-x-4"
              >
                <img
                  src={testimonials[currentSlide].image || "/placeholder.svg"}
                  alt={testimonials[currentSlide].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="text-center">
                  <h4 className="text-lg font-bold text-gray-900">{testimonials[currentSlide].name}</h4>
                  <p className="text-gray-600">{testimonials[currentSlide].position}</p>
                  <p className="text-sm brand-blue font-medium">{testimonials[currentSlide].company}</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              size="lg"
              onClick={prevSlide}
              className="rounded-full p-3 border-2 border-gray-300 hover:border-[var(--primary-red)] hover:text-[var(--primary-red)] bg-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            {/* Auto-play Control */}
            <Button
              variant="outline"
              size="lg"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="rounded-full p-3 border-2 border-gray-300 hover:border-[var(--secondary-blue)] hover:text-[var(--secondary-blue)] bg-white"
            >
              {isAutoPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={nextSlide}
              className="rounded-full p-3 border-2 border-gray-300 hover:border-[var(--primary-red)] hover:text-[var(--primary-red)] bg-white"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </motion.div>

        {/* Slide Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center space-x-3 mt-8"
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-[var(--primary-red)] scale-125" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20 bg-white rounded-2xl p-8 shadow-lg"
        >
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold brand-red mb-2">500+</div>
            <div className="text-gray-600">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold brand-blue mb-2">99%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold brand-yellow mb-2">5000+</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">24/7</div>
            <div className="text-gray-600">Support Available</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
