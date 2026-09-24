import { motion } from 'framer-motion'
import { ShieldCheck, Building2 } from 'lucide-react'
import { certifications } from '../data/certifications'

const categoryColors = {
  'AI / LLM': { bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.2)', text: '#818cf8' },
  'Professional': { bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.2)', text: '#10b981' },
  'Web Development': { bg: 'rgba(14,165,233,0.06)', border: 'rgba(14,165,233,0.2)', text: '#38bdf8' },
  'Programming': { bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.2)', text: '#f59e0b' },
  'AI / ML': { bg: 'rgba(139,92,246,0.06)', border: 'rgba(139,92,246,0.2)', text: '#a78bfa' },
  'Research': { bg: 'rgba(236,72,153,0.06)', border: 'rgba(236,72,153,0.2)', text: '#f472b6' },
}

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-[#0a1628]/40" aria-label="Certifications section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-2">// certifications</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Certifications</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#6366f1] to-transparent" />
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => {
            const colors = categoryColors[cert.category] || categoryColors['Professional']
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ y: -3, borderColor: colors.border }}
                className="relative rounded-xl border border-[rgba(99,102,241,0.12)] bg-[#0a1628] p-5 transition-all duration-200 group"
              >
                {/* Category badge */}
                <div
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium mb-3"
                  style={{ backgroundColor: colors.bg, border: `1px solid ${colors.border}`, color: colors.text }}
                >
                  <ShieldCheck size={11} />
                  {cert.category}
                </div>

                <h3 className="text-white font-semibold text-sm leading-snug mb-2">{cert.title}</h3>

                <div className="flex items-center gap-1.5 text-[#64748b] text-xs">
                  <Building2 size={12} />
                  <span>{cert.issuer}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
