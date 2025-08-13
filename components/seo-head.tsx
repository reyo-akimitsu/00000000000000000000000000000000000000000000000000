"use client"

import Head from "next/head"

interface SEOHeadProps {
  title?: string
  description?: string
  keywords?: string
  ogImage?: string
  canonicalUrl?: string
}

export default function SEOHead({
  title = "Total Print Solutions - Your Trusted Printing Partner",
  description = "Premium printing services for businesses and individuals across India. Offset printing, digital printing, corporate printing, packaging, and large format solutions.",
  keywords = "printing services, offset printing, digital printing, corporate printing, packaging printing, large format printing, Noida, India, business cards, brochures, banners",
  ogImage = "/og-image.png",
  canonicalUrl = "https://totalprintsolutions.com",
}: SEOHeadProps) {
  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Total Print Solutions" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Total Print Solutions" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Total Print Solutions",
            description: description,
            url: canonicalUrl,
            telephone: "+91-995-862-8702",
            address: {
              "@type": "PostalAddress",
              streetAddress: "C 398 First Floor, Sector 10",
              addressLocality: "Noida",
              addressRegion: "Uttar Pradesh",
              postalCode: "201301",
              addressCountry: "IN",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "28.6139",
              longitude: "77.3167",
            },
            openingHours: ["Mo-Sa 09:00-19:00", "Su 10:00-17:00"],
            sameAs: [
              "https://facebook.com/totalprintsolutions",
              "https://instagram.com/totalprintsolutions",
              "https://linkedin.com/company/totalprintsolutions",
            ],
          }),
        }}
      />
    </Head>
  )
}
