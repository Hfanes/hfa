"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import React from "react";
import ThemeToggle from "../ui/ThemeToggle";
import { EMAIL_HREF } from "@/constants/index";
import { OPEN_EVENT } from "../ui/CommandPalette";

export default function LeftNavbar({ variant = "desktop" }) {
  const isMobile = variant === "mobile";

  return (
    <nav className={isMobile ? "" : "fixed top-8 left-8 p-3 z-[100]"}>
      <div
        className={`flex items-center justify-center gap-4 default-cursor ${
          isMobile ? "" : "flex-col"
        }`}
      >
        <ThemeToggle />
        <a
          className="cursor-pointer transition-transform duration-300 hover:scale-110"
          href="https://github.com/Hfanes"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my GitHub profile"
        >
          <FaGithub size={24} />
        </a>
        <a
          className="cursor-pointer transition-transform duration-300 hover:scale-110"
          href="https://www.linkedin.com/in/hugofanes/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my Linkedin profile"
        >
          <FaLinkedin size={24} />
        </a>
        <a
          className="cursor-pointer transition-transform duration-300 hover:scale-110"
          href="https://x.com/hfa_dev"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my twitter profile"
        >
          <FaXTwitter size={24} />
        </a>
        <a
          className="cursor-pointer transition-transform duration-300 hover:scale-110"
          href={EMAIL_HREF}
          aria-label="Send me an email"
        >
          <IoMdMail size={24} />
        </a>
        {/* Keyboard users open it with ⌘K / Ctrl K; this button shows it exists. */}
        {!isMobile && (
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
            aria-label="Open command palette"
            className="cursor-pointer border-2 border-current px-1 text-xs transition-transform duration-300 hover:scale-110"
          >
            ⌘K
          </button>
        )}
      </div>
    </nav>
  );
}
