import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TechText from "./TechText";
import { personal } from "../data/personal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Code2, Menu, X } from "lucide-react";
import { ExternalLink } from "lucide-react";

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
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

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

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleClickOutside = (e) => {
      if (
        menuOpen &&
        e.target.closest("[data-menu-panel]") === null &&
        e.target.closest("[data-menu-button]") === null
      ) {
        setMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const goTo = (event, href) => {
    event.preventDefault();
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
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-colors duration-300 bg-[#0a0a0a]/90 border-b border-white/10 shadow-sm`}
      >
        <div className="mx-auto flex h-16 w-[calc(100%-48px)] max-w-[1160px] items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="relative flex h-10 w-[150px] sm:w-[190px] shrink-0 items-center">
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
              color="#FFFFFF"
              accentColor="#FFFFFF"
              align="left"
              reach={200}
              softness={0.7}
              lineStyle="dashed"
              strokeWidth={1.5}
              speed={1}
              bounce={0.4}
              selection={false}
              labels={false}
              draggable
              sweep={false}
              className="h-full w-full"
            />
          </a>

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

          {/* Desktop icons + CTA */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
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
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d4edL]"
            >
              Let's Connect <ExternalLink size={13} />
            </a>
          </div>

          {/* Mobile: Connect button + menu button */}
          <div className="lg:hidden items-center gap-1.5">
            <a
              href="#contact"
              onClick={(e) => goTo(e, "#contact")}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-sm font-medium text-white transition-colors"
            >
              Connect <ExternalLink size={13} />
            </a>
            <button
              data-menu-button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-[#1a1a1a] transition-colors"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-menu-panel
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-0 right-0 z-50 bg-[#000000]/95 backdrop-blur-sm border-b border-white/10"
          >
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`block w-full h-12 px-4 py-3 text-sm font-medium transition-colors ${activeSection === href.slice(1) ? "text-[#2563EB] bg-[#2563EB]/10" : "text-[#cbd5e1] hover:bg-[#1a1a1a] hover:text-[#2563EB]"}`}
              >
                {label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
