"use client"

import type React from "react"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ]

  const services = [
    "Offset Printing",
    "Digital Printing",
    "Corporate Printing",
    "Packaging Printing",
    "Large Format Printing",
    "Customized Printing",
  ]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook", color: "#1877f2" },
    { icon: Twitter, href: "#", label: "Twitter", color: "#1da1f2" },
    { icon: Instagram, href: "#", label: "Instagram", color: "#e4405f" },
    { icon: Linkedin, href: "#", label: "LinkedIn", color: "#0077b5" },
    { icon: Youtube, href: "#", label: "YouTube", color: "#ff0000" },
  ]

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Cpolygon points='50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold mb-4">
                  <span className="text-[var(--primary-red)]">Total Print</span>
                  <br />
                  <span className="text-[var(--secondary-blue)]">Solutions</span>
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Your trusted printing partner for over 15 years. We deliver premium quality printing services across
                  India with excellence and reliability.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[var(--primary-red)] mt-1 flex-shrink-0" />
                  <div className="text-sm text-gray-300">
                    <p>C 398 First Floor, Sector 10</p>
                    <p>Noida, Uttar Pradesh 201301</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[var(--secondary-blue)] flex-shrink-0" />
                  <div className="text-sm text-gray-300">
                    <p>+91-995 862 8702</p>
                    <p>+91-120-4960564</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[var(--accent-yellow)] flex-shrink-0" />
                  <p className="text-sm text-gray-300">totalsolutionsnoida@gmail.com</p>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <div className="text-sm text-gray-300">
                    <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                    <p>Sunday: 10:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold mb-6 text-[var(--secondary-blue)]">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-[var(--primary-red)] transition-colors duration-200 text-sm block py-1"
                      aria-label={`Navigate to ${link.label}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold mb-6 text-[var(--accent-yellow)]">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <span className="text-gray-300 text-sm block py-1">{service}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Social Media & Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h4 className="text-lg font-semibold mb-6 text-[var(--primary-red)]">Follow Us</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 group"
                      style={{ "--hover-color": social.color } as React.CSSProperties}
                      aria-label={`Follow us on ${social.label}`}
                    >
                      <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4 text-[var(--secondary-blue)]">Get Updates</h4>
                <p className="text-gray-300 text-sm mb-4">
                  Subscribe to our newsletter for printing tips and special offers.
                </p>
                <div className="flex flex-col space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent transition-all duration-200"
                    aria-label="Email address for newsletter subscription"
                  />
                  <Button className="bg-[var(--primary-red)] hover:bg-red-700 text-white py-2 text-sm">
                    Subscribe
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">© 2024 Total Print Solutions. All rights reserved.</p>
              <p className="text-gray-500 text-xs mt-1">Designed and developed with ❤️ for premium printing services</p>
            </div>

            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                aria-label="Privacy Policy"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                aria-label="Terms of Service"
              >
                Terms of Service
              </a>
              <Button
                onClick={scrollToTop}
                variant="outline"
                size="sm"
                className="border-gray-700 text-gray-400 hover:text-white hover:border-[var(--primary-red)] bg-transparent"
                aria-label="Scroll to top of page"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
