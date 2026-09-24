import { motion } from 'framer-motion'
import { ArrowRight, Download, Code2, ChevronDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { personal } from '../data/personal'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
}

// System Architecture Diagram nodes
const archNodes = [
  { id: 'llm', label: 'LLM / Gemini', color: '#6366f1', x: 50, y: 15 },
  { id: 'rag', label: 'RAG Pipeline', color: '#8b5cf6', x: 20, y: 42 },
  { id: 'agent', label: 'Agent Workflow', color: '#a78bfa', x: 78, y: 42 },
  { id: 'api', label: 'REST API', color: '#64748b', x: 50, y: 62 },
  { id: 'vector', label: 'Vector Store', color: '#0ea5e9', x: 18, y: 78 },
  { id: 'db', label: 'Database', color: '#10b981', x: 50, y: 85 },
  { id: 'fe', label: 'React Frontend', color: '#38bdf8', x: 82, y: 78 },
]

const archEdges = [
  { from: 'llm', to: 'rag' },
  { from: 'llm', to: 'agent' },
  { from: 'rag', to: 'api' },
  { from: 'agent', to: 'api' },
  { from: 'api', to: 'vector' },
  { from: 'api', to: 'db' },
  { from: 'api', to: 'fe' },
  { from: 'vector', to: 'db' },
]

function ArchDiagram() {
  const W = 280
  const H = 320

  const getPos = (node) => ({
    cx: (node.x / 100) * W,
    cy: (node.y / 100) * H,
  })

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
      className="relative w-full max-w-[340px] mx-auto"
    >
      {/* Card backdrop */}
      <div className="relative rounded-2xl border border-[rgba(99,102,241,0.2)] bg-[#0a1628]/80 backdrop-blur-sm p-5 overflow-hidden">
        {/* Corner glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-[#6366f1]/60 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-[#6366f1]/30 to-transparent" />

        <p className="text-xs font-mono text-[#6366f1] mb-3 tracking-widest uppercase">AI Engineering System</p>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full"
          aria-label="AI engineering system architecture diagram"
          role="img"
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="rgba(99,102,241,0.4)" />
            </marker>
          </defs>

          {/* Edges */}
          {archEdges.map((edge, i) => {
            const from = archNodes.find(n => n.id === edge.from)
            const to = archNodes.find(n => n.id === edge.to)
            if (!from || !to) return null
            const fp = getPos(from)
            const tp = getPos(to)
            return (
              <motion.line
                key={i}
                x1={fp.cx} y1={fp.cy}
                x2={tp.cx} y2={tp.cy}
                stroke="rgba(99,102,241,0.25)"
                strokeWidth="1"
                strokeDasharray="4 3"
                markerEnd="url(#arrow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 1 + i * 0.08, duration: 0.5 }}
              />
            )
          })}

          {/* Nodes */}
          {archNodes.map((node, i) => {
            const pos = getPos(node)
            return (
              <motion.g
                key={node.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1, type: 'spring', stiffness: 200 }}
              >
                <circle
                  cx={pos.cx}
                  cy={pos.cy}
                  r={22}
                  fill={`${node.color}18`}
                  stroke={node.color}
                  strokeWidth="1"
                  filter="url(#glow)"
                />
                <text
                  x={pos.cx}
                  y={pos.cy - 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={node.color}
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="500"
                >
                  {node.label.split(' ').map((word, wi) => (
                    <tspan key={wi} x={pos.cx} dy={wi === 0 ? (node.label.split(' ').length > 1 ? '-5' : '0') : '10'}>
                      {word}
                    </tspan>
                  ))}
                </text>
              </motion.g>
            )
          })}
        </svg>

        {/* Legend */}
        <div className="mt-3 flex flex-wrap gap-2">
          {['LLM', 'RAG', 'Agents', 'REST API'].map(tag => (
            <span key={tag} className="px-2 py-0.5 text-[10px] font-mono bg-[rgba(99,102,241,0.08)] text-[#818cf8] border border-[rgba(99,102,241,0.15)] rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Floating accent */}
      <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[#6366f1]/10 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-[#8b5cf6]/10 blur-2xl pointer-events-none" />
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-grid"
      aria-label="Hero section"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6366f1]/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#8b5cf6]/6 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[rgba(99,102,241,0.03)] rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(99,102,241,0.3)] bg-[rgba(99,102,241,0.08)] text-[#818cf8] text-xs font-mono tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#818cf8] animate-pulse" />
                AI/ML Engineer · Web Developer
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
            >
              <span className="text-gradient">Building Intelligent</span>
              <br />
              <span className="text-white">Systems &amp; Modern</span>
              <br />
              <span className="text-gradient-accent">Web Products.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-[#94a3b8] text-base sm:text-lg leading-relaxed max-w-lg"
            >
              I work across the full AI engineering stack — from training ML models and building NLP pipelines to LLM-powered RAG and Agentic workflows — paired with end-to-end MERN full-stack development.
            </motion.p>

            {/* Stats row */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              {personal.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl font-bold text-[#818cf8]">{stat.value}</span>
                  <span className="text-xs text-[#64748b]">{stat.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 pt-2"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#6366f1] hover:bg-[#5457d9] text-white text-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#6366f1]/25 group"
              >
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={personal.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 border border-[rgba(99,102,241,0.35)] text-[#94a3b8] hover:text-white hover:border-[rgba(99,102,241,0.6)] hover:bg-[rgba(99,102,241,0.08)] text-sm font-semibold rounded-xl transition-all duration-200"
              >
                <Download size={16} />
                Download Resume
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-1"
            >
              <span className="text-xs text-[#475569]">Find me on</span>
              <a
                href={personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center gap-1.5 text-xs text-[#64748b] hover:text-white transition-colors group"
              >
                <GithubIcon size={15} className="group-hover:scale-110 transition-transform" />
                GitHub
              </a>
              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#818cf8] transition-colors group"
              >
                <LinkedinIcon size={15} className="group-hover:scale-110 transition-transform" />
                LinkedIn
              </a>
              <a
                href={personal.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex items-center gap-1.5 text-xs text-[#64748b] hover:text-[#f59e0b] transition-colors group"
              >
                <Code2 size={15} className="group-hover:scale-110 transition-transform" />
                LeetCode
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Architecture Diagram */}
          <div className="flex justify-center lg:justify-end">
            <ArchDiagram />
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          aria-hidden="true"
        >
          <span className="text-xs text-[#475569] font-mono">scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ChevronDown size={16} className="text-[#475569]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
