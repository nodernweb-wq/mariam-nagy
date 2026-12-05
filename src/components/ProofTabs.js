"use client";
import { useState } from "react";

export default function ProofTabs({ tabs, shots }) {
  const [id, setId] = useState(tabs[0].id);
  const t = tabs.find((x) => x.id === id) || tabs[0];
  return (
    <div className="mt-4">
      <div role="tablist" aria-label="Platform" className="inline-flex rounded-[14px] border border-line bg-cream p-1">
        {tabs.map((x) => (
          <button key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={x.id === id} aria-controls="proof-panel" onClick={() => setId(x.id)} className={`h-10 rounded-[10px] px-6 text-[15px] font-semibold transition duration-300 ${x.id === id ? "bg-brown text-cream" : "text-brown hover:bg-white"}`}>{x.label}</button>
        ))}
      </div>
      <div key={id} id="proof-panel" role="tabpanel" aria-labelledby={`tab-${id}`}>
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {t.stats.map((s, i) => (
            <li key={i} className="pop rounded-[18px] border border-line bg-cream px-1 py-3.5 text-center" style={{ "--i": i }}>
              <p className="font-serif text-[28px] leading-none text-brown">{s.value}</p>
              <p className="mt-1.5 text-[13.5px] text-ink/85">{s.unit}</p>
              <p className="mt-1.5 font-mono text-[11.5px] text-wine">{s.note}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {t.shots.map((s, i) => (
            <li key={i} className="pop rounded-2xl border border-line bg-cream p-1.5 shadow-soft" style={{ "--i": i + 3 }}>
              <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-[#18181b] lg:aspect-[16/10]">{shots[`${t.id}-${i}`]}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
