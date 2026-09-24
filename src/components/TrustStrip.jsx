import { motion } from 'framer-motion'
import { personal } from '../data/personal'

export default function TrustStrip() {
  return (
    <section aria-label="Key statistics" className="border-y border-[rgba(99,102,241,0.1)] bg-[#0a1628]/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {personal.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex flex-col items-center text-center group"
            >
              <span className="text-3xl sm:text-4xl font-extrabold text-gradient-accent tracking-tight leading-none mb-1">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-[#64748b] font-medium leading-tight">
                {stat.label}
              </span>
              <div className="mt-2 w-8 h-px bg-gradient-to-r from-transparent via-[rgba(99,102,241,0.4)] to-transparent group-hover:via-[rgba(99,102,241,0.8)] transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
