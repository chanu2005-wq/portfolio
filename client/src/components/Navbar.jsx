import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, User, Code2, Monitor, Folder, BookOpen, Mail, ExternalLink } from "lucide-react";
import TechText from "./TechText";
import { personal } from "../data/personal";
import Dock from "./Dock";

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
  const [activeSection, setActiveSection] = useState("home");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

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
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goTo = (event, href) => {
    event.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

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
              draggable
              sweep
              className="h-auto w-full"
            />
          </div>

          {/* Icons + "Let's Connect" between sm and lg */}
          <div className="md:flex lg:hidden items-center gap-3">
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

          {/* Desktop: icons + CTA */}
          <div className="lg:flex items-center gap-3">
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

          {/* Mobile: just "Connect" button */}
          <div className="lg:hidden items-center gap-1.5">
            <a
              href="#contact"
              onClick={(e) => goTo(e, "#contact")}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-sm font-medium text-white transition-colors"
            >
              Connect <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Dock — always visible, outside <motion.nav> */}
      <div className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-0 right-0 z-40 pointer-events-none">
        <Dock
          items={dockItems.map((item) => ({
            ...item,
            active: activeSection === item.link.slice(1),
          }))}
          position="bottom"
          theme="dark"
          baseItemSize={isMobile ? 38 : 44}
          magnification={isMobile ? 38 : 60}
          gap={isMobile ? 4 : 8}
          panelHeight={isMobile ? 54 : 60}
          roundness={0.5}
          accentColor="#2563EB"
          autoHide={false}
          showLabels
          showBadges={false}
          className="pointer-events-auto mx-auto"
        />
      </div>
    </>
  );
}