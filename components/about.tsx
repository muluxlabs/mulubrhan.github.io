"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { Code, Palette, Zap, Globe, Database, Smartphone, Brain, Server, Layout } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)

  const skills = [
    { icon: Code, name: "HTML/CSS", color: "text-orange-400" },
    { icon: Zap, name: "JavaScript", color: "text-yellow-400" },
    { icon: Globe, name: "React", color: "text-blue-400" },
    { icon: Server, name: "Node.js", color: "text-green-400" },
    { icon: Brain, name: "Python", color: "text-cyan-400" },
    { icon: Database, name: "REST APIs", color: "text-teal-400" },
    { icon: Layout, name: "Angular", color: "text-red-400" },
    { icon: Smartphone, name: "Responsive", color: "text-slate-400" },
    { icon: Palette, name: "UI/UX", color: "text-blue-300" },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section fade in
      gsap.fromTo(
        sectionRef.current,
        {
          opacity: 0,
          filter: "blur(10px)",
        },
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

      // Image animation
      gsap.fromTo(
        imageRef.current,
        {
          x: -100,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 80%",
          },
        },
      )

      // Content animation
      gsap.fromTo(
        contentRef.current,
        {
          x: 100,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
          },
        },
      )

      // Skills stagger animation
      gsap.fromTo(
        ".skill-icon",
        {
          opacity: 0,
          scale: 0.5,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 80%",
          },
        },
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="relative">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-xl opacity-30"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-blue-500/30 hover:scale-105 hover:rotate-3 transition-all duration-500">
                <Image src="/images/profile.jpg" alt="Profile" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                About <span className="text-blue-400">Me</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                I'm Mulubrhan Legesse, an Ethiopian-born, India-educated software engineer with a passion for building
                innovative digital solutions. I hold a B.Tech from Marwadi University (8.69 CGPA) and specialize in
                full-stack web development, Python programming, and enterprise software.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                With experience spanning web development internships, Python development, and business development in
                ERP systems, I bring a unique blend of technical expertise and business acumen to every project.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                Beyond code, I'm an AIU table tennis champion and SII Scholar, bringing the same competitive drive and
                discipline to my professional endeavors. I'm passionate about EdTech, B2B digital transformation, and
                career coaching.
              </p>
            </div>

            {/* Skills Grid */}
            <div ref={skillsRef} className="grid grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="skill-icon group p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-blue-500/50 transition-all duration-300 hover:scale-105"
                >
                  <skill.icon
                    className={`w-8 h-8 ${skill.color} mb-2 group-hover:scale-110 transition-transform duration-300`}
                  />
                  <p className="text-sm text-slate-300">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
