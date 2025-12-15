"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Our Team", href: "/our-team" },
  { name: "Gallery", href: "/gallery" },
  { name: "Teams", href: "/teams" },
  { name: "Achievements", href: "/achievements" },
  { name: "Cars", href: "/cars" },
  { name: "About Us", href: "/about" },
]

export function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.75 0.15 60)" />
                    <stop offset="100%" stopColor="oklch(0.85 0.18 50)" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 10 L90 35 L90 65 L50 90 L10 65 L10 35 Z"
                  fill="none"
                  stroke="url(#logoGradient)"
                  strokeWidth="3"
                  className="transition-all duration-300 group-hover:stroke-[4]"
                />
                <text
                  x="50"
                  y="58"
                  fontSize="32"
                  fontWeight="bold"
                  fill="url(#logoGradient)"
                  textAnchor="middle"
                  className="font-sans"
                >
                  Z
                </text>
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">
              ZION <span className="text-accent">RACING</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 relative group ${
                  pathname === item.href ? "text-accent" : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {item.name}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-accent transition-all duration-300 ${
                    pathname === item.href ? "w-8" : "w-0 group-hover:w-8"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-6 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 ${
                  pathname === item.href ? "bg-accent text-accent-foreground" : "text-foreground/80 hover:bg-secondary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
