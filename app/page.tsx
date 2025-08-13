"use client"

import { Suspense, lazy } from "react"
import Navigation from "@/components/navigation"
import LoadingSpinner from "@/components/loading-spinner"
import ScrollToTop from "@/components/scroll-to-top"
import SEOHead from "@/components/seo-head"

const HeroSection = lazy(() => import("@/components/hero-section"))
const AboutSection = lazy(() => import("@/components/about-section"))
const ServicesSection = lazy(() => import("@/components/services-section"))
const PortfolioSection = lazy(() => import("@/components/portfolio-section"))
const TestimonialsSection = lazy(() => import("@/components/testimonials-section"))
const ContactSection = lazy(() => import("@/components/contact-section"))
const Footer = lazy(() => import("@/components/footer"))

export default function HomePage() {
  return (
    <>
      <SEOHead />
      <main className="min-h-screen">
        <Navigation />

        <Suspense fallback={<LoadingSpinner />}>
          <HeroSection />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <ServicesSection />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <PortfolioSection />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <TestimonialsSection />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <ContactSection />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <Footer />
        </Suspense>

        <ScrollToTop />
      </main>
    </>
  )
}
