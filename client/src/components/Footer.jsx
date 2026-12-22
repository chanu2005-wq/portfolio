import { Code2, Mail, ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personal } from '../data/personal'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-[rgba(255,255,255,0.1)] bg-[#000000]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Left — Identity */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-center">
                <span className="text-[#2563EB] font-bold text-xs font-mono">CC</span>
              </div>
              <span className="text-[#FFFFFF] font-semibold text-sm">{personal.name}</span>
            </div>
            <p className="text-[#94a3b8] text-xs">{personal.title}</p>
          </div>

          {/* Center — Social links */}
          <div className="flex items-center gap-3">
            <a
              href={personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2 text-[#cbd5e1] hover:text-[#2563EB] border border-transparent hover:border-[#2563EB]/20 rounded-lg transition-all"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2 text-[#cbd5e1] hover:text-[#2563EB] border border-transparent hover:border-[#2563EB]/20 rounded-lg transition-all"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={personal.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="p-2 text-[#cbd5e1] hover:text-[#f59e0b] border border-transparent hover:border-[#f59e0b]/20 rounded-lg transition-all"
            >
              <Code2 size={17} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send email"
              className="p-2 text-[#cbd5e1] hover:text-[#2563EB] border border-transparent hover:border-[#2563EB]/20 rounded-lg transition-all"
            >
              <Mail size={17} />
            </a>
          </div>

          {/* Right — Back to top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex items-center gap-1.5 px-3 py-2 text-xs text-[#cbd5e1] hover:text-[#ffffff] border border-[rgba(255,255,255,0.1)] hover:border-[#2563EB]/40 rounded-lg transition-all group cursor-pointer"
          >
            <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform" />
            Back to top
          </button>
        </div>

        {/* Bottom line */}
        <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.1)] text-center">
          <p className="text-[#94a3b8] text-xs font-mono">
            Copyrights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
