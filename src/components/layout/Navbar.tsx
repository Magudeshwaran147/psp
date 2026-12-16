
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/common/Logo";
import { buttonClass } from "@/components/common/ui";
import { navigation, esgLinks } from "@/data/company";
import { cn } from "@/lib/utils";
import { ESGPolicy } from "../../routes/ESGPolicy";

const isActive = (pathname: string, to: string) =>
  to === "/" ? pathname === "/" : pathname.startsWith(to);

type Theme = "dark" | "light";

export function Navbar() {
  const { pathname } = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [esgOpen, setEsgOpen] = useState(false);

  // ESG hover timer
  const esgHoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear ESG hover timer
  const clearEsgTimer = () => {
    if (esgHoverTimer.current) {
      clearTimeout(esgHoverTimer.current);
      esgHoverTimer.current = null;
    }
  };

  // Open ESG submenu with delay
  const handleEsgMouseEnter = () => {
    clearEsgTimer();

    esgHoverTimer.current = setTimeout(() => {
      setEsgOpen(true);
      esgHoverTimer.current = null;
    }, 100);
  };

  // Close ESG submenu with delay
  const handleEsgMouseLeave = () => {
    clearEsgTimer();

    esgHoverTimer.current = setTimeout(() => {
      setEsgOpen(false);
      esgHoverTimer.current = null;
    }, 400);
  };

  // Theme state - Dark mode is default
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem("psp-theme");

      return savedTheme === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  // Apply theme globally and save preference
  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");

    root.style.colorScheme = theme;

    try {
      localStorage.setItem("psp-theme", theme);
    } catch {
      // Continue working if localStorage is unavailable
    }
  }, [theme]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    clearEsgTimer();
    setOpen(false);
    setEsgOpen(false);
  }, [pathname]);

  // Clean up hover timer on unmount
  useEffect(() => {
    return () => {
      clearEsgTimer();
    };
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Toggle ESG manually
  const toggleEsg = () => {
    clearEsgTimer();
    setEsgOpen((prev) => !prev);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        scrolled || open
          ? "glass border-border"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-5 sm:px-8">

        {/* Logo */}
        <Link
          to="/"
          aria-label="Precision Spring Products: home"
          className="shrink-0 [&_img]:h-26 [&_img]:w-26"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-0 xl:flex"
        >
          {navigation.map((item) => {
            const active = isActive(pathname, item.to);

            if (item.label === "ESG") {
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={handleEsgMouseEnter}
                  onMouseLeave={handleEsgMouseLeave}
                >
                  <button
                    type="button"
                    onClick={toggleEsg}
                    aria-expanded={esgOpen}
                    className={cn(
                      "flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors",
                      active || pathname.startsWith("/esg")
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    ESG

                    <ChevronDown
                      size={14}
                      className={cn(
                        "transition-transform duration-300",
                        esgOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {esgOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{
                          duration: 0.4,
                          ease: "easeInOut",
                        }}
                        className="absolute left-0 top-full z-50 mt-2 w-60 rounded-lg border border-border bg-card py-2 text-card-foreground shadow-xl"
                      >
                        {esgLinks.map((subItem) => (
                          <div key={subItem.to}>
                            {subItem.label === "Policies" ? (
                              <ESGPolicy />
                            ) : (
                              <Link
                                to={subItem.to}
                                className="block px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                              >
                                {subItem.label}
                              </Link>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap px-2.5 py-2 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}

                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">

         

          {/* Get a Quote */}
          <Link
            to="/request-quote"
            className={cn(
              buttonClass("primary"),
              "hidden sm:inline-flex"
            )}
          >
            Get a Quote
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground xl:hidden"
          >
            {open ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            // className="overflow-hidden border-t border-border bg-background xl:hidden"
            className="max-h-[calc(100dvh-80px)] overflow-y-auto overscroll-contain border-t border-border bg-background xl:hidden"
          >
            <ul className="mx-auto max-w-7xl px-5 py-4 pb-8 sm:px-8">

              {navigation.map((item, i) => {
                const active = isActive(pathname, item.to);

                if (item.label === "ESG") {
                  return (
                    <li
                      key={item.to}
                      className="border-b border-border"
                    >
                      <button
                        type="button"
                        onClick={toggleEsg}
                        aria-expanded={esgOpen}
                        className="flex w-full items-center justify-between py-4 font-display text-lg uppercase tracking-[0.08em] text-foreground"
                      >
                        ESG

                        <ChevronDown
                          size={18}
                          className={cn(
                            "transition-transform duration-300",
                            esgOpen && "rotate-180"
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {esgOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="overflow-hidden pl-4 pb-3"
                          >
                            {esgLinks.map((subItem) => (
                              <div
                                key={subItem.to}
                                className="py-1"
                              >
                                {subItem.label === "Policies" ? (
                                  <ESGPolicy />
                                ) : (
                                  <Link
                                    to={subItem.to}
                                    className="block px-3 py-3 text-sm text-muted-foreground transition-colors hover:text-primary"
                                  >
                                    {subItem.label}
                                  </Link>
                                )}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between border-b border-border py-4 font-display text-lg uppercase tracking-[0.08em]",
                        active
                          ? "text-accent"
                          : "text-foreground"
                      )}
                    >
                      {item.label}

                      <span className="tech-label">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}

              <li className="pt-5">
                <Link
                  to="/request-quote"
                  className={cn(
                    buttonClass("primary", "lg"),
                    "w-full"
                  )}
                >
                  Get a Quote
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
