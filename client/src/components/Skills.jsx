import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillCategories } from '../data/skills'

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id)

  const activeCategory = skillCategories.find(c => c.id === activeTab)

  return (
    <section id="skills" className="section-padding bg-[#000000] scroll-mt-16 pb-24" aria-label="Skills section">
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] max-w-[1160px] mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">// skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">Technical Skills</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent" />
        </motion.div>

        {/* Tab bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Skill categories"
        >
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeTab === cat.id}
              aria-controls={`tabpanel-${cat.id}`}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 text-xs font-medium rounded-lg border transition-all duration-200 cursor-pointer ${
                activeTab === cat.id
                  ? 'text-white bg-[#2563EB] border-[#2563EB] shadow-lg shadow-[#2563EB]/20'
                  : 'text-[#cbd5e1] border-[rgba(255,255,255,0.1)] bg-transparent hover:border-[#2563EB]/40 hover:text-[#2563EB]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div
          id={`tabpanel-${activeTab}`}
          role="tabpanel"
          aria-label={`${activeCategory?.label} skills`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-wrap gap-2.5"
            >
              {activeCategory?.skills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03, duration: 0.2 }}
                  whileHover={{
                    scale: 1.05,
                    borderColor: 'rgba(37,99,235,0.5)',
                    backgroundColor: 'rgba(37,99,235,0.08)',
                  }}
                  className="px-4 py-2.5 rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#0a0a0a] text-[#cbd5e1] text-sm font-medium cursor-default transition-all duration-200 select-none hover:text-[#2563EB] hover:shadow-sm hover:shadow-[rgba(37,99,235,0.1)]"
                >
                  {skill}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Skill count indicator */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 text-[#94a3b8] text-xs font-mono"
        >
          {activeCategory?.skills.length} skills in {activeCategory?.label}
        </motion.p>
      </div>
    </section>
  )
}
