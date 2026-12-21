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



export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero section"
      className="relative isolate min-h-[100svh] overflow-hidden bg-black"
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
      <div className="relative z-10 max-w-[1160px] mx-auto w-[calc(100%-48px)] pt-[60px] pb-6 flex items-center min-h-[100svh]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 gap-x-16 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-[18px] max-w-[480px]"
          >
            {/* Role badge */}
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-500/20 bg-black/50 px-4 py-2 font-mono text-[12px] font-medium uppercase tracking-wider text-blue-500 backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-blue-500" />
              Software Engineer · MERN · AI Agents
            </span>

            {/* Main heading - 4 lines */}
            <h1 className="text-[clamp(44px,10svh,76px)] leading-[1.08] text-white">
              <span className="text-gradient">Building</span>
              <br />
              <span className="text-[#cbd5e1]">Intelligent</span>
              <br />
              <span className="text-[#cbd5e1]">Digital</span>
              <br />
              <span className="text-[#cbd5e1]">Experiences.</span>
            </h1>

            {/* Introduction paragraph */}
            <p className="text-[17px] leading-relaxed text-[#cbd5e1] max-w-[480px]">
              Software Engineer specializing in full-stack MERN development,
              AI-powered applications, and enterprise AI agents. Passionate
              about solving complex problems and building scalable, impactful
              products.
            </p>

            {/* Action buttons }}
            <div className="flex flex-wrap items-center gap-3 pt-1">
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
                  <Download size={17} /> Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-slate-400 opacity-50 sm:px-5"
                >
                  <Download size={17} /> Download Resume
                </button>
              )}
            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-2 text-[15px] text-[#cbd5e1]">
              <span className="text-xs text-slate-400">Find me on</span>

              <a
                href={personal.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 transition-colors hover:text-blue-500"
              >
                <GithubIcon size={17} /> GitHub
              </a>

              <a
                href={personal.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 transition-colors hover:text-blue-500"
              >
                <LinkedinIcon size={17} /> LinkedIn
              </a>

              <a
                href={personal.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="inline-flex items-center gap-2 transition-colors hover:text-amber-500"
              >
                <Code2 size={17} /> LeetCode
              </a>
            </div>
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
            className="flex flex-col items-center gap-2 max-w-[415px]"
          >
            {/* Name and designation */}
            <div className="w-full text-center">
              <h2 className="break-words text-[30px] font-bold tracking-tight text-white">
                CHANUKYA CHANDRA
              </h2>

              <p className="mt-1 text-[16px] font-medium tracking-wide text-[#cbd5e1]">
                AI/ML Engineer · Full-Stack Developer
              </p>
            </div>

            {/* Portrait card */}
            <div className="relative w-full max-w-[440px] p-5">
              {/* Top accent */}
              <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2563EB]/70 to-transparent" />

              <div className="mb-2 text-center">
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
                  className="block h-[clamp(300px,56svh,460px)] w-full object-cover object-center"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>

            {/* SylbaHero visual - absolute background layer, doesn't add height */}
            <div className="absolute inset-0 pointer-events-none">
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