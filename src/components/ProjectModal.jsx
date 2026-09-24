import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { useEffect } from 'react'

function ArchFlow({ nodes }) {
  return (
    <div className="space-y-0" aria-label="System architecture flow">
      {nodes.map((node, i) => (
        <div key={node.label}>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#6366f1] flex-shrink-0" />
            <div className="px-3 py-2 rounded-lg border border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.06)] text-[#c7d2fe] text-xs font-mono font-medium flex-1">
              {node.label}
            </div>
          </div>
          {i < nodes.length - 1 && (
            <div className="ml-[3px] w-px h-4 bg-[rgba(99,102,241,0.3)]" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto bg-[#0a1628] sm:rounded-2xl border border-[rgba(99,102,241,0.2)] shadow-2xl shadow-black/50"
          style={{ scrollbarWidth: 'thin' }}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-start justify-between p-5 sm:p-6 bg-[#0a1628] border-b border-[rgba(99,102,241,0.1)]">
            <div>
              <span className="text-xs font-mono text-[#6366f1] tracking-widest uppercase">{project.category}</span>
              <h2 className="text-white font-bold text-xl mt-1">{project.title}</h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 text-[#64748b] hover:text-white hover:bg-white/5 rounded-lg transition-all ml-4 flex-shrink-0 cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-7">
            {/* Overview */}
            <div>
              <h3 className="text-xs font-mono text-[#6366f1] uppercase tracking-widest mb-2">Overview</h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">{project.longDesc}</p>
            </div>

            {/* Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div>
                <h3 className="text-xs font-mono text-[#6366f1] uppercase tracking-widest mb-3">Key Results</h3>
                <div className="grid grid-cols-3 gap-3">
                  {project.metrics.map(m => (
                    <div key={m.label} className="rounded-xl border border-[rgba(99,102,241,0.15)] bg-[rgba(99,102,241,0.06)] p-3 text-center">
                      <div className="text-[#818cf8] font-bold text-base">{m.value}</div>
                      <div className="text-[#64748b] text-xs mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Architecture */}
            {project.architecture && (
              <div>
                <h3 className="text-xs font-mono text-[#6366f1] uppercase tracking-widest mb-3">Architecture Flow</h3>
                <div className="rounded-xl border border-[rgba(99,102,241,0.15)] bg-[#020817]/60 p-4">
                  <ArchFlow nodes={project.architecture} />
                </div>
              </div>
            )}

            {/* Tech stack */}
            <div>
              <h3 className="text-xs font-mono text-[#6366f1] uppercase tracking-widest mb-3">Technology Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="px-3 py-1 text-xs font-mono text-[#818cf8] border border-[rgba(99,102,241,0.2)] bg-[rgba(99,102,241,0.06)] rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-xs font-mono text-[#6366f1] uppercase tracking-widest mb-3">Key Features</h3>
              <ul className="space-y-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[#94a3b8] text-sm">
                    <ArrowRight size={14} className="text-[#6366f1] mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Links */}
            <div className="flex gap-3 pt-2 border-t border-[rgba(99,102,241,0.1)]">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[rgba(99,102,241,0.3)] text-[#94a3b8] hover:text-white hover:border-[rgba(99,102,241,0.6)] hover:bg-[rgba(99,102,241,0.08)] text-sm font-medium transition-all"
                >
                  <GithubIcon size={15} />
                  View on GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6366f1] text-white hover:bg-[#5457d9] text-sm font-medium transition-all"
                >
                  <ExternalLink size={15} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
