import { motion } from "framer-motion";
import TerminalLoader from "./animations/TerminalLoader";
import StatsGrid from "./animations/StatsGrid";
import { projects } from "../data/projects";
import { Truck, FileText, Building2 } from "lucide-react";

const projectIcons = {
  automate: Truck,
  "ai-blog": FileText,
  "ai-crm": Building2,
};

const liveDemoUrls = {
  automate: 'https://automate-coral-nine.vercel.app/',
  "ai-blog": 'https://quick-blog-client-delta-two.vercel.app/',
  "ai-crm": 'https://ai-crm-dashboard-blond.vercel.app/',
};

export default function UIShowcase() {
  const demoProjects = projects.slice(0, 3);

  return (
    <section
      id="ui-showcase"
      className="section-padding bg-[#000000]"
      aria-label="Live Demo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="text-xs font-mono text-[#2563EB] tracking-widest uppercase mb-2">
            // live demo
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
            Live Demo
          </h2>

          <div className="mt-3 w-12 h-0.5 bg-gradient-to-r from-[#2563EB] to-transparent mx-auto" />

          <p className="text-[#cbd5e1] text-sm max-w-xl mx-auto">
            Full-stack applications built with MERN stack and AI integration.
          </p>
        </motion.div>

        {/* Main Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8 min-w-0">
            {/* Terminal Loader Card */}
            <div className="animated-card relative rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 shadow-sm min-h-[360px] flex flex-col flex-1 theme-card min-w-0">
              <div className="mb-3">
                <h3 className="text-[#FFFFFF] font-bold text-lg">
                  Terminal Loader
                </h3>
              </div>

              <p className="text-[#cbd5e1] text-sm leading-relaxed mb-6">
                Typewriter animation with blinking cursor and rotating system
                messages.
              </p>

              {/* Center Terminal in Remaining Space */}
              <div className="flex-1 flex items-center justify-center min-w-0 w-full py-4">
                <TerminalLoader />
              </div>
            </div>

            {/* Statistics Grid Card */}
            <div className="animated-card relative rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 shadow-sm min-h-[360px] flex flex-col flex-1 theme-card min-w-0">
              <div className="mb-3">
                <h3 className="text-[#FFFFFF] font-bold text-lg">
                  Statistics Grid
                </h3>
              </div>

              <p className="text-[#cbd5e1] text-sm leading-relaxed mb-6">
                Animated four-card statistics grid with hover scaling and
                rotation.
              </p>

              {/* Statistics occupy Remaining Space */}
              <div className="flex-1 flex items-center min-w-0 w-full">
                <StatsGrid />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SINGLE LIVE DEMO PARENT CARD */}
          <div className="animated-card relative rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 shadow-sm flex flex-col min-w-0 theme-card">
            {/* Parent Header */}
            <div className="mb-6">
              <h3 className="text-[#FFFFFF] font-bold text-lg mb-2">
                Live Demo Projects
              </h3>

              <p className="text-[#cbd5e1] text-sm leading-relaxed">
                Explore my featured full-stack applications and AI-powered
                projects.
              </p>
            </div>

            {/* Three Project Cards */}
            <div className="flex flex-col gap-6 flex-1 min-w-0">
              {demoProjects.map((project) => {
                const Icon = projectIcons[project.id] || FileText;
                const demoUrl = liveDemoUrls[project.id];

                return (
                <div
                  key={project.id}
                  id={`demo-card-${project.id}`}

                    className="group relative rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 shadow-sm min-h-[280px] flex flex-col flex-1 min-w-0 theme-card hover:border-[#00CCFF]/70 transition-all duration-300"
                  >
                    {/* Project Icon */}
                    <div className="relative w-full h-24 mb-4 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center overflow-hidden">
                      <Icon size={28} className="text-white opacity-90" />
                    </div>

                    {/* Project Title */}
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#ffffff] transition-colors">
                      {project.title}
                    </h3>

                    {/* Project Description */}
                    <p className="text-[#cbd5e1]/90 text-sm leading-relaxed mb-6 flex-1">
                      {project.shortDesc}
                    </p>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#2563EB]/10 border border-[rgba(37,99,235,0.2)] text-[10px] font-medium text-[#a5d8ff] uppercase tracking-wider"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Live Demo Button */}
                    <a
                      href={demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white text-sm font-semibold shadow-lg shadow-[#2563EB]/25 transition-all duration-200 hover:from-[#1d4ed8] hover:to-[#2563EB] group-hover:scale-[1.02]"
                    >
                      Live Demo
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="ml-1"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
