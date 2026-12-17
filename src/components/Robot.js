"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";

// Small helper robot: greets the visitor, opens a quick "jump to section" popup.
// R.image = optional picture (from the dashboard) shown instead of the drawn robot.
export default function Robot({ c }) {
  const R = c.ROBOT;
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  useEffect(() => { setBroken(false); }, [R?.image]);
  if (!R || !R.items?.length) return null;
  const photo = R.image && !broken ? R.image : "";
  return (
    <>
      {open && <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="fixed inset-0 z-40 cursor-default bg-brown/25" />}
      {open && (
        <div role="dialog" aria-label={R.title} className="bot-pop fixed bottom-[92px] right-4 z-50 w-[min(92vw,340px)] rounded-[26px] border border-line bg-cream p-4 shadow-card">
          <div className="flex items-start justify-between gap-3">
            <p className="font-serif text-[21px] leading-[1.15] text-brown">{R.title}</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brown shadow-soft"><Icon n="close" className="h-4 w-4" /></button>
          </div>
          <ul className="mt-3 grid gap-2">
            {R.items.map((it) => (
              <li key={it.label + it.href}>
                <a href={it.href} onClick={() => setOpen(false)} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-3 transition hover:border-clay">
                  <span><span className="block text-[15.5px] font-semibold text-brown">{it.label}</span>{it.text && <span className="block text-[13px] leading-[1.35] text-ink/70">{it.text}</span>}</span>
                  <Icon n="arrow" className="h-[18px] w-[18px] shrink-0 text-wine" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="fixed bottom-5 right-4 z-50 flex items-end gap-2">
        {!open && R.bubble && (
          <div aria-hidden="true" className="bot-bubble relative mb-6 max-w-[210px] rounded-2xl rounded-br-sm bg-white px-3.5 py-2.5 text-[13.5px] leading-[1.35] text-brown shadow-card">
            <b className="block font-semibold">{R.bubble}</b>
            {R.hint && <span className="font-hand text-[18px] leading-none text-clay">{R.hint}</span>}
          </div>
        )}
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={R.title} className="bot grid h-16 w-16 place-items-center overflow-hidden rounded-full border-2 border-cream bg-sand shadow-card transition hover:scale-105 active:scale-95">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" width="64" height="64" decoding="async" onError={() => setBroken(true)} className="h-full w-full object-cover" />
          ) : (
            <svg viewBox="0 0 64 64" className="h-[52px] w-[52px]" aria-hidden="true">
              <path d="M12 60c0-9 8-14 20-14s20 5 20 14z" fill="#8c2a3b" />
              <path d="M12 34c-2-17 8-25 20-25s22 8 20 25c-1 10 1 16 4 20-8 2-14-1-16-6H24c-2 5-8 8-16 6 3-4 5-10 4-20z" fill="#3a2216" />
              <rect x="27" y="40" width="10" height="9" rx="4" fill="#e7b48c" />
              <ellipse cx="32" cy="31" rx="15" ry="17" fill="#f2c7a3" />
              <path d="M16 29c1-12 9-17 17-16 8 0 14 5 15 16-5-3-9-8-12-11-3 5-9 9-20 11z" fill="#3a2216" />
              <path d="M17 19c4-6 10-8 15-8" fill="none" stroke="#d4a84c" strokeWidth="2.6" strokeLinecap="round" />
              <g className="bot-eyes"><ellipse cx="25.500" cy="32" rx="2" ry="2.600" fill="#2a1710" /><ellipse cx="38.500" cy="32" rx="2" ry="2.600" fill="#2a1710" /></g>
              <path d="M22.500 28.500q3-2.200 6 0M35.500 28.500q3-2.200 6 0" fill="none" stroke="#2a1710" strokeWidth="1.400" strokeLinecap="round" />
              <ellipse cx="21" cy="37.500" rx="3" ry="2" fill="#f0968a" opacity=".55" /><ellipse cx="43" cy="37.500" rx="3" ry="2" fill="#f0968a" opacity=".55" />
              <path d="M27.500 40.500q4.500 4 9 0" fill="none" stroke="#a8433f" strokeWidth="1.800" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}