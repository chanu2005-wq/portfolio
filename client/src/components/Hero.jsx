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
      {/* FULL HERO BACKGROUND — MicroSlats */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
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

      {/* HERO FOREGROUND CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* LEFT COLUMN */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-[560px] space-y-5 lg:text-left"
          >
            {/* Role badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-black/40 px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-blue-500 backdrop-blur-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
                Software Engineer · MERN · AI Agents
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl"
            >
              <span className="text-gradient">Building Intelligent</span>
              <br />
              <span className="text-[#cbd5e1]">Digital Experiences.</span>
            </motion.h1>

            {/* Introduction */}
            <motion.p
              variants={itemVariants}
              className="max-w-lg text-base leading-relaxed text-[#cbd5e1] sm:text-lg"
            >
              Software Engineer specializing in full-stack MERN development,
              AI-powered applications, and enterprise AI agents. Passionate
              about solving complex problems and building scalable, impactful
              products.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2 pt-1 sm:gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700 sm:px-5 sm:py-3"
              >
                View Projects
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              {personal.resume ? (
                <a
                  href={personal.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-400 sm:px-5 sm:py-3"
                >
                  <Download size={17} />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-400 opacity-50 sm:px-5 sm:py-3"
                >
                  <Download size={17} />
                  Download Resume
                </button>
              )}
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 pt-1 text-sm text-[#cbd5e1]"
            >
              <span className="text-xs">Find me on</span>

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
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex w-full max-w-[520px] flex-col items-center gap-4"
          >
            {/* Name and designation */}
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                CHANUKYA CHANDRA
              </h2>

              <p className="mt-2 text-sm text-[#cbd5e1] sm:text-base">
                AI/ML Engineer · Full-Stack Developer
              </p>
            </div>

            {/* Portrait — original image dimensions preserved */}
            <div className="relative w-full max-w-[480px] overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#000000] p-6 shadow-sm">
              <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2563EB]/50 to-transparent" />

              <div className="mb-3 text-center">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
                  AI Engineering System
                </p>
              </div>

              <img
                src={portraitImage}
                alt="Portrait of Chanukya Chandra"
                className="block h-[340px] w-full rounded-2xl object-cover object-center sm:h-[420px] lg:h-[460px]"
              />

              <div className="pointer-events-none absolute bottom-3 left-3 right-3 h-24 rounded-b-2xl bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* SylvaHero visual */}
            <div className="h-[160px] w-full max-w-[480px] overflow-hidden rounded-2xl">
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
            <p className="text-xs tracking-widest text-[#cbd5e1]">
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
        className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1"
        aria-hidden="true"
      >
        <span className="font-mono text-xs text-[#cbd5e1]">scroll</span>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={17} className="text-[#cbd5e1]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
