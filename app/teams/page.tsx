"use client"

import { useState } from "react"
import { AnimatedBackground } from "@/components/animated-background"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Wrench, Gauge, Battery, Flame, CircuitBoard } from "lucide-react"

const cvTeam = {
  name: "CV Team",
  subtitle: "Combustion Vehicle Division",
  description:
    "Our CV team specializes in mechanical kart design and optimization. Focusing on traditional combustion engines, we push the boundaries of mechanical engineering and performance tuning.",
  color: "oklch(0.75 0.15 60)",
  icon: Flame,
  specs: [
    { label: "Engine Type", value: "4-Stroke Combustion" },
    { label: "Max Power", value: "15 HP" },
    { label: "Top Speed", value: "85 km/h" },
    { label: "Weight", value: "165 kg" },
  ],
  features: [
    "High-performance carburetor tuning",
    "Custom exhaust system",
    "Advanced suspension geometry",
    "Precision fuel management",
  ],
  members: 12,
  championships: 5,
}

const evTeam = {
  name: "EV Team",
  subtitle: "Electric Vehicle Division",
  description:
    "Our EV team pioneers electric kart technology with cutting-edge battery systems and motor controllers. We're shaping the future of sustainable racing with innovation and engineering excellence.",
  color: "oklch(0.65 0.15 200)",
  icon: Zap,
  specs: [
    { label: "Motor Type", value: "Brushless DC" },
    { label: "Max Power", value: "20 HP" },
    { label: "Top Speed", value: "90 km/h" },
    { label: "Weight", value: "155 kg" },
  ],
  features: [
    "Custom battery management system",
    "Regenerative braking technology",
    "High-efficiency motor controllers",
    "Advanced telemetry systems",
  ],
  members: 10,
  championships: 3,
}

export default function TeamsPage() {
  const [selectedTeam, setSelectedTeam] = useState<"cv" | "ev" | null>(null)

  return (
    <main className="relative min-h-screen pt-20">
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
                Our <span className="text-accent">Teams</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-pretty">
                Zion Racing operates two specialized divisions: CV Team for combustion vehicles and EV Team for electric
                vehicles. Each team brings unique expertise and innovation to the track.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Teams Comparison */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* CV Team Card */}
            <ScrollReveal delay={0.2}>
              <Card
                className={`group cursor-pointer transition-all duration-500 hover:scale-105 border-2 ${
                  selectedTeam === "cv"
                    ? "border-accent shadow-2xl shadow-accent/20"
                    : "border-border hover:border-accent/50"
                }`}
                onClick={() => setSelectedTeam(selectedTeam === "cv" ? null : "cv")}
              >
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20">
                          <Flame className="w-8 h-8 text-orange-500" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          Mechanical
                        </Badge>
                      </div>
                      <h2 className="text-3xl font-bold mb-2">{cvTeam.name}</h2>
                      <p className="text-sm text-muted-foreground">{cvTeam.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">{cvTeam.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-secondary/50 rounded-lg">
                      <div className="text-3xl font-bold text-accent mb-1">{cvTeam.members}</div>
                      <div className="text-xs text-muted-foreground">Team Members</div>
                    </div>
                    <div className="text-center p-4 bg-secondary/50 rounded-lg">
                      <div className="text-3xl font-bold text-accent mb-1">{cvTeam.championships}</div>
                      <div className="text-xs text-muted-foreground">Championships</div>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      selectedTeam === "cv" ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="border-t border-border pt-6 space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <Gauge className="w-5 h-5 text-accent" />
                          Technical Specifications
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          {cvTeam.specs.map((spec, idx) => (
                            <div key={idx} className="bg-secondary/30 p-3 rounded-lg">
                              <div className="text-xs text-muted-foreground mb-1">{spec.label}</div>
                              <div className="font-semibold">{spec.value}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <Wrench className="w-5 h-5 text-accent" />
                          Key Features
                        </h3>
                        <ul className="space-y-2">
                          {cvTeam.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-6">
                    <button className="text-sm text-accent hover:underline">
                      {selectedTeam === "cv" ? "Show Less" : "Learn More →"}
                    </button>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            {/* EV Team Card */}
            <ScrollReveal delay={0.4}>
              <Card
                className={`group cursor-pointer transition-all duration-500 hover:scale-105 border-2 ${
                  selectedTeam === "ev"
                    ? "border-accent shadow-2xl shadow-accent/20"
                    : "border-border hover:border-accent/50"
                }`}
                onClick={() => setSelectedTeam(selectedTeam === "ev" ? null : "ev")}
              >
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                          <Zap className="w-8 h-8 text-blue-500" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          Electrical
                        </Badge>
                      </div>
                      <h2 className="text-3xl font-bold mb-2">{evTeam.name}</h2>
                      <p className="text-sm text-muted-foreground">{evTeam.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">{evTeam.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-secondary/50 rounded-lg">
                      <div className="text-3xl font-bold text-accent mb-1">{evTeam.members}</div>
                      <div className="text-xs text-muted-foreground">Team Members</div>
                    </div>
                    <div className="text-center p-4 bg-secondary/50 rounded-lg">
                      <div className="text-3xl font-bold text-accent mb-1">{evTeam.championships}</div>
                      <div className="text-xs text-muted-foreground">Championships</div>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      selectedTeam === "ev" ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="border-t border-border pt-6 space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <Battery className="w-5 h-5 text-accent" />
                          Technical Specifications
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          {evTeam.specs.map((spec, idx) => (
                            <div key={idx} className="bg-secondary/30 p-3 rounded-lg">
                              <div className="text-xs text-muted-foreground mb-1">{spec.label}</div>
                              <div className="font-semibold">{spec.value}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                          <CircuitBoard className="w-5 h-5 text-accent" />
                          Key Features
                        </h3>
                        <ul className="space-y-2">
                          {evTeam.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-6">
                    <button className="text-sm text-accent hover:underline">
                      {selectedTeam === "ev" ? "Show Less" : "Learn More →"}
                    </button>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Stronger <span className="text-accent">Together</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                While our CV and EV teams compete in different categories, they share knowledge, resources, and
                innovation. This collaboration drives both divisions forward, making Zion Racing a leader in both
                traditional and electric kart racing.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-secondary/50 backdrop-blur-sm px-6 py-4 rounded-lg border border-border">
                  <div className="text-3xl font-bold text-accent mb-1">22</div>
                  <div className="text-sm text-muted-foreground">Total Members</div>
                </div>
                <div className="bg-secondary/50 backdrop-blur-sm px-6 py-4 rounded-lg border border-border">
                  <div className="text-3xl font-bold text-accent mb-1">8</div>
                  <div className="text-sm text-muted-foreground">Total Championships</div>
                </div>
                <div className="bg-secondary/50 backdrop-blur-sm px-6 py-4 rounded-lg border border-border">
                  <div className="text-3xl font-bold text-accent mb-1">4</div>
                  <div className="text-sm text-muted-foreground">Active Karts</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
