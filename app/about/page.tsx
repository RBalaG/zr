import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedBackground } from "@/components/animated-background"
import { Target, Users, Lightbulb, Award, Heart, Rocket } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for perfection in every aspect of racing, from engineering to execution.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description: "Success on the track comes from seamless collaboration and mutual support.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly push boundaries with creative solutions and cutting-edge technology.",
  },
  {
    icon: Award,
    title: "Integrity",
    description: "We compete with honor, respect, and adherence to the highest ethical standards.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our love for racing drives us to give our best effort in every competition.",
  },
  {
    icon: Rocket,
    title: "Ambition",
    description: "We set bold goals and work tirelessly to achieve championship-level performance.",
  },
]

const milestones = [
  {
    year: "2016",
    title: "Team Founded",
    description: "A group of engineering students came together with a shared passion for motorsports.",
  },
  {
    year: "2017",
    title: "First Competition",
    description: "Competed in our first collegiate karting event, finishing in top 10.",
  },
  {
    year: "2019",
    title: "State Champions",
    description: "Won our first state championship with a dominant season performance.",
  },
  {
    year: "2022",
    title: "National Recognition",
    description: "Placed in top 3 at National Collegiate Karting Championship.",
  },
  {
    year: "2024",
    title: "Championship Victory",
    description: "Achieved our dream of winning the National Collegiate Karting Championship.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.03_285)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.03_285)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#044b21]/10 rounded-full blur-3xl animate-pulse" />

        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto space-y-6">
              <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-semibold tracking-wide">
                OUR STORY
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                About <span className="text-accent">Zion Racing</span>
              </h1>
              <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                From humble beginnings to championship glory, our journey is defined by passion, innovation, and
                teamwork
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="p-12 bg-card border border-border rounded-3xl space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
                  Our <span className="text-accent">Mission</span>
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed text-center">
                  Zion Racing is dedicated to fostering excellence in collegiate motorsports through innovative
                  engineering, competitive racing, and team development. We provide students with hands-on experience in
                  vehicle design, fabrication, and race strategy while competing at the highest levels of karting.
                </p>
                <p className="text-xl text-muted-foreground leading-relaxed text-center">
                  Our team serves as a bridge between classroom learning and real-world engineering challenges,
                  preparing the next generation of automotive engineers and racing professionals.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Our <span className="text-accent">Values</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 100}>
                <div className="group p-8 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-500 hover:scale-105">
                  <div className="w-16 h-16 flex items-center justify-center bg-accent/10 rounded-2xl mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                    <value.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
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
              Our <span className="text-accent">Journey</span>
            </h2>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/20" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <ScrollReveal key={milestone.year} delay={index * 100}>
                  <div className="relative flex items-center">
                    {/* Timeline Dot */}
                    <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-[7px] ring-4 ring-background" />

                    {/* Content */}
                    <div
                      className={`w-full md:w-[calc(50%-3rem)] ml-16 md:ml-0 ${
                        index % 2 === 0 ? "md:mr-auto md:pr-16" : "md:ml-auto md:pl-16"
                      }`}
                    >
                      <div className="p-6 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-300 hover:scale-105">
                        <div className="text-3xl font-bold text-accent mb-2">{milestone.year}</div>
                        <h3 className="text-2xl font-bold mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6 p-12 bg-card border border-accent/30 rounded-3xl">
              <Rocket className="w-16 h-16 text-accent mx-auto" />
              <h2 className="text-4xl md:text-5xl font-bold text-balance">
                Ready to <span className="text-accent">Race With Us?</span>
              </h2>
              <p className="text-xl text-muted-foreground text-balance leading-relaxed">
                Whether you're an engineer, driver, or racing enthusiast, there's a place for you on our team. Join us
                in our pursuit of excellence and be part of our championship legacy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <a
                  href="mailto:info@zionracing.edu"
                  className="px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  Contact Us
                </a>
                <a
                  href="/our-team"
                  className="px-8 py-4 bg-secondary hover:bg-secondary/80 text-foreground border border-border rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  Meet the Team
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
