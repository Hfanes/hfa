"use client";

import { useState, useCallback, useEffect } from "react";
import ExpansionFill, {
  getRelativePosition,
} from "@/components/ui/ExpansionFill";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, scrollToSection } from "./navItems";
import useActiveSection from "./useActiveSection";

// "/" -> "/" (the hero), "/#about" -> "about"
const sectionIds = navItems.map((item) => item.href.replace("/#", ""));

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [expansionStates, setExpansionStates] = useState({});
  const [navbarExpanded, setNavbarExpanded] = useState(false);
  const [navbarCollapsedAtTop, setNavbarCollapsedAtTop] = useState(false);
  const activeSection = useActiveSection(sectionIds, pathname === "/");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      setIsScrolled(scrollY > 100);
      if (scrollY > 100) {
        setNavbarExpanded(false);
      }

      if (scrollY === 0) {
        setNavbarCollapsedAtTop(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Each link has its own fill: { isActive, x, y }, keyed by index.
  const handleMouseEnter = useCallback(
    (index, event) => {
      // If navbar is collapsed and not yet expanded, expand it first
      if (isScrolled && !navbarExpanded) {
        setNavbarExpanded(true);
      }

      const origin = getRelativePosition(event);
      setExpansionStates((prev) => ({
        ...prev,
        [index]: { isActive: true, ...origin },
      }));
    },
    [isScrolled, navbarExpanded],
  );

  const handleMouseLeave = useCallback((index, event) => {
    const origin = getRelativePosition(event);
    setExpansionStates((prev) => ({
      ...prev,
      [index]: { isActive: false, ...origin },
    }));
  }, []);

  const handleNavbarMouseEnter = useCallback(() => {
    if (!isScrolled && navbarCollapsedAtTop) {
      setNavbarCollapsedAtTop(false);
    }
  }, [isScrolled, navbarCollapsedAtTop]);

  const handleNavbarMouseLeave = useCallback(() => {
    if (!isScrolled) {
      setNavbarCollapsedAtTop(true);
    } else {
      setNavbarExpanded(false);
    }
  }, [isScrolled]);

  // Same for every item, so it is computed once instead of inside the map.
  const shouldBeExpanded =
    (isScrolled && navbarExpanded) || (!isScrolled && !navbarCollapsedAtTop);

  return (
    <nav
      className="fixed top-8 right-8 z-50 transition-transform duration-500 ease-out"
      onMouseEnter={handleNavbarMouseEnter}
      onMouseLeave={handleNavbarMouseLeave}
    >
      <ul className="flex flex-col space-y-3 items-end">
        {navItems.map((item, index) => {
          const fill = expansionStates[index];
          // The section on screen keeps its label even when the navbar is collapsed.
          const isCurrent = activeSection === sectionIds[index];
          const isExpanded = shouldBeExpanded || isCurrent;

          return (
            <li key={item.label} className="relative self-end">
              <Link
                scroll={false}
                href={item.href}
                onClick={(e) => scrollToSection(item.href, pathname, e)}
                className={`
                    relative flex items-center justify-center overflow-hidden
                    transition-[width,height,padding,transform] duration-500 ease-out cursor-none
                    ${isExpanded ? "px-6" : ""}
                    ${item.color}
                    transform hover:scale-110
                  `}
                aria-current={isCurrent ? "location" : undefined}
                style={{
                  width: isExpanded
                    ? `${Math.max(item.label.length * 10 + 16, 80)}px`
                    : "42px",
                  height: "42px",
                }}
                onMouseEnter={(e) => handleMouseEnter(index, e)}
                onMouseLeave={(e) => handleMouseLeave(index, e)}
              >
                {/* Fill in the theme text colour, same as the cursor square:
                    dark on the light theme, light on the dark theme. */}
                <ExpansionFill
                  isActive={fill?.isActive ?? false}
                  originX={fill?.x ?? 0.5}
                  originY={fill?.y ?? 0.5}
                  fillColor="bg-whitetheme"
                />

                {/* The label is always in the HTML so the link keeps its name for
                    screen readers; when collapsed it is only hidden visually (sr-only). */}
                <span
                  className={
                    isExpanded
                      ? `font-bold text-lg whitespace-nowrap relative z-10 transition-colors duration-300 ${
                          // On top of the fill the text takes the page background
                          // colour, so it stays readable in both themes.
                          fill?.isActive ? "text-blacktheme" : "text-white"
                        }`
                      : "sr-only"
                  }
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
