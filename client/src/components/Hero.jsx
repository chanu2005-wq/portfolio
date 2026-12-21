import { motion } from "framer-motion";
import { ArrowRight, Download, Code2, ChevronDown } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { personal } from "../data/personal";
import portraitImage from "../assets/chan.jpeg";
import MicroSlats from "./ui/MicroSlats";

const socials = [
  {
    label: "GitHub",
    href: personal.links.github,
    Icon: GithubIcon,
    hover: "hover:text-blue-500",
  },
  {
    label: "LinkedIn",
    href: personal.links.linkedin,
    Icon: LinkedinIcon,
    hover: "hover:text-blue-500",
  },
  {
    label: "LeetCode",
    href: personal.links.leetcode,
    Icon: Code2,
    hover: "hover:text-amber-500",
  },
];

const button =
  "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[15px] font-semibold transition-all duration-200";

export default function Hero() {
  const showProjects = (event) => {
    event.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      aria-label="Hero section"
      className="relative isolate min-h-[100svh] overflow-hidden bg-black"
      style={{ colorScheme: "dark" }}
    >
      {/* Background animation */}
      <div className="pointer-events-none absolute inset-0 z-0">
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

      {/* Content, centered in the space below the 64px navbar */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-[calc(100%-48px)] max-w-[1160px] items-center pb-3 pt-16">
        <div className="grid w-full grid-cols-1 items-center gap-8 py-4 lg:grid-cols-[minmax(0,480px)_minmax(0,440px)] lg:justify-between lg:py-0">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex min-w-0 flex-col items-start gap-[18px]"
          >
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-500/20 bg-black/50 px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-blue-500 backdrop-blur-sm">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-blue-500" />
              Software Engineer · MERN · AI Agents
            </span>

            <h1 className="text-[clamp(44px,10svh,76px)] font-bold leading-[1.08] tracking-tight text-[#cbd5e1]">
              <span className="text-gradient">
                Building
                <br />
                Intelligent
              </span>
              <br />
              Digital
              <br />
              Experiences.
            </h1>

            <p className="text-[17px] leading-relaxed text-[#cbd5e1]">
              Software Engineer specializing in full-stack MERN development,
              AI-powered applications, and enterprise AI agents. Passionate
              about solving complex problems and building scalable, impactful
              products.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                onClick={showProjects}
                className={`${button} group bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700`}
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
                  className={`${button} border border-white/20 bg-black/30 text-white hover:border-blue-400 hover:text-blue-400`}
                >
                  <Download size={17} /> Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className={`${button} cursor-not-allowed border border-white/20 text-slate-400 opacity-50`}
                >
                  <Download size={17} /> Download Resume
                </button>
              )}
            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-[#cbd5e1]">
              <span className="text-xs text-slate-400">Find me on</span>
              {socials.map(({ label, href, Icon, hover }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 transition-colors ${hover}`}
                >
                  <Icon size={17} /> {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mx-auto flex w-full max-w-[440px] flex-col items-center gap-2"
          >
            <div className="text-center">
              <h2 className="text-[clamp(24px,6vw,30px)] font-bold tracking-tight text-white">
                CHANUKYA CHANDRA
              </h2>
              <p className="mt-1 text-base font-medium tracking-wide text-[#cbd5e1]">
                AI/ML Engineer · Full-Stack Developer
              </p>
            </div>

            <div className="relative w-full rounded-2xl border border-white/10 bg-black p-5">
              <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2563EB]/70 to-transparent" />
              <p className="mb-3 text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
                AI Engineering System
              </p>
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={portraitImage}
                  alt="Portrait of Chanukya Chandra"
                  fetchPriority="high"
                  className="block h-[clamp(300px,56svh,460px)] w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>

            {/* Shown only on tall screens so it never pushes content down */}
            <p className="hidden text-center font-mono text-xs tracking-[0.2em] text-[#cbd5e1] [@media(min-height:850px)]:block">
              BUILD · INNOVATE · ENGINEER
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator, tall screens only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="pointer-events-none absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 [@media(min-height:850px)]:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-xs text-[#cbd5e1]">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={17} className="text-[#cbd5e1]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
