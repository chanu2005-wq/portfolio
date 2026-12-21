import { motion } from "framer-motion";
import { ArrowRight, Download, Code2, ChevronDown } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { personal } from "../data/personal";
import { SylvaHero } from "@designcodeio/threeui/components/SylvaHero";
import portraitImage from "../assets/chan.jpeg";
import MicroSlats from "./ui/MicroSlats";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero section"
      className="relative isolate min-h-[90vh] overflow-hidden bg-black"
      style={{ colorScheme: "dark" }}
    >
      {/* Background animation */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <MicroSlats
          className="absolute inset-0 h-full w-full"
          preset="swell"
          color="#1e3fd8"
          glintColor="#a5d8ff"
          backgroundColor="#000000"
          slatWidth={10}
          slatHeight={25}
          gap={3}
          roundness={0.75}
          speed={0.6}
          glint={0.7}
          contrast={1.25}
          perspective={0.55}
          fog={0.55}
          interactive={false}
          intro
          introDuration={1.5}
        />
      </div>

      {/* Hero foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-14 lg:px-8 lg:pt-28">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-16">
          {/* LEFT COLUMN */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex min-w-0 flex-col justify-center h-full gap-6 lg:py-8"
          >
            {/* Role badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-500/20 bg-black/50 px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-wider text-blue-500 backdrop-blur-sm sm:text-xs">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-blue-500" />
                Software Engineer · MERN · AI Agents
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              variants={itemVariants}
              className="text-balance text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl"
            >
              <span className="text-gradient">Building Intelligent</span>
              <br />
              <span className="text-[#cbd5e1]">Digital Experiences.</span>
            </motion.h1>

            {/* Introduction */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-sm leading-relaxed text-[#cbd5e1] sm:text-base lg:text-lg"
            >
              Software Engineer specializing in full-stack MERN development,
              AI-powered applications, and enterprise AI agents. Passionate
              about solving complex problems and building scalable, impactful
              products.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700 sm:px-5"
              >
                View Projects
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              {personal.resume ? (
                <a
                  href={personal.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400 sm:px-5"
                >
                  <Download size={17} />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-slate-400 opacity-50 sm:px-5"
                >
                  <Download size={17} />
                  Download Resume
                </button>
              )}
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2 text-sm text-[#cbd5e1]"
            >
              <span className="text-xs text-slate-400">Find me on</span>

              <a
                href={personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 transition-colors hover:text-blue-500"
              >
                <GithubIcon size={17} />
                GitHub
              </a>

              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 transition-colors hover:text-blue-500"
              >
                <LinkedinIcon size={17} />
                LinkedIn
              </a>

              <a
                href={personal.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="inline-flex items-center gap-2 transition-colors hover:text-amber-500"
              >
                <Code2 size={17} />
                LeetCode
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: "easeOut",
            }}
            className="mx-auto flex w-full min-w-0 h-full max-w-[480px] flex-col items-center justify-center gap-4"
          >
            {/* Name and designation */}
            <div className="w-full text-center">
              <h2 className="break-words text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                CHANUKYA CHANDRA
              </h2>

              <p className="mt-2 text-xs font-medium tracking-wide text-[#cbd5e1] sm:text-sm md:text-base">
                AI/ML Engineer · Full-Stack Developer
              </p>
            </div>

            {/* Portrait card */}
            <div className="relative flex-1 w-full overflow-hidden rounded-2xl border border-white/10 bg-black p-4 shadow-sm sm:p-6">
              {/* Top accent */}
              <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2563EB]/70 to-transparent" />

              <div className="mb-4 text-center">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-500 sm:text-xs">
                  AI Engineering System
                </p>
              </div>

              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={portraitImage}
                  alt="Portrait of Chanukya Chandra"
                  loading="eager"
                  fetchPriority="high"
                  className="block h-full w-full object-cover object-center"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>

            {/* SylvaHero visual */}
            <div className="h-[180px] w-full overflow-hidden rounded-2xl">
              <SylvaHero
                variant="living-green"
                headingFont="lexend"
                bodyFont="lexend"
                headingWeight="300"
                bodyWeight="300"
                primaryColor="#FFFFFF"
                headingSize={63}
                bodySize={16.5}
                headingLetterSpacing={-0.006}
              />
            </div>

            {/* Decorative label */}
            <p className="text-center font-mono text-[10px] tracking-[0.2em] text-[#cbd5e1] sm:text-xs">
              BUILD · INNOVATE · ENGINEER
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="pointer-events-none absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1"
        aria-hidden="true"
      >
        <span className="font-mono text-xs text-[#cbd5e1]">scroll</span>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={17} className="text-[#cbd5e1]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
