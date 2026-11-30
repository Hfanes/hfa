// Shared by the desktop Navbar and the MobileMenu so the links live in one place.
export const navItems = [
  { label: "Home", href: "/", color: "bg-deepBlue" },
  { label: "About", href: "/#about", color: "bg-deepPurple" },
  { label: "Projects", href: "/#projects", color: "bg-accentYellow" },
  { label: "Contact", href: "/#contact", color: "bg-brightPurple" },
];

// On the home page, scroll smoothly to the section instead of jumping.
// On any other page (e.g. /projects) do nothing and let <Link> navigate.
export function scrollToSection(href, pathname, event) {
  if (pathname !== "/") return;

  event.preventDefault();
  if (href === "/") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const sectionId = href.slice(2); // "/#about" -> "about"
  document
    .getElementById(sectionId)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
