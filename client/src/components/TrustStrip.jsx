import { motion, useReducedMotion } from 'framer-motion'
import { personal } from '../data/personal'

export default function TrustStrip() {
  const isReducedMotion = useReducedMotion()
  const duplicatedStats = [...personal.stats, ...personal.stats]

  return (
    <section aria-label="Key statistics" className="border-y border-[rgba(0,0,0,0.08)] bg-[#000000] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: isReducedMotion ? 0 : '-50%' }}
            transition={{
              repeat: isReducedMotion ? 0 : Infinity,
              duration: 12,
              ease: 'linear',
            }}
            className="flex gap-6 sm:gap-8 lg:gap-10"
          >
            {duplicatedStats.map((stat, i) => (
              <div
                key={`${stat.label}-${i}`}
                className="flex flex-col items-center text-center group flex-shrink-0"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-gradient-accent tracking-tight leading-none mb-1">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-[#FFFFFF] font-medium leading-tight">
                  {stat.label}
                </span>
                <div className="mt-2 w-8 h-px bg-gradient-to-r from-transparent via-[#2563EB]/40 to-transparent group-hover:via-[#2563EB]/60 transition-all" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
