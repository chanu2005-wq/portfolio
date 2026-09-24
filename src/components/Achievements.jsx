import { motion } from 'framer-motion'
import { Trophy, Code2 } from 'lucide-react'

const achievementData = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    count: '300+',
    label: 'Problems Solved',
    sublabel: 'Difficulty-rated problems',
    color: '#f59e0b',
    bgColor: 'rgba(245,158,11,0.06)',
    borderColor: 'rgba(245,158,11,0.2)',
    icon: Code2,
    url: 'https://leetcode.com/chanu397',
  },
  {
    id: 'codechef',
    platform: 'CodeChef',
    count: '500+',
    label: 'Problems Solved',
    sublabel: 'Difficulty-rated problems',
    color: '#a78bfa',
    bgColor: 'rgba(139,92,246,0.06)',
    borderColor: 'rgba(139,92,246,0.2)',
    icon: Trophy,
    url: 'https://codechef.com',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding" aria-label="Achievements section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-2">// achievements</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Beyond Projects</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#6366f1] to-transparent" />
          <p className="mt-3 text-[#64748b] text-sm">Competitive programming across global platforms.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-2xl">
          {achievementData.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.platform}: ${item.count} ${item.label}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="relative rounded-2xl border p-6 overflow-hidden transition-all duration-200 group"
                style={{ backgroundColor: item.bgColor, borderColor: item.borderColor }}
              >
                {/* Background number */}
                <div
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl font-black opacity-5 font-mono select-none"
                  style={{ color: item.color }}
                  aria-hidden="true"
                >
                  {item.count}
                </div>

                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}18`, border: `1px solid ${item.color}30` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <span className="text-sm font-semibold text-white">{item.platform}</span>
                  </div>

                  <div className="mt-2">
                    <span
                      className="text-5xl font-extrabold leading-none tracking-tight"
                      style={{ color: item.color }}
                    >
                      {item.count}
                    </span>
                    <p className="text-white font-semibold text-base mt-1">{item.label}</p>
                    <p className="text-[#64748b] text-xs mt-0.5">{item.sublabel}</p>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
