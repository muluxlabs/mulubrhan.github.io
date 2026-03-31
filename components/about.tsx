"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import {
  Code,
  Zap,
  Globe,
  Database,
  Brain,
  Server,
  Layout,
  Smartphone,
  Palette,
  MessageSquare,
  TrendingUp,
  Users,
  Briefcase,
  ShieldCheck,
} from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { icon: Code, name: "HTML / CSS / SASS", color: "text-orange-400" },
      { icon: Zap, name: "JavaScript / TypeScript", color: "text-yellow-400" },
      { icon: Globe, name: "React", color: "text-blue-400" },
      { icon: Layout, name: "Angular", color: "text-red-400" },
      { icon: Server, name: "Next.js", color: "text-slate-300" },
      { icon: Smartphone, name: "Responsive Design", color: "text-teal-400" },
      { icon: Palette, name: "Tailwind CSS / Bootstrap", color: "text-cyan-400" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { icon: Server, name: "Node.js / Express", color: "text-green-400" },
      { icon: Brain, name: "Python / Flask", color: "text-cyan-400" },
      { icon: ShieldCheck, name: ".NET / C#", color: "text-blue-300" },
      { icon: Database, name: "REST API Design", color: "text-teal-400" },
      { icon: Database, name: "PostgreSQL / MySQL", color: "text-blue-400" },
      { icon: Database, name: "MongoDB / Firebase", color: "text-green-300" },
      { icon: Zap, name: "GraphQL", color: "text-pink-400" },
    ],
  },
  {
    id: "business",
    label: "Business",
    skills: [
      { icon: TrendingUp, name: "B2B Sales & Strategy", color: "text-emerald-400" },
      { icon: MessageSquare, name: "Client Communication", color: "text-blue-400" },
      { icon: Briefcase, name: "ERP Implementation", color: "text-amber-400" },
      { icon: Users, name: "Team Leadership", color: "text-cyan-400" },
      { icon: Globe, name: "Digital Transformation", color: "text-teal-400" },
      { icon: Brain, name: "Career Coaching & EdTech", color: "text-blue-300" },
    ],
  },
]

const clients = [
  {
    name: "Bloomfield Innovations",
    description: "ERP Implementation & Digital Transformation Partner",
  },
  {
    name: "Yichalal.ai",
    description: "AI-Powered Platform Solutions",
  },
  {
    name: "& More",
    description: "Open to new partnerships and collaborations",
  },
]

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const clientsRef = useRef<HTMLDivElement>(null)
  const [activeCategory, setActiveCategory] = useState("business")
  const [userInteracted, setUserInteracted] = useState(false)
  const skillsSectionInView = useRef(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, filter: "blur(10px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      gsap.fromTo(
        imageRef.current,
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: { trigger: imageRef.current, start: "top 80%" },
        },
      )

      gsap.fromTo(
        contentRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: { trigger: contentRef.current, start: "top 80%" },
        },
      )

      gsap.fromTo(
        ".client-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: { trigger: clientsRef.current, start: "top 85%" },
        },
      )
    })

    return () => ctx.revert()
  }, [])

  // Auto-rotate skill tabs when the section is in view and user hasn't clicked
  useEffect(() => {
    const order = ["business", "frontend", "backend"]
    let interval: ReturnType<typeof setInterval> | null = null

    const trigger = ScrollTrigger.create({
      trigger: skillsRef.current,
      start: "top 80%",
      end: "bottom 20%",
      onEnter: () => {
        skillsSectionInView.current = true
      },
      onLeave: () => {
        skillsSectionInView.current = false
      },
      onEnterBack: () => {
        skillsSectionInView.current = true
      },
      onLeaveBack: () => {
        skillsSectionInView.current = false
      },
    })

    interval = setInterval(() => {
      if (skillsSectionInView.current && !userInteracted) {
        setActiveCategory((prev) => {
          const idx = order.indexOf(prev)
          return order[(idx + 1) % order.length]
        })
      }
    }, 3000)

    return () => {
      trigger.kill()
      if (interval) clearInterval(interval)
    }
  }, [userInteracted])

  // Animate skills when category changes
  useEffect(() => {
    gsap.fromTo(
      ".skill-icon",
      { opacity: 0, scale: 0.5, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.05 },
    )
  }, [activeCategory])

  const activeSkills = skillCategories.find((c) => c.id === activeCategory)?.skills ?? []

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top: Photo + Bio */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="relative">
            <div className="relative w-80 h-96 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-xl opacity-25" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-blue-500/30 hover:scale-[1.03] transition-all duration-500">
                <Image
                  src="/images/profile.jpg"
                  alt="Mulubrhan Legesse"
                  fill
                  sizes="320px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-light">
              About <span className="text-blue-400">Me</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              {"I'm Mulubrhan Legesse, an Ethiopian-born, India-educated software engineer with a passion for building innovative digital solutions. I hold a B.Tech from Marwadi University (8.69 CGPA) and specialize in full-stack web development, Python programming, and enterprise software."}
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              With experience spanning web development, Python development, and business development in ERP systems, I
              bring a unique blend of technical expertise and business acumen. Whether you need a responsive website, a
              scalable API, a .NET enterprise solution, or strategic B2B consulting -- I can fit.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              {"Beyond code, I'm an AIU table tennis champion and SII Scholar. I'm passionate about EdTech, B2B digital transformation, and career coaching, bringing the same competitive drive and discipline to every engagement."}
            </p>
          </div>
        </div>

        {/* Skills Section with Category Nav */}
        <div ref={skillsRef} className="mt-24">
          <h3 className="text-3xl font-light text-center mb-3">
            Skills & <span className="text-blue-400">Expertise</span>
          </h3>
          <p className="text-slate-500 text-center mb-8 text-sm">
            Full-stack engineering paired with sharp business instincts
          </p>

          {/* Category Tabs */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setUserInteracted(true)
                  setActiveCategory(cat.id)
                  // Resume auto-rotation after 10s of inactivity
                  setTimeout(() => setUserInteracted(false), 10000)
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25"
                    : "bg-slate-900/60 text-slate-400 border border-slate-700 hover:border-blue-500/50 hover:text-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {activeSkills.map((skill) => (
              <div
                key={skill.name}
                className="skill-icon group p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <skill.icon
                  className={`w-7 h-7 ${skill.color} mb-2 group-hover:scale-110 transition-transform duration-300`}
                />
                <p className="text-sm text-slate-300 font-medium">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Clients Section */}
        <div ref={clientsRef} className="mt-24">
          <h3 className="text-3xl font-light text-center mb-3">
            Trusted <span className="text-cyan-400">Clients</span>
          </h3>
          <p className="text-slate-500 text-center mb-10 text-sm">
            Companies and projects I have contributed to
          </p>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {clients.map((client, idx) => (
              <div
                key={idx}
                className="client-card p-6 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 text-center hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <h4 className="text-lg font-semibold text-slate-100 mb-2">{client.name}</h4>
                <p className="text-slate-400 text-sm">{client.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
