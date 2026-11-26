"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigation } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-sm">
      <Container>
        <nav
          className="flex h-[72px] items-center justify-between"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className="display text-xl font-bold tracking-[-.08em] text-primary"
          >
            NOVARA
            <span className="text-accent">®</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle />
            <Button href="#contact" size="sm">
              Let&apos;s Talk
            </Button>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              className="flex size-10 items-center justify-center border border-line text-primary"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-navigation"
              className="border-t border-line py-5 md:hidden"
              initial={reduced ? false : { opacity: 0, height: 0 }}
              animate={reduced ? undefined : { opacity: 1, height: "auto" }}
              exit={reduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 text-lg text-primary"
                >
                  {item.label}
                </a>
              ))}
              <Button
                href="#contact"
                className="mt-5 w-full"
                onClick={() => setOpen(false)}
              >
                Let&apos;s Talk
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
