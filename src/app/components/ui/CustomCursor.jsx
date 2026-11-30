"use client";

import { useEffect, useRef } from "react";

// Follows the theme: dark square on the light theme, light square on the dark one.
const DEFAULT_COLOR = "bg-whitetheme";

// A small square that trails the mouse on desktop.
//
// Everything here changes on every mouse move, so none of it is React state:
// setState would re-render the component dozens of times per second. Instead the
// values live in plain variables and the DOM node is updated directly, at most
// once per frame (requestAnimationFrame).
export default function CustomCursor() {
  const cursorRef = useRef(null);
  const squareRef = useRef(null);

  useEffect(() => {
    let frame = null;
    let x = 0;
    let y = 0;
    let color = DEFAULT_COLOR;
    let hidden = true; // stays hidden until the mouse first moves
    let hasPosition = false;

    const render = () => {
      frame = null;
      const cursor = cursorRef.current;
      const square = squareRef.current;
      if (!cursor || !square) return;

      // First appearance: jump straight to the mouse instead of sliding in from
      // the top-left corner (the transform transition would animate from 0,0).
      if (!hasPosition) {
        cursor.style.transition = "none";
        cursor.style.transform = `translate3d(${x - 6}px, ${y - 6}px, 0)`;
        cursor.getBoundingClientRect(); // apply the jump before turning transitions back on
        cursor.style.transition = "";
        hasPosition = true;
      } else {
        cursor.style.transform = `translate3d(${x - 6}px, ${y - 6}px, 0)`;
      }

      cursor.style.opacity = hidden ? "0" : "1";

      const squareClass = `w-3 h-3 shadow-lg ${color}`;
      if (square.className !== squareClass) square.className = squareClass;
    };

    const scheduleRender = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const handleMouseMove = (event) => {
      x = event.clientX;
      y = event.clientY;

      const target = event.target instanceof Element ? event.target : null;
      // Sections can set their own colour with data-cursor-color="bg-...".
      color =
        target?.closest("[data-cursor-color]")?.getAttribute("data-cursor-color") ||
        DEFAULT_COLOR;
      // Elements with .default-cursor (links, icons) show only the normal cursor.
      hidden = Boolean(target?.closest(".default-cursor"));

      scheduleRender();
    };

    // Hide the square when the mouse leaves the browser window.
    const handleMouseLeave = () => {
      hidden = true;
      scheduleRender();
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    // Only on lg screens and up: phones and tablets have no mouse to follow.
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="hidden lg:block fixed left-0 top-0 pointer-events-none z-[100] opacity-0 transition-[opacity,transform] duration-200 ease-out"
    >
      <div ref={squareRef} className={`w-3 h-3 shadow-lg ${DEFAULT_COLOR}`} />
    </div>
  );
}
