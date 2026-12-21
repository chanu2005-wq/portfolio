import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Menu, X, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import TechText from "./TechText";
import { personal } from "../data/personal";

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
].map((label) => ({ label, href: `#${label.toLowerCase()}` }));

const socials = [
  {
    label: "GitHub",
    href: personal.links.github,
    Icon: GithubIcon,
    hover: "hover:text-[#2563EB]",
  },
  {
    label: "LinkedIn",
    href: personal.links.linkedin,
    Icon: LinkedinIcon,
    hover: "hover:text-[#2563EB]",
  },
  {
    label: "LeetCode",
    href: personal.links.leetcode,
    Icon: Code2,
    hover: "hover:text-[#f59e0b]",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" },
    );

    navLinks.forEach(({ href }) => {
      const element = document.querySelector(href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const goTo = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const linkColor = (href) =>
    activeSection === href.slice(1)
      ? "text-[#2563EB] bg-[#2563EB]/10"
      : "text-[#cbd5e1] hover:text-[#2563EB] hover:bg-[#1a1a1a]";

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-colors duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/90 border-b border-white/10 shadow-sm"
            : "bg-black/90"
        }`}
      >
        <div className="mx-auto flex h-16 w-[calc(100%-48px)] max-w-[1160px] items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex w-[180px] shrink-0 items-center">
            <TechText
              text="CHANUKYA CHANDRA"
              fontSize={16}
              fontWeight={600}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
              letterSpacing={-0.05}
              accentColor="currentColor"
              reach={200}
              softness={0.7}
              lineStyle="dashed"
              strokeWidth={1.5}
              speed={1}
              bounce={0.4}
              selection
              labels
              color="#FFFFFF"
              align="center"
              draggable
              sweep
              className="h-auto w-full"
            />
          </div>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => goTo(e, href)}
                className={`rounded-md px-2 py-1.5 text-sm font-medium transition-colors ${linkColor(href)}`}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Desktop icons and button */}
          <div className="hidden shrink-0 items-center gap-1 lg:flex">
            {socials.map(({ label, href, Icon, hover }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile`}
                className={`rounded-md p-1.5 text-[#cbd5e1] transition-colors hover:bg-[#1a1a1a] ${hover}`}
              >
                <Icon size={17} />
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => goTo(e, "#contact")}
              className="ml-2 flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Let's Connect <ExternalLink size={13} />
            </a>
          </div>

          <button
            type="button"
            className="p-1 text-[#cbd5e1] hover:text-white lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute bottom-0 right-0 top-0 flex w-72 flex-col overflow-y-auto border-l border-white/10 bg-black p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#cbd5e1]">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-[#cbd5e1] hover:text-white"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-1">
                {navLinks.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    onClick={(e) => goTo(e, href)}
                    className={`rounded-lg px-4 py-3 text-sm font-medium ${linkColor(href)}`}
                  >
                    {label}
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-4">
                  {socials.map(({ label, href, Icon, hover }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`p-2 text-[#cbd5e1] ${hover}`}
                    >
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={(e) => goTo(e, "#contact")}
                  className="w-full rounded-lg bg-[#2563EB] px-4 py-3 text-center text-sm font-medium text-white hover:bg-[#1d4ed8]"
                >
                  Let's Connect
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
