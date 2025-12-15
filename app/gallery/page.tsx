"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedBackground } from "@/components/animated-background"
import { useState } from "react"
import { X } from "lucide-react"

const galleryImages = [
  {
    src: "/kart-racing-action-track.jpg",
    alt: "Kart racing action on track",
    category: "Racing",
  },
  {
    src: "/team-working-kart-garage.jpg",
    alt: "Team working on kart in garage",
    category: "Team",
  },
  {
    src: "/kart-pit-stop-action.jpg",
    alt: "Pit stop action",
    category: "Racing",
  },
  {
    src: "/engineering-kart-design.jpg",
    alt: "Engineering and kart design",
    category: "Engineering",
  },
  {
    src: "/victory-podium-celebration.jpg",
    alt: "Victory podium celebration",
    category: "Achievements",
  },
  {
    src: "/kart-track-aerial-view.jpg",
    alt: "Track aerial view",
    category: "Racing",
  },
  {
    src: "/team-group-photo.jpg",
    alt: "Team group photo",
    category: "Team",
  },
  {
    src: "/kart-close-up-details.jpg",
    alt: "Kart close-up details",
    category: "Engineering",
  },
  {
    src: "/night-racing-action.jpg",
    alt: "Night racing action",
    category: "Racing",
  },
  {
    src: "/workshop-fabrication.jpg",
    alt: "Workshop fabrication",
    category: "Engineering",
  },
  {
    src: "/race-start-grid.jpg",
    alt: "Race start grid",
    category: "Racing",
  },
  {
    src: "/team-celebration-win.jpg",
    alt: "Team celebration after win",
    category: "Achievements",
  },
]

const categories = ["All", "Racing", "Team", "Engineering", "Achievements"]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.03_285)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.03_285)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-semibold tracking-wide">
                PHOTO GALLERY
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Racing <span className="text-accent">Moments</span>
              </h1>
              <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                Capturing the speed, passion, and dedication behind every race
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 sticky top-20 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg font-semibold tracking-wide transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-accent text-accent-foreground scale-105"
                      : "bg-secondary text-foreground hover:bg-accent/20 hover:scale-105"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <ScrollReveal key={`${image.src}-${index}`} delay={index * 30}>
                <div
                  className="group relative aspect-square overflow-hidden rounded-2xl bg-secondary cursor-pointer hover:scale-105 transition-all duration-500"
                  onClick={() => setLightboxImage(image.src)}
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="inline-block px-3 py-1 bg-accent/90 backdrop-blur-sm rounded-full text-accent-foreground text-xs font-semibold">
                      {image.category}
                    </div>
                    <p className="text-foreground font-medium mt-2">{image.alt}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center bg-secondary hover:bg-accent hover:text-accent-foreground rounded-full transition-all duration-300 hover:scale-110"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage || "/placeholder.svg"}
            alt="Gallery lightbox"
            className="max-w-full max-h-[90vh] object-contain rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </div>
  )
}
