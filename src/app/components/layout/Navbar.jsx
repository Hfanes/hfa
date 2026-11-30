"use client";

import { useState, useCallback, useEffect } from "react";
import ExpansionFill from "@/components/ui/ExpansionFill";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, scrollToSection } from "./navItems";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [expansionStates, setExpansionStates] = useState({});
  const [navbarExpanded, setNavbarExpanded] = useState(false);
  const [navbarCollapsedAtTop, setNavbarCollapsedAtTop] = useState(false);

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

  // Mouse position relative to a nav item (for animation origin).
  const getRelativePosition = useCallback((element, clientX, clientY) => {
    const rect = element.getBoundingClientRect();
    const relativeX = (clientX - rect.left) / rect.width;
    const relativeY = (clientY - rect.top) / rect.height;
    return {
      relativeX: Math.max(0, Math.min(1, relativeX)),
      relativeY: Math.max(0, Math.min(1, relativeY)),
    };
  }, []);

  const handleMouseEnter = useCallback(
    (index, event) => {
      const element = event.currentTarget;
      const { relativeX, relativeY } = getRelativePosition(
        element,
        event.clientX,
        event.clientY,
      );

      // If navbar is collapsed and not yet expanded, expand it first
      if (isScrolled && !navbarExpanded) {
        setNavbarExpanded(true);
      }

      setExpansionStates((prev) => ({
        ...prev,
        [index]: {
          isActive: true,
          originX: relativeX,
          originY: relativeY,
          scale: 1,
          isExpanding: false,
        },
      }));
    },
    [getRelativePosition, isScrolled, navbarExpanded],
  );

  const handleMouseLeave = useCallback(
    (index, event) => {
      const element = event.currentTarget;
      const { relativeX, relativeY } = getRelativePosition(
        element,
        event.clientX,
        event.clientY,
      );

      setExpansionStates((prev) => ({
        ...prev,
        [index]: {
          ...prev[index],
          exitX: relativeX,
          exitY: relativeY,
          isActive: false,
          isContracting: true,
          scale: 0,
        },
      }));
    },
    [getRelativePosition],
  );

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
          const expansionState = expansionStates[index];
          const isActive = expansionState?.isActive || false;
          const scale = expansionState?.scale || 0;
          const isContracting = expansionState?.isContracting || false;

          const currentOriginX = isContracting
            ? (expansionState?.exitX ?? expansionState?.originX ?? 0.5)
            : (expansionState?.originX ?? 0.5);
          const currentOriginY = isContracting
            ? (expansionState?.exitY ?? expansionState?.originY ?? 0.5)
            : (expansionState?.originY ?? 0.5);

          return (
            <li key={item.label} className="relative self-end">
              <Link
                scroll={false}
                href={item.href}
                onClick={(e) => scrollToSection(item.href, pathname, e)}
                className={`
                    relative flex items-center justify-center overflow-hidden
                    transition-[width,height,padding,transform] duration-500 ease-out cursor-none
                    ${shouldBeExpanded ? "px-6" : ""}
                    ${item.color}
                    transform hover:scale-110
                  `}
                style={{
                  width: shouldBeExpanded
                    ? `${Math.max(item.label.length * 10 + 16, 80)}px`
                    : "42px",
                  height: "42px",
                }}
                onMouseEnter={(e) => handleMouseEnter(index, e)}
                onMouseLeave={(e) => handleMouseLeave(index, e)}
              >
                {/* Black expansion fill */}
                <ExpansionFill
                  isActive={isActive}
                  scale={scale}
                  originX={currentOriginX}
                  originY={currentOriginY}
                  fillColor="bg-black"
                />

                {/* The label is always in the HTML so the link keeps its name for
                    screen readers; when collapsed it is only hidden visually (sr-only). */}
                <span
                  className={
                    shouldBeExpanded
                      ? "text-white font-bold text-lg whitespace-nowrap relative z-10"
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
