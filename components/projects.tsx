"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const linkedIn = "https://www.linkedin.com/in/mulubrhan-legesse/"

  const projects = [
    {
      id: 1,
      title: "AI-Driven Portfolio Builder",
      description:
        "A tool for students and professionals to automatically generate optimized resumes and portfolios using AI, based on career goals, skills, and experiences. Combines web design with machine learning for personalized career support.",
      image: "/images/project-ai-portfolio.jpg",
      tech: ["Python", "Machine Learning", "React", "AI"],
      color: "from-blue-500 to-cyan-500",
      github: "https://github.com/muluxlabs/AI-Driven-Portfolio-Builder",
    },
    {
      id: 2,
      title: "Medical Image Analysis",
      description:
        "Deep learning-based abnormality detection system for X-rays and MRIs. Utilizes object detection to locate and classify abnormal areas, providing real-time recommendations for diagnosis to assist healthcare professionals.",
      image: "/images/project-medical-ai.jpg",
      tech: ["Python", "Deep Learning", "TensorFlow", "Medical AI"],
      color: "from-teal-500 to-blue-500",
      github: "https://github.com/muluxlabs/Medical-Image-Analysis",
    },
    {
      id: 3,
      title: "Alumni Network App",
      description:
        "Professional networking web application for alumni to connect, share career opportunities, and maintain university relationships. Features user profiles, connection requests, and a real-time messaging system.",
      image: "/images/project-2.png",
      tech: ["React", "Node.js", "REST API", "MongoDB"],
      color: "from-teal-500 to-cyan-500",
      github: "https://github.com/muluxlabs",
    },
    {
      id: 4,
      title: "Global Education Pathways",
      description:
        "A platform connecting students with study-abroad education opportunities worldwide. Browse universities, compare programs, access scholarship information, and receive guidance on international admission processes.",
      image: "/images/project-education.jpg",
      tech: ["React", "Next.js", "Node.js", "REST API"],
      color: "from-blue-500 to-teal-500",
      github: "https://github.com/muluxlabs/Global-Education-Pathways",
      live: "https://global-education-pathways-6v25kcj5f.vercel.app/",
    },
    {
      id: 5,
      title: "BestWatch",
      description:
        "A movie streaming platform where users can browse a curated list of movies, rate films, add to favorites, and watch. Built with Python/Flask backend. Supports Chromium browsers, smartphones, and all major desktop operating systems.",
      image: "/images/project-bestwatch.jpg",
      tech: ["Python", "Flask", "REST API", "JavaScript"],
      color: "from-slate-500 to-blue-500",
      github: "https://github.com/muluxlabs/BestWatch",
    },
    {
      id: 6,
      title: "Voice Change Store & Stream",
      description:
        "Audio storage and streaming platform with a built-in voice modulator. Users can alter their voice in real-time with various effects, record, store, and stream audio content.",
      image: "/images/project-voice-stream.jpg",
      tech: ["JavaScript", "Web Audio API", "Node.js", "Streaming"],
      color: "from-cyan-500 to-blue-500",
      github: "https://github.com/muluxlabs/voice-change-store-stream",
    },
    {
      id: 7,
      title: "AirBnB Clone",
      description:
        "Full-stack accommodation booking platform replicating core AirBnB functionality with property listings, search filters, and user authentication.",
      image: "/images/project-1.png",
      tech: ["HTML", "CSS", "JavaScript"],
      color: "from-blue-500 to-cyan-500",
      github: "https://github.com/muluxlabs",
    },
    {
      id: 8,
      title: "Weather App",
      description:
        "Real-time weather application with location-based forecasts, dynamic UI updates, and integration with weather APIs for accurate global coverage.",
      image: "/images/project-3.png",
      tech: ["JavaScript", "API", "CSS"],
      color: "from-cyan-500 to-blue-500",
      github: "https://github.com/muluxlabs",
    },
    {
      id: 9,
      title: "Virtual Piano",
      description:
        "Interactive browser-based piano with keyboard mapping, audio playback, and visual key animations for an immersive musical experience.",
      image: "/images/project-6.png",
      tech: ["JavaScript", "Web Audio", "CSS"],
      color: "from-blue-500 to-teal-500",
      github: "https://github.com/muluxlabs",
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: { trigger: titleRef.current, start: "top 80%" },
        },
      )

      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          scrollTrigger: { trigger: containerRef.current, start: "top 85%" },
        },
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 ref={titleRef} className="text-4xl md:text-5xl font-light text-center mb-4">
          Featured <span className="text-blue-400">Projects</span>
        </h2>
        <p className="text-slate-500 text-center mb-16 text-sm max-w-xl mx-auto">
          From AI-powered tools to full-stack platforms -- here is a selection of projects that showcase my range across
          frontend, backend, and machine learning.
        </p>

        <div ref={containerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card group relative p-6 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-blue-500/50 transition-all duration-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col"
            >
              {/* Project Image */}
              <div className="relative h-48 mb-6 rounded-xl overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                />
              </div>

              {/* Project Info */}
              <div className="space-y-4 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs bg-slate-800 text-slate-300 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={project.live || linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-slate-700 hover:border-blue-500 hover:bg-blue-500/10 bg-transparent text-slate-300"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-slate-700 hover:border-blue-500 hover:bg-blue-500/10 bg-transparent text-slate-300"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </Button>
                  </a>
                </div>
              </div>

              {/* Glow effect */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
