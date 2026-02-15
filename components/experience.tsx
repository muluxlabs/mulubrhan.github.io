"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Briefcase, GraduationCap, Award } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    type: "work",
    title: "Business Development Manager",
    company: "Bloomfield Innovations | UniRP",
    period: "Apr 2025 - Present",
    description:
      "Leading business development initiatives for ERP implementation solutions. Driving B2B digital transformation strategies for educational institutions across multiple regions.",
    skills: ["ERP Systems", "B2B Sales", "Digital Transformation"],
  },
  {
    type: "work",
    title: "Python Developer",
    company: "CodeClause",
    period: "Jul 2023 - Jan 2024",
    description:
      "Developed Python-based solutions and applications for clients in the IT consulting space. Built automation tools and data processing pipelines.",
    skills: ["Python", "Automation", "Data Processing"],
  },
  {
    type: "work",
    title: "Web Developer",
    company: "Oasis Infobyte",
    period: "Jun 2023 - Aug 2023",
    description:
      "Collaborated within a team to develop and maintain web applications. Built responsive interfaces and implemented modern frontend frameworks.",
    skills: ["React", "JavaScript", "Responsive Design"],
  },
  {
    type: "work",
    title: "Junior Web Developer",
    company: "InternSavy",
    period: "Jun 2023 - Jul 2023",
    description:
      "Assisted in development and maintenance of company websites. Performed testing and troubleshooting for optimal performance. Contributed to responsive design implementation.",
    skills: ["HTML/CSS", "Testing", "Mobile Optimization"],
  },
  {
    type: "work",
    title: "Web Developer Intern",
    company: "InternPe",
    period: "May 2023 - Jun 2023",
    description:
      "Created RESTful APIs and integrated them with back-end systems using Node.js. Implemented front-end frameworks including React and Angular for enhanced user interfaces.",
    skills: ["Node.js", "REST APIs", "Angular"],
  },
  {
    type: "education",
    title: "B.Tech in Computer Science",
    company: "Marwadi University, Rajkot, Gujarat",
    period: "2021 - 2025",
    description:
      "Graduated with 8.69 CGPA. Active in extracurricular activities including representing the university in All Indian Universities (AIU) table tennis tournaments.",
    skills: ["Computer Science", "Table Tennis Champion", "SII Scholar"],
  },
]

const certifications = [
  "ALX Software Engineering (Back End Specialization)",
  "Responsive Web Design - freeCodeCamp",
  "Python Data Structures - Coursera",
  "Programming for Everybody (Python) - Coursera",
  "Hackathon Winner - Marwadi University",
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
            {experiences.map((exp, index) => (
              <div key={index} className="timeline-item relative flex gap-6 md:gap-10">
                {/* Icon */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                  {exp.type === "education" ? (
                    <GraduationCap className="w-6 h-6 text-cyan-400" />
                  ) : (
                    <Briefcase className="w-6 h-6 text-blue-400" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-6 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-blue-500/40 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <h3 className="text-lg font-semibold text-slate-100">{exp.title}</h3>
                    <span className="text-sm text-blue-400 whitespace-nowrap">{exp.period}</span>
                  </div>
                  <p className="text-blue-300/80 text-sm mb-3">{exp.company}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 text-xs bg-slate-800 text-slate-300 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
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
              <span
                key={index}
                className="cert-item px-4 py-2 text-sm bg-slate-900/60 backdrop-blur-sm border border-slate-700 text-slate-300 rounded-full hover:border-cyan-500/50 hover:text-cyan-300 transition-all duration-300"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
