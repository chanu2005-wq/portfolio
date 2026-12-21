import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Award } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="section-padding bg-[#000000]" aria-label="Education section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">// education</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">Education</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Vignan's Lara Institute of Technology */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <div className="rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 sm:p-8 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(37,99,235,0.2)] to-transparent" />

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB]/10 to-[#3B82F6]/10 border border-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={24} className="text-[#2563EB]" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-[#FFFFFF] font-bold text-lg leading-tight">Bachelor of Technology (B.Tech)</h3>
                      <p className="text-[#2563EB] font-medium text-sm mt-0.5">Information Technology</p>
                    </div>
                    <div className="px-3 py-1 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#2563EB]/5">
                      <span className="text-xs font-mono text-[#cbd5e1]">2023 – 2027</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#cbd5e1]">
                      <MapPin size={14} className="text-[#94a3b8]" />
                      <span>Vignan's Lara Institute of Technology & Science</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
                      <MapPin size={14} className="text-[#94a3b8] opacity-0" />
                      <span className="text-[#94a3b8]">Guntur, Andhra Pradesh, India</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-[rgba(255,255,255,0.1)] flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-[#2563EB]/5">
                      <Award size={14} className="text-[#2563EB]" />
                      <span className="text-[#FFFFFF] font-semibold text-sm">CGPA: 8.35 / 10</span>
                    </div>
                    <span className="text-[#94a3b8] text-xs">Final Year · Active</span>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-sm text-[#94a3b8]">
                    <span className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-[#10b981]" />
                      <span>No active backlogs</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narayana Junior College */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <div className="rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 sm:p-8 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(37,99,235,0.2)] to-transparent" />

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB]/10 to-[#3B82F6]/10 border border-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={24} className="text-[#2563EB]" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-[#FFFFFF] font-bold text-lg leading-tight">Intermediate</h3>
                      <p className="text-[#2563EB] font-medium text-sm mt-0.5">MPC (Mathematics, Physics, Chemistry)</p>
                    </div>
                    <div className="px-3 py-1 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#2563EB]/5">
                      <span className="text-xs font-mono text-[#cbd5e1]">2021 – 2023</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#cbd5e1]">
                      <MapPin size={14} className="text-[#94a3b8]" />
                      <span>Narayana Junior College</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
                      <MapPin size={14} className="text-[#94a3b8] opacity-0" />
                      <span className="text-[#94a3b8]">Guntur, Andhra Pradesh, India</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-[rgba(255,255,255,0.1)] flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-[#2563EB]/5">
                      <Award size={14} className="text-[#2563EB]" />
                      <span className="text-[#FFFFFF] font-semibold text-sm">CGPA: 8.78 / 10</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bhashyam Public School */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 sm:p-8 relative overflow-hidden shadow-sm">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(37,99,235,0.2)] to-transparent" />

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB]/10 to-[#3B82F6]/10 border border-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={24} className="text-[#2563EB]" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-[#FFFFFF] font-bold text-lg leading-tight">10th Standard</h3>
                      <p className="text-[#2563EB] font-medium text-sm mt-0.5">Secondary School Certificate</p>
                    </div>
                    <div className="px-3 py-1 rounded-full border border-[rgba(255,255,255,0.1)] bg-[#2563EB]/5">
                      <span className="text-xs font-mono text-[#cbd5e1]">2020 – 2021</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#cbd5e1]">
                      <MapPin size={14} className="text-[#94a3b8]" />
                      <span>Bhashyam Public School</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-[rgba(255,255,255,0.1)] flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-[#2563EB]/5">
                      <Award size={14} className="text-[#2563EB]" />
                      <span className="text-[#FFFFFF] font-semibold text-sm">CGPA: 10 / 10</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
