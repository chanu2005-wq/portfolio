import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skillCategories } from '../data/skills'

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id)

  const activeCategory = skillCategories.find(c => c.id === activeTab)

  return (
    <section id="skills" className="section-padding bg-[#0a1628]/40" aria-label="Skills section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-2">// skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Technical Skills</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#6366f1] to-transparent" />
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
                  ? 'text-white bg-[#6366f1] border-[#6366f1] shadow-lg shadow-[#6366f1]/20'
                  : 'text-[#64748b] border-[rgba(99,102,241,0.15)] bg-transparent hover:border-[rgba(99,102,241,0.35)] hover:text-[#94a3b8]'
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
                    borderColor: 'rgba(99,102,241,0.5)',
                    backgroundColor: 'rgba(99,102,241,0.1)',
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[rgba(99,102,241,0.15)] bg-[#0a1628] text-[#94a3b8] text-sm font-medium cursor-default transition-all duration-200 select-none hover:text-[#c7d2fe] hover:shadow-md hover:shadow-[rgba(99,102,241,0.1)]"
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
          className="mt-6 text-xs text-[#475569] font-mono"
        >
          {activeCategory?.skills.length} skills in {activeCategory?.label}
        </motion.p>
      </div>
    </section>
  )
}
