import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedBackground } from "@/components/animated-background"
import { Mail, Linkedin, Github } from "lucide-react"

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Team Captain & Lead Driver",
    image: "/racing-driver-portrait-professional.jpg",
    bio: "5-time championship winner with expertise in race strategy and high-speed maneuvers.",
    email: "alex.johnson@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "Sarah Chen",
    role: "Chief Engineer",
    image: "/female-engineer-portrait-professional.jpg",
    bio: "Mechanical engineering expert specializing in aerodynamics and chassis design.",
    email: "sarah.chen@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "Marcus Williams",
    role: "Lead Driver",
    image: "/racing-driver-male-portrait-professional.jpg",
    bio: "Precision driver with exceptional track awareness and competitive record.",
    email: "marcus.williams@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "Emily Rodriguez",
    role: "Electrical Systems Lead",
    image: "/female-electrical-engineer-portrait-professional.jpg",
    bio: "Specializes in telemetry systems, data acquisition, and electronic control units.",
    email: "emily.rodriguez@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "James Park",
    role: "Powertrain Engineer",
    image: "/male-engineer-portrait-professional.jpg",
    bio: "Expert in engine optimization, fuel systems, and performance tuning.",
    email: "james.park@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "Maya Patel",
    role: "Suspension & Handling Specialist",
    image: "/female-engineer-portrait-professional-racing.jpg",
    bio: "Focuses on suspension geometry, tire dynamics, and vehicle handling characteristics.",
    email: "maya.patel@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "David Kim",
    role: "Driver & Test Pilot",
    image: "/asian-male-racing-driver-portrait.jpg",
    bio: "Development driver providing critical feedback for vehicle improvements.",
    email: "david.kim@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "Lisa Anderson",
    role: "Data Analyst",
    image: "/female-data-analyst-portrait-professional.jpg",
    bio: "Analyzes telemetry data and race performance metrics to optimize strategy.",
    email: "lisa.anderson@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
  {
    name: "Ryan Thompson",
    role: "Fabrication Lead",
    image: "/male-fabrication-engineer-portrait.jpg",
    bio: "Manages manufacturing processes and ensures quality in all components.",
    email: "ryan.thompson@zionracing.edu",
    linkedin: "#",
    github: "#",
  },
]

export default function OurTeamPage() {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Header />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.03_285)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.03_285)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

          <div className="container mx-auto px-4 relative z-10">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto space-y-6">
                <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-semibold tracking-wide">
                  MEET THE CHAMPIONS
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                  Our <span className="text-accent">Racing Team</span>
                </h1>
                <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                  A diverse group of engineers, drivers, and strategists united by our passion for racing excellence
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Team Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <ScrollReveal key={member.name} delay={index * 50}>
                  <div className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/50 transition-all duration-500 hover:scale-105">
                    {/* Image Container */}
                    <div className="relative h-80 overflow-hidden bg-secondary">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                      {/* Social Links Overlay */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                        <a
                          href={member.email}
                          className="w-10 h-10 flex items-center justify-center bg-background/90 backdrop-blur-sm rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                        >
                          <Mail className="w-5 h-5" />
                        </a>
                        <a
                          href={member.linkedin}
                          className="w-10 h-10 flex items-center justify-center bg-background/90 backdrop-blur-sm rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a
                          href={member.github}
                          className="w-10 h-10 flex items-center justify-center bg-background/90 backdrop-blur-sm rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <div>
                        <h3 className="text-2xl font-bold group-hover:text-accent transition-colors duration-300">
                          {member.name}
                        </h3>
                        <p className="text-accent text-sm font-semibold tracking-wide">{member.role}</p>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                    </div>

                    {/* Animated Border Effect */}
                    <div className="absolute inset-0 border-2 border-accent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Join Team CTA */}
        <section className="py-20 bg-secondary/50">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center space-y-6 p-12 bg-card border border-border rounded-3xl">
                <h2 className="text-4xl md:text-5xl font-bold text-balance">
                  Want to <span className="text-accent">Join Us?</span>
                </h2>
                <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                  We're always looking for talented individuals passionate about racing and engineering. Whether you're
                  a driver, engineer, or strategist, there's a place for you on our team.
                </p>
                <a
                  href="mailto:zionracing@mountzion.ac.in"
                  className="inline-block px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  Get In Touch
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}
