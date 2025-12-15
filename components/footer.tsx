import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react"

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Our Team", href: "/our-team" },
  { name: "Gallery", href: "/gallery" },
  { name: "Teams", href: "/teams" },
  { name: "Achievements", href: "/achievements" },
  { name: "Cars", href: "/cars" },
  { name: "About Us", href: "/about" },
]

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(0.75 0.15 60)" />
                      <stop offset="100%" stopColor="oklch(0.85 0.18 50)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M50 10 L90 35 L90 65 L50 90 L10 65 L10 35 Z"
                    fill="none"
                    stroke="url(#footerLogoGradient)"
                    strokeWidth="3"
                  />
                  <text
                    x="50"
                    y="58"
                    fontSize="32"
                    fontWeight="bold"
                    fill="url(#footerLogoGradient)"
                    textAnchor="middle"
                  >
                    Z
                  </text>
                </svg>
              </div>
              <span className="text-xl font-bold">
                ZION <span className="text-accent">RACING</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premier college kart racing team dedicated to excellence, innovation, and speed.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-accent transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-4" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground group hover:text-foreground transition-colors duration-300">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
                <span className="leading-relaxed">
                  Mount Zion College Of Engineering and Technology 
                  <br />
                  Lena Vilakku, Pilivalam P.O, Thirumayam Taluk,
                  <br />
                  Pudukkottai - 622507
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground group hover:text-foreground transition-colors duration-300">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <a href="mailto:zionracing@mountzion.ac.in" className="hover:underline">
                  zionracing@mountzion.ac.in
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground group hover:text-foreground transition-colors duration-300">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <a href="tel:+919952437137" className="hover:underline">
                 +91 9952437137
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Zion Racing. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-accent transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-accent transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
