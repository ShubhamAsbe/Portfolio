"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

/** Tracks which home page section currently sits under the header. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      let current = navigation[0].id;
      for (const { id } of navigation) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atEnd ? navigation[navigation.length - 1].id : current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [enabled]);

  return enabled ? active : "projects";
}

export function Header() {
  const isHome = usePathname() === "/";
  const active = useActiveSection(isHome);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/#home" className="rounded-md py-2 font-semibold tracking-tight">
          {profile.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={cn(
                      "relative block rounded-md px-3 py-2.5 text-sm transition-colors hover:text-text",
                      active === id ? "text-text" : "text-muted",
                    )}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-[0.7rem] h-px bg-accent transition-opacity duration-300",
                        active === id ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2.5 grid size-11 place-items-center rounded-lg text-text transition-colors hover:bg-raised lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <ul className="container-page py-4">
              {navigation.map(({ id, label }) => (
                <li key={id} className="border-b border-line last:border-0">
                  <Link
                    href={`/#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    onClick={() => {
                      // Release the scroll lock now, so the jump to the section works.
                      document.body.style.overflow = "";
                      setOpen(false);
                    }}
                    className={cn(
                      "flex min-h-13 items-center text-lg",
                      active === id ? "text-accent" : "text-text",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
