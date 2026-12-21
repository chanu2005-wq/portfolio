import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Menu, X, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import TechText from "./TechText";
import { personal } from "../data/personal";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section detection
  useEffect(() => {
    const sections = navLinks.map((link) => link.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-80px 0px -40% 0px",
      },
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);

    const element = document.querySelector(href);

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[rgba(255,255,255,0.1)] shadow-sm"
            : "bg-[#000000]/90 backdrop-blur-xl"
        }`}
      >
        <div className="max-w-[1054px] mx-auto px-4 min-[1102px]:px-0">
          <div className="flex items-center justify-between h-[64px]">
              {/* Group 1: Logo */}
              <div className="flex items-center gap-2">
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
                  className="h-auto w-auto min-w-[150px]"
                />
              </div>

              {/* Group 2: Desktop Navigation Links */}
              <nav
                className="hidden lg-flex items-center gap-2"
                aria-label="Main navigation"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`px-2 py-1.5 text-[14px] font-medium rounded-md transition-all duration-200 ${
                      activeSection === link.href.slice(1)
                        ? "text-[#2563EB] bg-[#2563EB]/10"
                        : "text-[#cbd5e1] hover:text-[#2563EB] hover:bg-[#1a1a1a]"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Group 3: Social Links + CTA */}
              <div className="flex items-center gap-3">
                <a
                  href={personal.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-1.5 text-[#cbd5e1] hover:text-[#2563EB] transition-colors rounded-md hover:bg-[#1a1a1a]"
                >
                  <GithubIcon size={16} />
                </a>

                <a
                  href={personal.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-1.5 text-[#cbd5e1] hover:text-[#2563EB] transition-colors rounded-md hover:bg-[#1a1a1a]"
                >
                  <LinkedinIcon size={16} />
                </a>

                <a
                  href={personal.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="p-1.5 text-[#cbd5e1] hover:text-[#f59e0b] transition-colors rounded-md hover:bg-[#1a1a1a]"
                >
                  <Code2 size={16} />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#contact");
                  }}
                  className="ml-2 px-3 py-1.5 text-[15px] font-medium text-white bg-[#2563EB] rounded-lg hover:bg-[#1d4ed8] transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap"
                >
                  Let's Connect
                  <ExternalLink size={11} />
                </a>
              </div>

              {/* Mobile Hamburger */}
              <button
                className="lg:hidden p-1 text-[#cbd5e1] hover:text-white transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-[#000000] border-l border-[rgba(255,255,255,0.1)] p-6 flex flex-col shadow-xl"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-[#cbd5e1] font-semibold text-sm">
                  Navigation
                </span>

                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-[#cbd5e1] hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav
                className="flex flex-col gap-1 flex-1"
                aria-label="Mobile navigation"
              >
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`px-4 py-3 text-[14px] font-medium rounded-lg transition-all ${
                      activeSection === link.href.slice(1)
                        ? "text-[#2563EB] bg-[#2563EB]/10"
                        : "text-[#cbd5e1] hover:text-[#2563EB] hover:bg-[#1a1a1a]"
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              {/* Mobile Social Links + CTA */}
              <div className="border-t border-[rgba(255,255,255,0.1)] pt-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <a
                    href={personal.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2 text-[#cbd5e1] hover:text-[#2563EB] transition-colors"
                  >
                    <GithubIcon size={20} />
                  </a>

                  <a
                    href={personal.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 text-[#cbd5e1] hover:text-[#2563EB] transition-colors"
                  >
                    <LinkedinIcon size={20} />
                  </a>

                  <a
                    href={personal.links.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode"
                    className="p-2 text-[#cbd5e1] hover:text-[#f59e0b] transition-colors"
                  >
                    <Code2 size={20} />
                  </a>
                </div>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#contact");
                  }}
                  className="w-full px-4 py-3 text-[15px] font-medium text-white bg-[#2563EB] rounded-lg hover:bg-[#1d4ed8] transition-colors text-center"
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
