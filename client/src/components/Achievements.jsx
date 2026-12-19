import { motion } from 'framer-motion'
import { Code2, Trophy, Code } from 'lucide-react'

const achievementData = [
  {
    id: 'codequest',
    platform: 'CodeQuezt #36',
    count: '#116 / 6,513',
    label: 'Top 2% Ranking',
    sublabel: 'National Coding Contest by Naukri Campus',
    color: '#f59e0b',
    bgColor: 'rgba(245,158,11,0.06)',
    borderColor: 'rgba(245,158,11,0.2)',
    icon: Trophy,
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    count: '300+',
    label: 'Problems Solved',
    sublabel: 'Across Data Structures and Algorithms',
    color: '#f59e0b',
    bgColor: 'rgba(245,158,11,0.06)',
    borderColor: 'rgba(245,158,11,0.2)',
    icon: Code2,
    url: 'https://leetcode.com/chanukya1209/',
  },
  {
    id: 'hackathons',
    platform: 'Hackathons',
    count: 'Multiple',
    label: 'Coding Competitions',
    sublabel: 'Participated in hackathons and coding competitions',
    color: '#2563eb',
    bgColor: 'rgba(37,99,235,0.06)',
    borderColor: 'rgba(37,99,235,0.2)',
    icon: Code,
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding bg-[#000000]" aria-label="Achievements section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">// achievements</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">Achievements</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent" />
          <p className="mt-3 text-[#cbd5e1] text-sm">Recognitions and competitive programming milestones.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementData.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.a
                key={item.id}
                href={item.url}
                target={item.url ? '_blank' : undefined}
                rel={item.url ? 'noopener noreferrer' : undefined}
                aria-label={`${item.platform}: ${item.count} ${item.label}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="relative rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 transition-all duration-200 group shadow-sm"
                style={{ backgroundColor: '#000000', borderColor: 'rgba(255,255,255,0.1)' }}
              >
                {/* Background number */}
                <div
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl font-black opacity-5 font-mono select-none"
                  style={{ color: item.color }}
                  aria-hidden="true"
                >
                  {item.count.startsWith('#') ? item.count.split('/')[0].replace('#', '') : item.count.replace(/\D/g, '')}
                </div>

                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}18`, border: `1px solid ${item.color}30` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <span className="text-sm font-semibold text-[#FFFFFF]">{item.platform}</span>
                  </div>

                  <div className="mt-2">
                    <span
                      className="text-5xl font-extrabold leading-none tracking-tight"
                      style={{ color: item.color }}
                    >
                      {item.count}
                    </span>
                    <p className="font-semibold text-base mt-1 text-[#FFFFFF]">{item.label}</p>
                    <p className="text-xs mt-0.5 text-[#94a3b8]">{item.sublabel}</p>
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
