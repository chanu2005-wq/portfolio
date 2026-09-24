import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Star } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import ProjectModal from './ProjectModal'
import { projects } from '../data/projects'

function ProjectCard({ project, featured, onClick }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className={`relative rounded-2xl border bg-[#0a1628] overflow-hidden group cursor-pointer transition-all duration-300 ${
        featured
          ? 'border-[rgba(99,102,241,0.25)] hover:border-[rgba(99,102,241,0.5)] hover:shadow-xl hover:shadow-[rgba(99,102,241,0.08)]'
          : 'border-[rgba(99,102,241,0.12)] hover:border-[rgba(99,102,241,0.35)] hover:shadow-lg hover:shadow-[rgba(99,102,241,0.05)]'
      }`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View ${project.title} project details`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick() }}
    >
      {/* Top glow for featured */}
      {featured && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6366f1]/60 to-transparent" />
      )}

      <div className={`p-5 sm:p-6 ${featured ? 'lg:p-8' : ''}`}>
        {/* Top row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            {featured && (
              <div className="flex items-center gap-1.5 mb-2">
                <Star size={11} className="text-[#f59e0b] fill-[#f59e0b]" />
                <span className="text-xs font-mono text-[#f59e0b] uppercase tracking-widest">Featured</span>
              </div>
            )}
            <span className="text-xs font-mono text-[#6366f1] uppercase tracking-widest">{project.category}</span>
            <h3 className={`text-white font-bold mt-1 ${featured ? 'text-xl sm:text-2xl' : 'text-lg'}`}>
              {project.title}
            </h3>
          </div>
          <div className="flex gap-1.5 flex-shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                onClick={(e) => e.stopPropagation()}
                className="p-2 text-[#64748b] hover:text-white border border-[rgba(99,102,241,0.15)] hover:border-[rgba(99,102,241,0.4)] rounded-lg transition-all"
              >
                <GithubIcon size={15} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                onClick={(e) => e.stopPropagation()}
                className="p-2 text-[#64748b] hover:text-white border border-[rgba(99,102,241,0.15)] hover:border-[rgba(99,102,241,0.4)] rounded-lg transition-all"
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-[#64748b] text-sm leading-relaxed mb-4">{project.shortDesc}</p>

        {/* Metrics */}
        {project.metrics && (
          <div className="flex flex-wrap gap-2.5 mb-5">
            {project.metrics.map(m => (
              <div key={m.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(99,102,241,0.15)] bg-[rgba(99,102,241,0.06)]">
                <span className="text-[#818cf8] font-bold text-xs">{m.value}</span>
                <span className="text-[#64748b] text-xs">{m.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map(tag => (
            <span key={tag} className="px-2 py-0.5 text-xs font-mono text-[#818cf8] bg-[rgba(99,102,241,0.08)] border border-[rgba(99,102,241,0.12)] rounded-md">
              {tag}
            </span>
          ))}
        </div>

        {/* View details */}
        <div className="flex items-center gap-1.5 text-[#6366f1] text-xs font-medium group-hover:gap-2.5 transition-all">
          <span>View Details</span>
          <ArrowRight size={13} />
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  const featured = projects.find(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="section-padding bg-[#0a1628]/40" aria-label="Projects section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-2">// projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Selected Work</h2>
          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#6366f1] to-transparent" />
          <p className="mt-3 text-[#64748b] text-sm max-w-xl">
            A selection of projects built across AI/ML engineering and full-stack web development.
          </p>
        </motion.div>

        {/* Featured project */}
        {featured && (
          <div className="mb-6">
            <ProjectCard
              project={featured}
              featured={true}
              onClick={() => setSelectedProject(featured)}
            />
          </div>
        )}

        {/* Other projects */}
        <div className="grid sm:grid-cols-2 gap-5">
          {rest.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={false}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/chanu2005-wq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[rgba(99,102,241,0.25)] text-[#64748b] hover:text-white hover:border-[rgba(99,102,241,0.5)] hover:bg-[rgba(99,102,241,0.06)] rounded-xl text-sm font-medium transition-all"
          >
            <GithubIcon size={16} />
            View More on GitHub
          </a>
        </motion.div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
