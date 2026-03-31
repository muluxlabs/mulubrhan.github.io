"use client"

import { useEffect, useRef, useCallback, memo } from "react"
import { gsap } from "gsap"
import { Button } from "@/components/ui/button"
import { Code, ArrowDown } from "lucide-react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
}

// Memoized hero to prevent unnecessary re-renders
const Hero = memo(function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const animFrameRef = useRef<number>(0)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const particlesRef = useRef<Particle[]>([])
  const isVisibleRef = useRef(true)

  const initParticles = useCallback((w: number, h: number) => {
    // Reduced particle count for better performance
    const count = Math.min(Math.floor((w * h) / 20000), 60)
    const particles: Particle[] = []
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 1,
        opacity: Math.random() * 0.4 + 0.2,
      })
    }
    particlesRef.current = particles
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    // Use device pixel ratio for crisp rendering but cap at 2x for performance
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      initParticles(rect.width, rect.height)
    }

    resize()

    // Debounced resize handler
    let resizeTimeout: ReturnType<typeof setTimeout>
    const debouncedResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(resize, 150)
    }
    window.addEventListener("resize", debouncedResize)

    // Throttled mouse handler
    let lastMouseUpdate = 0
    const handleMouse = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastMouseUpdate > 16) {
        mouseRef.current = { x: e.clientX, y: e.clientY }
        lastMouseUpdate = now
      }
    }
    window.addEventListener("mousemove", handleMouse, { passive: true })

    // Visibility API to pause when tab is hidden
    const handleVisibility = () => {
      isVisibleRef.current = document.visibilityState === "visible"
    }
    document.addEventListener("visibilitychange", handleVisibility)

    const draw = () => {
      // Skip rendering when not visible
      if (!isVisibleRef.current) {
        animFrameRef.current = requestAnimationFrame(draw)
        return
      }

      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      const particles = particlesRef.current
      const mouse = mouseRef.current

      ctx.clearRect(0, 0, w, h)

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Mouse repel (simplified)
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const distSq = dx * dx + dy * dy
        if (distSq < 22500) {
          // 150^2
          const dist = Math.sqrt(distSq)
          const force = (150 - dist) / 150
          p.vx += (dx / dist) * force * 0.2
          p.vy += (dy / dist) * force * 0.2
        }

        // Damping
        p.vx *= 0.98
        p.vy *= 0.98

        p.x += p.vx
        p.y += p.vy

        // Wrap edges
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`
        ctx.fill()
      }

      // Draw connections (with distance check optimization)
      const maxDist = 100
      const maxDistSq = maxDist * maxDist
      ctx.lineWidth = 0.5

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distSq = dx * dx + dy * dy

          if (distSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.12
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`
            ctx.stroke()
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", debouncedResize)
      window.removeEventListener("mousemove", handleMouse)
      document.removeEventListener("visibilitychange", handleVisibility)
      cancelAnimationFrame(animFrameRef.current)
      clearTimeout(resizeTimeout)
    }
  }, [initParticles])

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2 })

    tl.fromTo(headlineRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })

    tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.5")

    tl.fromTo(ctaRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" }, "-=0.3")

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Interactive particle canvas background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ambient glow layers (CSS only, no JS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-cyan-500/5 blur-[80px]" />
      </div>

      {/* Radial vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(2,6,23,0.5)_70%)]" />

      {/* Content */}
      <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
        <h1 ref={headlineRef} className="text-5xl md:text-7xl font-light leading-tight opacity-0">
          {"Hi, I'm"}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Mulubrhan</span>
          <br />
          <span className="text-slate-100">Software Engineer</span>
        </h1>

        <p ref={subtitleRef} className="text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed opacity-0">
          Ethiopian-born, India-educated innovator specializing in AI, SaaS, ERP Implementation, and Full-Stack Web
          Development.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
            onClick={() => {
              window.open("https://www.linkedin.com/in/mulubrhan-legesse/", "_blank")
            }}
          >
            Connect with Me
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:border-white/30 px-8 py-4 rounded-full text-lg font-medium shadow-lg transition-all duration-300 hover:scale-105"
            onClick={() => {
              const element = document.getElementById("projects")
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
          >
            <Code className="w-5 h-5 mr-2" />
            Projects
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="pt-8 animate-bounce">
          <ArrowDown className="w-5 h-5 text-slate-400 mx-auto" />
        </div>
      </div>
    </section>
  )
})

export default Hero
