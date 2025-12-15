import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedBackground } from "@/components/animated-background"
import { Gauge, Zap, Wind, Weight, Settings, TrendingUp } from "lucide-react"

const cars = [
  {
    name: "Zion X1 Thunder",
    year: "2024",
    type: "Competition Class A",
    image: "/kart-x1-thunder.jpg",
    description:
      "Our flagship racing kart featuring cutting-edge aerodynamics and a custom-tuned powertrain. Built for championship-level competition.",
    specs: [
      { icon: Zap, label: "Top Speed", value: "85 mph" },
      { icon: Gauge, label: "0-60 mph", value: "3.2 sec" },
      { icon: Weight, label: "Weight", value: "165 lbs" },
      { icon: Wind, label: "Downforce", value: "120 lbs" },
      { icon: Settings, label: "Engine", value: "125cc 2-Stroke" },
      { icon: TrendingUp, label: "Power", value: "42 HP" },
    ],
    highlight: true,
  },
  {
    name: "Zion R2 Lightning",
    year: "2024",
    type: "Endurance Class",
    image: "/kart-r2-lightning.jpg",
    description:
      "Engineered for long-distance racing with enhanced reliability and fuel efficiency while maintaining competitive performance.",
    specs: [
      { icon: Zap, label: "Top Speed", value: "78 mph" },
      { icon: Gauge, label: "0-60 mph", value: "3.8 sec" },
      { icon: Weight, label: "Weight", value: "172 lbs" },
      { icon: Wind, label: "Downforce", value: "105 lbs" },
      { icon: Settings, label: "Engine", value: "125cc 4-Stroke" },
      { icon: TrendingUp, label: "Power", value: "38 HP" },
    ],
  },
  {
    name: "Zion S3 Storm",
    year: "2023",
    type: "Sprint Class",
    image: "/kart-s3-storm.jpg",
    description:
      "Lightweight sprint kart optimized for short-track racing and maximum acceleration. Perfect for technical circuits.",
    specs: [
      { icon: Zap, label: "Top Speed", value: "72 mph" },
      { icon: Gauge, label: "0-60 mph", value: "3.5 sec" },
      { icon: Weight, label: "Weight", value: "158 lbs" },
      { icon: Wind, label: "Downforce", value: "95 lbs" },
      { icon: Settings, label: "Engine", value: "100cc 2-Stroke" },
      { icon: TrendingUp, label: "Power", value: "35 HP" },
    ],
  },
  {
    name: "Zion E1 Volt",
    year: "2024",
    type: "Electric Class",
    image: "/kart-e1-volt.jpg",
    description:
      "Our revolutionary electric racing kart showcasing the future of sustainable motorsports with instant torque delivery.",
    specs: [
      { icon: Zap, label: "Top Speed", value: "80 mph" },
      { icon: Gauge, label: "0-60 mph", value: "2.9 sec" },
      { icon: Weight, label: "Weight", value: "185 lbs" },
      { icon: Wind, label: "Downforce", value: "110 lbs" },
      { icon: Settings, label: "Motor", value: "Electric 15kW" },
      { icon: TrendingUp, label: "Power", value: "45 HP" },
    ],
    highlight: true,
  },
]

export default function CarsPage() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.03_285)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.03_285)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#b30101]/10 rounded-full blur-3xl animate-pulse" />

        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-semibold tracking-wide">
                OUR FLEET
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Racing <span className="text-accent">Machines</span>
              </h1>
              <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                Precision-engineered karts built by our team for championship performance
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Cars Showcase */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {cars.map((car, index) => (
              <ScrollReveal key={car.name} delay={index * 100}>
                <div
                  className={`group relative overflow-hidden rounded-3xl transition-all duration-500 hover:scale-[1.02] ${
                    car.highlight ? "bg-gradient-to-br from-accent/10 to-accent/5" : "bg-card"
                  } border ${car.highlight ? "border-accent/50" : "border-border hover:border-accent/30"}`}
                >
                  {car.highlight && (
                    <div className="absolute top-6 right-6 z-10">
                      <div className="px-4 py-2 bg-accent text-accent-foreground rounded-full text-xs font-bold">
                        FLAGSHIP
                      </div>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                    {/* Image */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary">
                      <img
                        src={car.image || "/placeholder.svg"}
                        alt={car.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    </div>

                    {/* Details */}
                    <div className="flex flex-col justify-center space-y-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-accent text-sm font-bold tracking-wider">{car.year}</span>
                          <span className="text-muted-foreground text-sm">|</span>
                          <span className="text-muted-foreground text-sm font-semibold">{car.type}</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                          {car.name}
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">{car.description}</p>
                      </div>

                      {/* Specs Grid */}
                      <div className="grid grid-cols-2 gap-4">
                        {car.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors duration-300"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <spec.icon className="w-4 h-4 text-accent" />
                              <span className="text-xs text-muted-foreground font-semibold">{spec.label}</span>
                            </div>
                            <div className="text-xl font-bold">{spec.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering CTA */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6 p-12 bg-card border border-border rounded-3xl">
              <Settings className="w-16 h-16 text-accent mx-auto" />
              <h2 className="text-4xl md:text-5xl font-bold text-balance">
                Built by <span className="text-accent">Engineers</span>
              </h2>
              <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                Every kart is designed, fabricated, and optimized by our talented engineering team
              </p>
              <a
                href="/our-team"
                className="inline-block px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Meet the Engineers
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
