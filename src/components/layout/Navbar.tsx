"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";

const navLinks = ["Docs", "Contracts", "Examples", "Roadmap"];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4 sm:top-6 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex min-h-16 w-full max-w-6xl flex-wrap items-center justify-between gap-3 rounded-3xl px-4 py-3 transition duration-300 sm:rounded-full ${
          isScrolled
            ? "border border-white/15 bg-white/10 shadow-2xl shadow-slate-950/30 backdrop-blur-xl"
            : "border border-transparent bg-transparent"
        }`}
      >
        <a href="#hero" className="flex items-center gap-3" aria-label="Soroban Lab home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-300 text-sm font-black text-slate-950">
            SL
          </span>
          <span className="text-base font-semibold tracking-tight text-white">Soroban Lab</span>
        </a>

        <div className="order-3 flex w-full items-center justify-center gap-4 text-xs font-medium text-slate-300 sm:order-none sm:w-auto sm:gap-8 sm:text-sm">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="transition hover:text-white">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href="https://github.com" variant="ghost" target="_blank" rel="noreferrer">
            GitHub
          </ButtonLink>
          <ButtonLink href="#get-started">Get Started</ButtonLink>
        </div>
      </nav>
    </header>
  );
}
