import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Code2, ChevronDown } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { personal } from "../data/personal";
import portraitImage from "../assets/chan.jpeg";
import MicroSlats from "./ui/MicroSlats";
import ProfileCard from "./ProfileCard";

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
  "inline-flex items-center gap-2 rounded-xl px-5 py-3 min-h-[44px] text-[15px] font-semibold transition-all duration-200";

export default function Hero() {
  const leftColumnRef = useRef(null);
  const cardWrapperRef = useRef(null);

  useLayoutEffect(() => {
    const updateHeight = () => {
      const isLg = window.innerWidth >= 1024;
      if (!leftColumnRef.current || !cardWrapperRef.current) return;
      if (isLg) {
        cardWrapperRef.current.style.height = `${leftColumnRef.current.offsetHeight}px`;
      } else {
        cardWrapperRef.current.style.height = "";
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(leftColumnRef.current);

    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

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

      {/* Left background panel edge */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[65%] z-[1] bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Content, centered in the space below the 64px navbar */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-[calc(100%-48px)] max-w-[1160px] items-center pb-6 pt-16">
        <div className="grid w-full grid-cols-1 items-center gap-4 pb-8 lg:grid-cols-[minmax(0,480px)_minmax(0,520px)] lg:justify-between lg:py-0">
          {/* Left column */}
          <motion.div
            ref={leftColumnRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex min-w-0 flex-col items-start gap-[18px]"
          >
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-blue-500/20 bg-black/50 px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider text-blue-500 backdrop-blur-sm">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-blue-500" />
              Software Engineer · MERN · AI Agents
            </span>

            <h1 className="text-[clamp(40px,8.5svh,72px)] font-bold leading-[1.08] tracking-tight text-[#cbd5e1]">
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
            className="relative mx-auto w-full max-w-[420px] lg:max-w-[520px] lg:justify-self-end h-[clamp(360px,62svh,480px)] lg:h-auto w-full"
          >
            <div ref={cardWrapperRef} className="w-full h-full">
              <ProfileCard
                name="Chanukya Chandra"
                title="AI/ML Engineer · Full-Stack Developer"
                handle="chanu2005-wq"
                status="Open to work"
                contactText="Contact"
                avatarUrl={portraitImage}
                holo={0.8}
                glare={0.5}
                tiltStrength={12}
                parallax={8}
                radius={16}
                enableTilt
                intro={false}
                showUserInfo
                enableMobileTilt={false}
                theme="dark"
                onContactClick={() => {
                  document.querySelector("#contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              />
            </div>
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
