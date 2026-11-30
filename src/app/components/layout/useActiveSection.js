"use client";

import { useEffect, useState } from "react";

// Returns the id of the section currently on screen, or null.
//
// Active = the last section whose top has passed the middle of the screen.
// At the very bottom of the page the last section wins: contact is short and
// would otherwise never reach the middle.
export default function useActiveSection(ids, enabled = true) {
  const [activeId, setActiveId] = useState(null);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;

    const sections = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (sections.length === 0) return;

    let frame = null;
    const update = () => {
      frame = null;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      let current = sections[0];
      if (atBottom) {
        current = sections.at(-1);
      } else {
        const middle = window.innerHeight / 2;
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= middle) current = section;
        }
      }
      setActiveId(current.id);
    };

    // At most one update per frame while scrolling.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [key, enabled]);

  // Off other pages (e.g. /projects) nothing is active.
  return enabled ? activeId : null;
}
