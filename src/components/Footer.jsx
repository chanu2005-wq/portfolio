import { Code2, Mail, ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personal } from '../data/personal'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-[rgba(99,102,241,0.1)] bg-[#020817]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Left — Identity */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[rgba(99,102,241,0.15)] border border-[rgba(99,102,241,0.3)] flex items-center justify-center">
                <span className="text-[#818cf8] font-bold text-xs font-mono">CC</span>
              </div>
              <span className="text-white font-semibold text-sm">{personal.name}</span>
            </div>
            <p className="text-[#64748b] text-xs">{personal.title}</p>
          </div>

          {/* Center — Social links */}
          <div className="flex items-center gap-3">
            <a
              href={personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2 text-[#64748b] hover:text-white border border-transparent hover:border-[rgba(99,102,241,0.2)] rounded-lg transition-all"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2 text-[#64748b] hover:text-[#818cf8] border border-transparent hover:border-[rgba(99,102,241,0.2)] rounded-lg transition-all"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={personal.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="p-2 text-[#64748b] hover:text-[#f59e0b] border border-transparent hover:border-[rgba(245,158,11,0.2)] rounded-lg transition-all"
            >
              <Code2 size={17} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send email"
              className="p-2 text-[#64748b] hover:text-[#818cf8] border border-transparent hover:border-[rgba(99,102,241,0.2)] rounded-lg transition-all"
            >
              <Mail size={17} />
            </a>
          </div>

          {/* Right — Back to top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex items-center gap-1.5 px-3 py-2 text-xs text-[#64748b] hover:text-white border border-[rgba(99,102,241,0.12)] hover:border-[rgba(99,102,241,0.35)] rounded-lg transition-all group cursor-pointer"
          >
            <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform" />
            Back to top
          </button>
        </div>

        {/* Bottom line */}
        <div className="mt-8 pt-6 border-t border-[rgba(99,102,241,0.08)] text-center">
          <p className="text-[#475569] text-xs font-mono">
            Built with React + Vite + Tailwind CSS + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
