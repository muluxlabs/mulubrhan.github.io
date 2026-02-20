"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Briefcase, GraduationCap, Award, ExternalLink, TrendingUp, Code } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    type: "work",
    icon: TrendingUp,
    title: "Business Development Manager",
    company: "Bloomfield Innovations || UniRP",
    period: "Apr 2025 - Present",
    description:
      "Leading business development initiatives for ERP implementation solutions. Driving B2B digital transformation strategies for educational institutions across multiple regions.",
    skills: ["ERP Systems", "B2B Sales", "Digital Transformation", "Client Relations"],
  },
  {
    type: "work",
    icon: Code,
    title: "Web Developer",
    company: "Oasis Infobyte || InternSavy || InternPe",
    period: "May 2023 - Aug 2023 (4 months)",
    description:
      "Collaborated across multiple teams to build and maintain web applications. Created RESTful APIs with Node.js, implemented frontend frameworks (React, Angular), and delivered responsive, mobile-optimized interfaces.",
    skills: ["React", "Angular", "Node.js", "REST APIs", "Responsive Design"],
  },
  {
    type: "work",
    icon: Briefcase,
    title: "Python Developer",
    company: "CodeClause",
    period: "Jul 2023 - Jan 2024 (7 months)",
    description:
      "Developed Python-based solutions and automation tools for clients in the IT consulting space. Built data processing pipelines and scalable backend services.",
    skills: ["Python", "Automation", "Data Processing", "Backend Services"],
  },
  {
    type: "education",
    icon: GraduationCap,
    title: "B.Tech in Computer Science",
    company: "Marwadi University, Rajkot, Gujarat",
    period: "2021 - 2025",
    description:
      "Graduated with 8.69 CGPA. Active in extracurricular activities including representing the university in All Indian Universities (AIU) table tennis tournaments. SII Scholar recipient.",
    skills: ["Computer Science", "Table Tennis Champion", "SII Scholar"],
  },
]

const certifications = [
  {
    name: "ALX Software Engineering (Back End Specialization)",
    url: "https://drive.google.com/file/d/1BVOzb_aSfIm0yKfBxxS_519TjaJxH2TI/view?pli=1",
  },
  {
    name: "Responsive Web Design - freeCodeCamp",
    url: "https://www.freecodecamp.org/certification/mulubrhan/responsive-web-design",
  },
  {
    name: "Python Data Structures - Coursera",
    url: "https://www.coursera.org/account/accomplishments/certificate/49R8P5B2CF35",
  },
  {
    name: "Programming for Everybody (Python) - Coursera",
    url: "https://www.coursera.org/account/accomplishments/certificate/PFRN8ZBZARWR",
  },
  {
    name: "Hackathon Winner - Marwadi University",
    url: "https://drive.google.com/file/d/1FjQI0X22Hb4nYxQ9VVa9OCUUgGLPGJ4N/view",
  },
  {
    name: "Leaders of Tomorrow Digital Exchange Program",
    url: "https://drive.google.com/file/d/1djAi9agVLZIPe3C18fE_VfGeX_Y0e9-J/view",
  },
  {
    name: "Certificate of Appreciation",
    url: "https://drive.google.com/file/d/1EwWdnKpNY_ZbbJqvAMd_Otd4qTpXS2EL/view",
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const certsRef = useRef<HTMLDivElement>(null)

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
        ".timeline-item",
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: { trigger: timelineRef.current, start: "top 80%" },
        },
      )

      gsap.fromTo(
        ".cert-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          scrollTrigger: { trigger: certsRef.current, start: "top 85%" },
        },
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 ref={titleRef} className="text-4xl md:text-5xl font-light text-center mb-16">
          Experience & <span className="text-blue-400">Education</span>
        </h2>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon
              return (
                <div key={index} className="timeline-item relative flex gap-6 md:gap-10">
                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                    <Icon
                      className={`w-6 h-6 ${exp.type === "education" ? "text-cyan-400" : "text-blue-400"}`}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-blue-500/40 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3 className="text-lg font-semibold text-slate-100">{exp.title}</h3>
                      <span className="text-sm text-blue-400 whitespace-nowrap">{exp.period}</span>
                    </div>
                    {/* Company names with || separator styled */}
                    <p className="text-sm mb-3">
                      {exp.company.split(" || ").map((name, i, arr) => (
                        <span key={i}>
                          <span className="text-blue-300/80">{name}</span>
                          {i < arr.length - 1 && (
                            <span className="text-slate-600 mx-2">{"||"}</span>
                          )}
                        </span>
                      ))}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-xs bg-slate-800 text-slate-300 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Certifications */}
        <div ref={certsRef} className="mt-20">
          <h3 className="text-2xl font-light text-center mb-8">
            <Award className="w-6 h-6 text-cyan-400 inline-block mr-2 -mt-1" />
            Certifications & <span className="text-cyan-400">Achievements</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <a
                key={index}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-item inline-flex items-center gap-2 px-4 py-2 text-sm bg-slate-900/60 backdrop-blur-sm border border-slate-700 text-slate-300 rounded-full hover:border-cyan-500/50 hover:text-cyan-300 hover:bg-slate-800/60 transition-all duration-300 cursor-pointer"
              >
                {cert.name}
                <ExternalLink className="w-3.5 h-3.5 opacity-50" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
