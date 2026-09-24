import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Award } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="section-padding" aria-label="Education section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-2">// education</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Education</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#6366f1] to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="rounded-2xl border border-[rgba(99,102,241,0.2)] bg-[#0a1628] p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6366f1]/50 to-transparent" />

            <div className="flex items-start gap-5">
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[rgba(99,102,241,0.2)] to-[rgba(139,92,246,0.2)] border border-[rgba(99,102,241,0.2)] flex items-center justify-center flex-shrink-0">
                <GraduationCap size={24} className="text-[#818cf8]" />
              </div>

              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight">
                      Bachelor of Technology (B.Tech)
                    </h3>
                    <p className="text-[#818cf8] font-medium text-sm mt-0.5">Information Technology</p>
                  </div>
                  <div className="px-3 py-1 rounded-full border border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.06)]">
                    <span className="text-xs font-mono text-[#64748b]">2023 – 2027</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#94a3b8] text-sm">
                    <MapPin size={14} className="text-[#64748b]" />
                    <span>Vignan&apos;s Lara Institute of Technology &amp; Science</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#94a3b8] text-sm">
                    <MapPin size={14} className="text-[#64748b] opacity-0" />
                    <span className="text-[#64748b]">Guntur, Andhra Pradesh, India</span>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-[rgba(99,102,241,0.1)] flex items-center gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.06)]">
                    <Award size={14} className="text-[#818cf8]" />
                    <span className="text-white font-semibold text-sm">CGPA: 8.35 / 10</span>
                  </div>
                  <span className="text-[#64748b] text-xs">Final Year · Active</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
