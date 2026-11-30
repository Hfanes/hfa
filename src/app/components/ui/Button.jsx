"use client";
import { useState } from "react";
import ExpansionFill, { getRelativePosition } from "@/components/ui/ExpansionFill";

export default function Button({
  children,
  className = "",
  bgColor = "",
  textColor = "",
  fillColor = "",
  ...props
}) {
  const [isActive, setIsActive] = useState(false);
  const [origin, setOrigin] = useState({ x: 0.5, y: 0.5 });

  const BgColor = bgColor || "bg-gray-300";
  const TextColor = textColor || "text-black";
  const FillColor = fillColor || "bg-gray-400";

  // The fill grows from where the mouse came in and shrinks towards where it left.
  const handleMouseEnter = (e) => {
    setOrigin(getRelativePosition(e));
    setIsActive(true);
  };

  const handleMouseLeave = (e) => {
    setOrigin(getRelativePosition(e));
    setIsActive(false);
  };

  return (
    <div
      className={`inline-flex items-center justify-center p-4`}
      style={{ width: "fit-content" }}
      //To change cursor color
      data-cursor-color={FillColor}
    >
      {/* Rendered as a link: every use of Button navigates somewhere (mailto, CV),
          and an <a> inside a <button> is invalid HTML. */}
      <a
        className={`inline-block cursor-pointer border-3 border-black bg-gray-300 pb-2 transition-[padding,margin,transform,background-color] duration-100 ease-in-out active:pb-0 active:mb-2 active:translate-y-2 text-black font-bold text-sm sm:text-lg active:bg-gray-700 ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        <div
          className={`relative ${BgColor} ${TextColor} border-4 border-white py-1 px-2 flex items-center justify-center w-full h-full`}
        >
          <ExpansionFill
            isActive={isActive}
            originX={origin.x}
            originY={origin.y}
            fillColor={FillColor}
          />
          <span className="relative z-10 w-full h-full flex items-center justify-center">
            {children}
          </span>
        </div>
      </a>
    </div>
  );
}
