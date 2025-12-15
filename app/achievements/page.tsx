import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedBackground } from "@/components/animated-background"
import { Trophy, Medal, Award, Calendar, MapPin } from "lucide-react"

const achievements = [
  {
    year: "2024",
    title: "National Collegiate Karting Championship",
    position: "1st Place",
    location: "Indianapolis Motor Speedway, IN",
    description: "Dominated the season with consistent podium finishes and record-breaking lap times.",
    image: "/championship-trophy-2024.jpg",
    highlight: true,
  },
  {
    year: "2024",
    title: "Regional Engineering Excellence Award",
    position: "Winner",
    location: "State Engineering Conference",
    description: "Recognized for innovative chassis design and aerodynamic improvements.",
    image: "/engineering-award-2024.jpg",
  },
  {
    year: "2023",
    title: "East Coast Karting Series",
    position: "2nd Place",
    location: "Multiple Venues, East Coast",
    description: "Strong performance throughout the series with 8 podium finishes.",
    image: "/east-coast-series-2023.jpg",
  },
  {
    year: "2023",
    title: "Fastest Lap Competition",
    position: "1st Place",
    location: "Daytona International Speedway, FL",
    description: "Set new track record with a lap time of 42.3 seconds.",
    image: "/fastest-lap-2023.jpg",
    highlight: true,
  },
  {
    year: "2023",
    title: "Team Spirit Award",
    position: "Winner",
    location: "National Collegiate Championship",
    description: "Awarded for outstanding teamwork and sportsmanship.",
    image: "/team-spirit-2023.jpg",
  },
  {
    year: "2022",
    title: "Rookie of the Year",
    position: "Winner",
    location: "Midwest Racing League",
    description: "Exceptional debut season with multiple race wins.",
    image: "/rookie-year-2022.jpg",
  },
  {
    year: "2022",
    title: "State Championship",
    position: "1st Place",
    location: "State Karting Association",
    description: "Undefeated season with 12 consecutive wins.",
    image: "/state-championship-2022.jpg",
    highlight: true,
  },
  {
    year: "2022",
    title: "Innovation in Motorsports Award",
    position: "Winner",
    location: "College Engineering Expo",
    description: "Recognized for pioneering telemetry system integration.",
    image: "/innovation-award-2022.jpg",
  },
]

const stats = [
  { icon: Trophy, label: "Championships Won", value: "15" },
  { icon: Medal, label: "Podium Finishes", value: "47" },
  { icon: Award, label: "Awards Received", value: "23" },
  { icon: Calendar, label: "Years Competing", value: "8" },
]

export default function AchievementsPage() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.03_285)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.03_285)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#044b21]/10 rounded-full blur-3xl animate-pulse" />

        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-semibold tracking-wide">
                HALL OF VICTORIES
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                Our <span className="text-accent">Achievements</span>
              </h1>
              <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                A legacy of excellence built through dedication, innovation, and relentless pursuit of victory
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 100}>
                <div className="text-center group hover:scale-110 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/10 rounded-2xl mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                    <stat.icon className="w-10 h-10 text-accent" />
                  </div>
                  <div className="text-5xl font-bold mb-2 text-accent">{stat.value}</div>
                  <div className="text-muted-foreground font-semibold text-sm">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Championship <span className="text-accent">Timeline</span>
            </h2>
          </ScrollReveal>

          <div className="max-w-6xl mx-auto space-y-8">
            {achievements.map((achievement, index) => (
              <ScrollReveal key={`${achievement.title}-${index}`} delay={index * 50}>
                <div
                  className={`group relative flex flex-col md:flex-row gap-6 p-6 bg-card border rounded-2xl transition-all duration-500 hover:scale-[1.02] ${
                    achievement.highlight ? "border-accent/50 bg-accent/5" : "border-border hover:border-accent/30"
                  }`}
                >
                  {/* Year Badge */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 flex items-center justify-center bg-accent/10 rounded-2xl font-bold text-2xl text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                      {achievement.year}
                    </div>
                  </div>

                  {/* Image */}
                  <div className="flex-shrink-0 w-full md:w-48 h-48 rounded-xl overflow-hidden bg-secondary">
                    <img
                      src={achievement.image || "/placeholder.svg"}
                      alt={achievement.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-bold group-hover:text-accent transition-colors duration-300">
                        {achievement.title}
                      </h3>
                      <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-bold">
                        {achievement.position}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span className="text-sm">{achievement.location}</span>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                  </div>

                  {/* Highlight Badge */}
                  {achievement.highlight && (
                    <div className="absolute top-4 right-4">
                      <div className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-bold flex items-center gap-1">
                        <Trophy className="w-3 h-3" />
                        MAJOR WIN
                      </div>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6 p-12 bg-card border border-accent/30 rounded-3xl">
              <Trophy className="w-16 h-16 text-accent mx-auto" />
              <h2 className="text-4xl md:text-5xl font-bold text-balance">
                Join Our <span className="text-accent">Winning Legacy</span>
              </h2>
              <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                Be part of our next championship season and help us write history
              </p>
              <a
                href="/our-team"
                className="inline-block px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Join the Team
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
