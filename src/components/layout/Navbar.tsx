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
    <header className="fixed left-0 right-0 top-6 z-50 flex justify-center">
      <nav
        aria-label="Primary navigation"
        className={`flex h-16 w-[1120px] items-center justify-between rounded-full px-4 transition duration-300 ${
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

        <div className="flex items-center gap-8 text-sm font-medium text-slate-300">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="transition hover:text-white">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ButtonLink href="https://github.com" variant="ghost" target="_blank" rel="noreferrer">
            GitHub
          </ButtonLink>
          <ButtonLink href="#get-started">Get Started</ButtonLink>
        </div>
      </nav>
    </header>
  );
}
