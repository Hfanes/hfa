"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, scrollToSection } from "./navItems";

export default function MobileMenu() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cascadeStates, setCascadeStates] = useState({});

  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      // Close animation - collapse to circles
      navItems.forEach((_, index) => {
        setTimeout(() => {
          setCascadeStates((prev) => ({
            ...prev,
            [index]: { isCollapsing: true },
          }));
        }, index * 100);
      });

      setTimeout(() => {
        setMobileMenuOpen(false);
        setCascadeStates({});
      }, navItems.length * 100 + 300);
    } else {
      // Open animation - expand from circles
      setMobileMenuOpen(true);
      navItems.forEach((_, index) => {
        setTimeout(() => {
          setCascadeStates((prev) => ({
            ...prev,
            [index]: { isExpanding: true },
          }));
        }, index * 150);
      });
    }
  };

  const handleNavClick = (item, event) => {
    scrollToSection(item.href, pathname, event);
    toggleMobileMenu();
  };

  return (
    <div>
      {/* Mobile Menu Button */}
      <button
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-menu"
        onClick={toggleMobileMenu}
        className="p-3 transition-transform duration-300 text-whitetheme"
      >
        <AnimatePresence mode="wait" initial={false}>
          {mobileMenuOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <X size={26} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Menu size={26} />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav id="mobile-menu" className="fixed top-20 right-5 z-[90]">
          <ul className="flex flex-col space-y-4 items-end">
            {navItems.map((item, index) => {
              const cascadeState = cascadeStates[index];
              const isExpanding = cascadeState?.isExpanding;
              const isCollapsing = cascadeState?.isCollapsing;

              return (
                <li key={item.label} className="relative self-end">
                  <Link
                    href={item.href}
                    scroll={false}
                    onClick={(e) => handleNavClick(item, e)}
                    className={`
                      relative flex items-center justify-center overflow-hidden
                      transition-[width,height,padding,transform] duration-500 ease-out
                      text-white h-12
                      ${isExpanding ? "px-6" : ""}
                      ${item.color}
                      transform ${isExpanding ? "scale-100" : "scale-0"}
                      ${isCollapsing ? "scale-0" : ""}
                    `}
                    style={{
                      width: `${Math.max(item.label.length * 12, 80)}px`,
                    }}
                  >
                    <span
                      className={`
                        font-bold text-sm whitespace-nowrap
                        transition-[opacity,transform] duration-300
                        ${
                          isExpanding
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-4"
                        }
                      `}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
