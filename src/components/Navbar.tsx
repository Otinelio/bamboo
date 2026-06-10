import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BambooLogo } from "./BambooLogo";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reserve", label: "Reserve" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-primary-dark shadow-elevated" : "bg-transparent"
      }`}
      style={scrolled ? { boxShadow: "var(--shadow-elevated)" } : undefined}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <BambooLogo size={40} />
          <span className="font-serif text-2xl tracking-[0.15em] text-ivory">BAMBOO</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className="relative text-sm uppercase tracking-[0.12em] text-ivory/90 transition-colors hover:text-ivory"
              >
                {l.label}
                {active && <span className="absolute -bottom-1.5 left-0 h-px w-full bg-gold" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/reserve"
            className="hidden rounded-[2px] border border-transparent bg-primary px-5 py-2.5 text-xs uppercase tracking-[0.1em] text-ivory transition-colors hover:border-gold sm:inline-block"
          >
            Réserver une table
          </Link>
          <button
            className="text-ivory lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-primary-dark lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="border-b border-ivory/10 py-3 text-sm uppercase tracking-[0.12em] text-ivory/90"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/reserve"
                className="mt-3 rounded-[2px] bg-primary px-5 py-3 text-center text-xs uppercase tracking-[0.1em] text-ivory"
              >
                Réserver une table
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}