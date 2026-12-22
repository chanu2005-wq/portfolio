import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Code2, Monitor, Folder, BookOpen, Mail, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import TechText from "./TechText";
import StaggeredMenu from "./StaggeredMenu";
import Dock from "./Dock";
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

const staggeredSocials = socials.map(({ label, href }) => ({
  label,
  link: href,
}));

const dockIcons = {
  Home,
  About: User,
  Skills: Code2,
  Experience: Monitor,
  Projects: Folder,
  Education: BookOpen,
  Contact: Mail,
};

const dockItems = navLinks.map(({ label, href }) => {
  const Icon = dockIcons[label] || Code2;
  return {
    label,
    icon: <Icon size={17} />,
    link: href,
    onClick: () => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    },
  };
});

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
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
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const linkColor = (href) =>
    activeSection === href.slice(1)
      ? "text-[#2563EB] bg-[#2563EB]/10"
      : "text-[#cbd5e1] hover:text-[#2563EB] hover:bg-[#1a1a1a]";

  const staggeredItems = navLinks.map(({ label, href }) => ({
    label,
    link: href,
    active: activeSection === href.slice(1),
  }));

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
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Let's Connect <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Dock — floating bar (lg and up only, shown when not on Home) */}
      <AnimatePresence>
        {activeSection !== "home" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:block fixed bottom-4 left-0 right-0 z-40 pointer-events-none"
          >
            <Dock
              items={dockItems.map((item) => ({
                ...item,
                active: activeSection === item.link.slice(1),
              }))}
              position="bottom"
              theme="dark"
              baseItemSize={44}
              magnification={60}
              panelHeight={60}
              gap={8}
              roundness={0.5}
              accentColor="#2563EB"
              autoHide={false}
              showLabels
              showBadges={false}
              className="pointer-events-auto mx-auto"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu — StaggeredMenu (below lg only) */}
      <style>{`
        .staggered-menu-wrapper {
          z-index: 70 !important;
        }
        .staggered-menu-wrapper.fixed-wrapper {
          z-index: 70 !important;
        }
        .staggered-menu-header {
          height: 64px !important;
          padding-top: 0 !important;
          padding-right: 1.5rem !important;
          align-items: center !important;
          justify-content: flex-end !important;
          background: transparent !important;
        }
        .staggered-menu-header .sm-logo {
          display: none !important;
        }
        .sm-toggle {
          color: #ffffff !important;
        }
        .staggered-menu-panel {
          background: #000000 !important;
          border-left: 1px solid rgba(255,255,255,0.1) !important;
        }
        .sm-panel-item {
          color: #cbd5e1 !important;
        }
        .sm-panel-item:hover,
        .sm-panel-item[data-active] {
          color: #2563EB !important;
        }
        .sm-panel-list[data-numbering] .sm-panel-item::after {
          color: rgba(37,99,235,0.7) !important;
        }
        .sm-socials-title {
          color: rgba(37,99,235,0.7) !important;
        }
        .sm-socials-link {
          color: #cbd5e1 !important;
          font-family: inherit !important;
        }
        .sm-socials-link:hover {
          color: #2563EB !important;
        }
      `}</style>
      <StaggeredMenu
        position="right"
        colors={["#0a0a0a", "#1e3fd8"]}
        items={staggeredItems}
        socialItems={staggeredSocials}
        displaySocials
        displayItemNumbering
        menuButtonColor="#ffffff"
        openMenuButtonColor="#fff"
        accentColor="#2563EB"
        changeMenuColorOnOpen
        isFixed
        className="z-[70]"
      />
    </>
  );
}
