import { motion } from 'framer-motion'
import { MapPin, Mail, GraduationCap, Cpu, Code } from 'lucide-react'
import { personal } from '../data/personal'

const focusAreas = [
  'Machine Learning', 'NLP', 'Generative AI', 'Agentic AI',
  'RAG Pipelines', 'LLM Engineering', 'MERN Stack',
  'REST APIs', 'Workflow Automation', 'Problem Solving',
]

export default function About() {
  return (
    <section
      id="about"
      className="section-padding bg-[#000000]"
      aria-label="About section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">// about</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">About Me</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-y-12 gap-x-6 items-start">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0 space-y-6"
          >
            <p className="text-[#cbd5e1] text-base sm:text-lg leading-relaxed">
              I&apos;m a final-year <span className="text-[#cbd5e1] font-medium">B.Tech Information Technology</span> student at Vignan&apos;s Lara Institute of Technology &amp; Science, specializing in AI/ML engineering with strong full-stack development capabilities.
            </p>
            <p className="text-[#cbd5e1] text-base sm:text-lg leading-relaxed">
              My work spans the complete AI engineering stack — from training and evaluating machine learning models, building NLP pipelines, and engineering LLM-powered RAG systems, to designing and deploying Agentic AI workflows across real enterprise environments.
            </p>
            <p className="text-[#cbd5e1] text-base sm:text-lg leading-relaxed">
              On the software side, I build full-stack products with the MERN stack — handling everything from React frontends to Express REST APIs and MongoDB data layers — and have practical experience integrating AI APIs into real applications.
            </p>

            {/* Focus areas */}
            <div>
              <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-3">Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 text-xs font-medium text-[#cbd5e1] border border-[rgba(37,99,235,0.2)] bg-[rgba(37,99,235,0.05)] rounded-full hover:border-[#2563EB]/40 hover:text-[#2563EB] transition-all cursor-default"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Profile card */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="min-w-0"
          >
            <div className="relative rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 shadow-sm min-h-[360px] flex flex-col">
              {/* Top glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[#2563EB]/40 to-transparent" />

              {/* Avatar */}
              <div className="flex justify-center mb-5">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">CC</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#10b981] border-2 border-white" title="Available for opportunities" />
                </div>
              </div>

              {/* Name + title */}
              <div className="text-center mb-5">
                <h3 className="text-[#FFFFFF] font-bold text-lg">{personal.name}</h3>
                <p className="text-[#cbd5e1] text-sm mt-0.5">AI/ML Engineer · Full-Stack Developer</p>
              </div>

              {/* Info items */}
              <div className="space-y-3 border-t border-[rgba(255,255,255,0.1)] pt-5">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap size={14} className="text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-[#cbd5e1] text-xs font-medium">B.Tech Information Technology</p>
                    <p className="text-[#94a3b8] text-xs">Vignan&apos;s LITS · 2023–2027</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                    <Cpu size={14} className="text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-[#cbd5e1] text-xs font-medium">CGPA: 8.35 / 10</p>
                    <p className="text-[#94a3b8] text-xs">Current Academic Standing</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={14} className="text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-[#cbd5e1] text-xs font-medium">{personal.location}</p>
                    <p className="text-[#94a3b8] text-xs">Open to remote opportunities</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={14} className="text-[#2563EB]" />
                  </div>
                  <div>
                    <a href={`mailto:${personal.email}`} className="text-[#cbd5e1] text-xs font-medium hover:text-[#2563EB] transition-colors">
                      {personal.email}
                    </a>
                    <p className="text-[#94a3b8] text-xs">Response within 24h</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                    <Code size={14} className="text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-[#cbd5e1] text-xs font-medium">300+ LeetCode</p>
                    <p className="text-[#94a3b8] text-xs">Competitive Programming</p>
                  </div>
                </div>
              </div>

              {/* Status badge */}
              <div className="mt-5 px-3 py-2 bg-[#10b981]/10 border border-[#10b981]/20 rounded-lg flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                <span className="text-[#10b981] text-xs font-medium">Available for internships &amp; roles</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
