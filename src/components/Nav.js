"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function Nav({ c }) {
  const { SITE, NAV } = c;
  const [open, setOpen] = useState(false);
  return (
    <header className="site-head fixed inset-x-0 top-0 z-50 text-cream backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between">
        <a href="#top" className="min-w-0 leading-none" aria-label={SITE.name}>
          <span className="block font-serif text-[24px] tracking-[-.01em]">{SITE.name}</span>
          <span className="mt-1 block truncate text-[12.5px] text-cream/90 xl:hidden">{SITE.role}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {NAV.map((n) => <a key={n.href} href={n.href} className="text-[14px] font-medium text-cream/85 transition-colors hover:text-gold">{n.label}</a>)}
        </nav>
        <a href="#contact" className="hidden h-10 items-center rounded-full bg-white px-6 text-[14.5px] font-semibold text-deep transition hover:bg-gold xl:inline-flex">Contact me</a>
        <button type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 bg-white/15 transition active:scale-90 xl:hidden"><Icon n={open ? "close" : "menu"} /></button>
      </div>
      <div id="menu" className={`absolute inset-x-0 top-full grid overflow-hidden bg-brown/97 transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] xl:hidden ${open ? "grid-rows-[1fr] shadow-[0_24px_40px_-20px_rgba(0,0,0,.6)]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0">
          <nav aria-label="Mobile" className="wrap flex flex-col pb-3">
            {NAV.map((n, i) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }} className={`border-t border-white/10 py-3.5 text-[17px] font-medium transition duration-500 ${open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>{n.label}</a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
