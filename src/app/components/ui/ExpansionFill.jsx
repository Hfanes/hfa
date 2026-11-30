// Mouse position inside the hovered element, from 0 to 1 on each axis.
// Used as the point the fill grows from (on enter) and shrinks to (on leave).
export function getRelativePosition(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  return { x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) };
}

// A circle of colour that grows from the mouse position to cover its parent.
// The animation is a plain CSS transition on clip-path: React only switches
// isActive, and the browser animates between the two circles.
export default function ExpansionFill({
  isActive = false,
  originX = 0.5,
  originY = 0.5,
  fillColor = "",
}) {
  // 150% radius is enough to cover the whole element from any corner.
  const radius = isActive ? "150%" : "0%";

  return (
    <div
      className={`absolute inset-0 pointer-events-none transition-[clip-path] duration-300 ease-out ${fillColor}`}
      style={{
        clipPath: `circle(${radius} at ${originX * 100}% ${originY * 100}%)`,
      }}
    />
  );
}
