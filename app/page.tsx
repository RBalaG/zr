import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedBackground } from "@/components/animated-background"
import { Button } from "@/components/ui/button"
import { ChevronRight, Trophy, Users, Zap, Target } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.03_285)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.03_285)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#044b21]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#b30101]/10 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <ScrollReveal>
              <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-semibold tracking-wide mb-6">
                COLLEGE KART RACING CHAMPIONS
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
                ENGINEERED FOR{" "}
                <span className="text-accent bg-clip-text text-transparent bg-gradient-to-r from-accent to-accent/60">
                  VICTORY
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
                Where passion meets precision. Join us as we push the limits of speed, engineering, and teamwork.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground group">
                  <Link href="/our-team">
                    Meet The Team
                    <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="group bg-transparent">
                  <Link href="/cars">
                    View Our Cars
                    <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-accent rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Trophy, label: "Championships", value: "15+" },
              { icon: Users, label: "Team Members", value: "30+" },
              { icon: Zap, label: "Max Speed", value: "80mph" },
              { icon: Target, label: "Win Rate", value: "85%" },
            ].map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 100}>
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                    <stat.icon className="w-8 h-8 text-accent" />
                  </div>
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
                Why <span className="text-accent">Zion Racing</span>
              </h2>
              <p className="text-xl text-muted-foreground text-balance">
                We combine cutting-edge engineering with unmatched team spirit
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Engineering",
                description:
                  "Our team designs and builds high-performance karts using advanced engineering principles and cutting-edge technology.",
                icon: "⚙️",
              },
              {
                title: "Competitive Spirit",
                description:
                  "We compete at the highest levels, consistently placing in top positions at national collegiate racing events.",
                icon: "🏁",
              },
              {
                title: "Team Excellence",
                description:
                  "Our diverse team of engineers, drivers, and strategists work together to achieve racing perfection.",
                icon: "🤝",
              },
            ].map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 100}>
                <div className="p-8 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-300 group hover:scale-105">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center space-y-6 p-12 bg-card border border-border rounded-3xl">
              <h2 className="text-4xl md:text-5xl font-bold text-balance">Ready to Join the Race?</h2>
              <p className="text-xl text-muted-foreground text-balance">
                Become part of our championship-winning team and experience the thrill of kart racing
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground group mt-6">
                <Link href="/about">
                  Learn More About Us
                  <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
