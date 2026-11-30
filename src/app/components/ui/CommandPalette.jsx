"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/contexts/ThemeProvider";
import { navItems } from "@/components/layout/navItems";
import { EMAIL_HREF, myProjects } from "@/constants/index";

const EMAIL = EMAIL_HREF.replace("mailto:", "");

// Other components (e.g. the ⌘K button in the left navbar) open the palette
// by dispatching this event, so they don't need shared state.
export const OPEN_EVENT = "open-command-palette";

export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const { isDark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const returnFocusRef = useRef(null);

  const openPalette = () => {
    returnFocusRef.current = document.activeElement;
    setQuery("");
    setActive(0);
    setCopied(false);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    returnFocusRef.current?.focus?.();
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((wasOpen) => {
          if (!wasOpen) {
            returnFocusRef.current = document.activeElement;
            setQuery("");
            setActive(0);
            setCopied(false);
          }
          return !wasOpen;
        });
      }
    };
    const onOpen = () => openPalette();
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const goTo = (href) => {
    if (pathname === "/" && href.startsWith("/#")) {
      document
        .getElementById(href.slice(2))
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (pathname === "/" && href === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push(href);
    }
  };

  const openUrl = (url) => window.open(url, "_blank", "noopener,noreferrer");

  // keepOpen: the action shows its own feedback inside the palette.
  const commands = useMemo(
    () => [
      ...navItems.map((item) => ({
        group: "Go to",
        label: item.label,
        run: () => goTo(item.href),
      })),
      { group: "Go to", label: "All projects", run: () => goTo("/projects") },
      ...myProjects
        .filter((p) => p.website || p.github)
        .map((p) => ({
          group: "Projects",
          label: p.title,
          run: () => openUrl(p.website || p.github),
        })),
      {
        group: "Actions",
        label: "Copy email",
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
          } catch {
            window.location.href = EMAIL_HREF;
          }
        },
      },
      {
        group: "Actions",
        label: "Download CV",
        run: () => openUrl("/Hugo_Anes_Resume.pdf"),
      },
      {
        group: "Actions",
        label: isDark ? "Switch to light theme" : "Switch to dark theme",
        run: toggleTheme,
      },
      { group: "Links", label: "GitHub", run: () => openUrl("https://github.com/Hfanes") },
      {
        group: "Links",
        label: "LinkedIn",
        run: () => openUrl("https://www.linkedin.com/in/hugofanes/"),
      },
      { group: "Links", label: "X / Twitter", run: () => openUrl("https://x.com/hfa_dev") },
    ],
    // goTo/openUrl only depend on pathname and router.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathname, router, isDark, toggleTheme],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.group} ${c.label}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  if (!open) return null;

  const runCommand = (command) => {
    if (!command) return;
    command.run();
    if (!command.keepOpen) close();
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) =>
        results.length ? (i - 1 + results.length) % results.length : 0,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      runCommand(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-black/50 px-4 pt-[15vh] default-cursor"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg border-3 border-whitetheme bg-blacktheme text-whitetheme shadow-[6px_6px_0_0] shadow-brightPurple"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Type a command or search…"
          aria-label="Search commands"
          aria-controls="command-results"
          aria-activedescendant={results[active] ? `command-${active}` : undefined}
          className="w-full border-b-3 border-whitetheme bg-transparent px-4 py-3 text-base outline-none"
        />
        <ul id="command-results" role="listbox" className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 && (
            <li className="px-4 py-2 text-sm opacity-60">No results.</li>
          )}
          {results.map((command, index) => {
            const isActive = index === active;
            const showGroup = index === 0 || results[index - 1].group !== command.group;
            return (
              <li key={`${command.group}-${command.label}`} role="presentation">
                {showGroup && (
                  <div className="px-4 pt-2 pb-1 text-xs text-brightPurple">
                    / {command.group.toLowerCase()}
                  </div>
                )}
                <div
                  id={`command-${index}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseMove={() => setActive(index)}
                  onClick={() => runCommand(command)}
                  className={`flex cursor-pointer items-center justify-between px-4 py-2 text-sm ${
                    isActive ? "bg-accentYellow text-deepBlue" : ""
                  }`}
                >
                  <span>
                    {command.label === "Copy email" && copied
                      ? "Copied to clipboard ✓"
                      : command.label}
                  </span>
                  {isActive && <kbd className="text-xs">↵</kbd>}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex gap-4 border-t-3 border-whitetheme px-4 py-2 text-xs opacity-70">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
