import { motion } from 'framer-motion'
import { Building2, BookOpen } from 'lucide-react'
import { certifications, certificationLogoMap } from '../data/certifications'

const categoryColors = {
  'AI / ML': { bg: 'rgba(37,99,235,0.08)', border: 'rgba(37,99,235,0.2)', text: '#2563EB' },
  'Professional': { bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.2)', text: '#10b981' },
  'Web Development': { bg: 'rgba(56,189,248,0.06)', border: 'rgba(56,189,248,0.2)', text: '#38BDF8' },
  'Programming': { bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.2)', text: '#f59e0b' },
  'Research': { bg: 'rgba(236,72,153,0.06)', border: 'rgba(236,72,153,0.2)', text: '#f472b6' },
}

const ICON_MAP = {
  ShoppingCart: ShoppingCartIcon,
  Building2: Building2,
  Monitor: MonitorIcon,
  Network: NetworkIcon,
  BookOpen: BookOpen,
}

function ShoppingCartIcon({ size = 16, className = '', style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      <circle cx="3" cy="21" r="1" />
      <circle cx="13" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 6h2l1 5h10l1 5H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
    </svg>
  )
}

function MonitorIcon({ size = 16, className = '', style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )
}

function NetworkIcon({ size = 16, className = '', style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
      <path d="M4 18l2 4" />
      <path d="M20 6l-2 4" />
      <circle cx="4" cy="4" r="1" />
      <circle cx="20" cy="4" r="1" />
      <circle cx="4" cy="20" r="1" />
      <circle cx="20" cy="20" r="1" />
    </svg>
  )
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-padding bg-[#000000]"
      aria-label="Certifications section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">
            // certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
            Certifications
          </h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent" />
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => {
            const colors = categoryColors[cert.category] || categoryColors['Professional']
            const logoInfo = certificationLogoMap[cert.logo]
            const Icon = ICON_MAP[logoInfo?.icon]

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ y: -3, borderColor: colors.border }}
                className="relative rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 transition-all duration-200 group shadow-sm"
              >
                {/* Certification Logo */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-3"
                  style={{
                    backgroundColor: logoInfo?.color
                      ? `rgba(${logoInfo.color === '#0071ce' ? '0,113,206' : logoInfo.color === '#ff5a00' ? '255,90,0' : logoInfo.color === '#00a4ef' ? '0,164,239' : logoInfo.color === '#009944' ? '0,153,68' : logoInfo.color === '#1ba8e2' ? '27,168,226' : logoInfo.color === '#14aade' ? '20,186,222' : '236,82,82'},0.08)`
                      : colors.bg,
                    border: `1px solid ${logoInfo?.color ? logoInfo.color : colors.border}`,
                    color: logoInfo?.color ? logoInfo.color : colors.text,
                  }}
                >
                  {Icon ? (
                    <Icon size={11} />
                  ) : (
                    <span className="text-[10px] font-bold">{logoInfo?.text?.[0] || 'C'}</span>
                  )}
                  <span className="text-[10px] font-bold tracking-tight">
                    {logoInfo?.text || cert.category}
                  </span>
                </div>

                <h3 className="text-[#FFFFFF] font-semibold text-sm leading-snug mb-2">
                  {cert.title}
                </h3>

                <div className="flex items-center gap-1.5 text-[#cbd5e1] text-xs">
                  <Building2 size={12} />
                  <span>{cert.issuer}</span>
                </div>

                <div className="mt-2 text-xs text-[#94a3b8]">
                  {cert.date}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
