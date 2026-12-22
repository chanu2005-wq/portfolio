import { motion } from 'framer-motion'
import { Briefcase, Calendar, ExternalLink } from 'lucide-react'
import { experiences } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-[#000000] scroll-mt-16 pb-24" aria-label="Experience section">
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1160px] mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">// experience</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">Work Experience</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#2563EB]/40 via-[rgba(37,99,235,0.15)] to-transparent" aria-hidden="true" />

          <div className="space-y-10 pl-12 sm:pl-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="min-w-0 relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[42px] sm:-left-[54px] top-5 w-4 h-4 rounded-full border-2 border-[#2563EB] bg-[#000000] flex items-center justify-center" aria-hidden="true">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 sm:p-7 hover:border-[#2563EB]/40 transition-all duration-300 group shadow-sm">
                  {/* Top row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-7 h-7 rounded-md bg-[#2563EB]/10 flex items-center justify-center">
                          <Briefcase size={14} className="text-[#2563EB]" />
                        </div>
                        <h3 className="text-[#FFFFFF] font-bold text-lg">{exp.role}</h3>
                      </div>
                      <p className="text-[#2563EB] font-medium text-sm">{exp.company}</p>
                      <p className="text-[#94a3b8] text-xs mt-0.5">{exp.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[rgba(37,99,235,0.2)] bg-[#2563EB]/5 shrink-0">
                      <Calendar size={12} className="text-[#64748B]" />
                      <span className="text-[#94a3b8] text-xs font-mono">{exp.period}</span>
                    </div>
                  </div>

                  {/* Metrics row */}
                  <div className="flex flex-wrap gap-3 mb-5 pb-5 border-b border-[rgba(255,255,255,0.1)]">
                    {exp.metrics.map(m => (
                      <div key={m.label} className="flex flex-col items-center px-4 py-2.5 rounded-xl bg-[#2563EB]/5 border border-[rgba(37,99,235,0.15)]">
                        <span className="text-[#2563EB] font-bold text-base leading-none">{m.value}</span>
                        <span className="text-[#94a3b8] text-xs mt-0.5 text-center leading-tight">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2.5" aria-label="Responsibilities and achievements">
                    {exp.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-3 text-[#cbd5e1] text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]/60 mt-2 flex-shrink-0" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 text-xs font-mono text-[#2563EB] bg-[#2563EB]/5 border border-[rgba(37,99,235,0.2)] rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={
                        exp.id === 'servicenow'
                          ? '/servicenow_certificate.pdf'
                          : '/edunetFoundation.pdf'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#00CCFF]/35 bg-[#000000] text-[#FFFFFF] hover:border-[#00CCFF]/70 hover:text-[#00CCFF] transition-all text-sm font-medium"
                    >
                      View Certificate
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
