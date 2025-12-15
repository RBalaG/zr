"use client"

import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    // Create floating particles
    const particleCount = 20
    const particles: HTMLDivElement[] = []

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div")
      particle.className = "particle"

      // Alternate between green and red particles
      const isGreen = i % 2 === 0
      const color = isGreen ? "rgba(4, 75, 33, 0.3)" : "rgba(179, 1, 1, 0.3)"

      const size = Math.random() * 100 + 50
      particle.style.width = `${size}px`
      particle.style.height = `${size}px`
      particle.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`
      particle.style.left = `${Math.random() * 100}%`
      particle.style.top = `${Math.random() * 100}%`
      particle.style.animationDelay = `${Math.random() * 15}s`
      particle.style.animationDuration = `${15 + Math.random() * 10}s`

      canvasRef.current.appendChild(particle)
      particles.push(particle)
    }

    return () => {
      particles.forEach((particle) => particle.remove())
    }
  }, [])

  return <div className="animated-background" ref={canvasRef} aria-hidden="true" />
}
