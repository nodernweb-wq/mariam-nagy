"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";

// `covers` = {id: server-rendered <Img/>} so next/image stays on the server.
const ratioOf = (v) => { const m = /^\s*(\d+(?:\.\d+)?)\s*[:x×/]\s*(\d+(?:\.\d+)?)\s*$/.exec(v || ""); if (!m) return "16 / 10"; const r = m[1] / m[2]; return r > 0.3 && r < 3.5 ? `${m[1]} / ${m[2]}` : "16 / 10"; };

const chip = (on) => `h-[42px] shrink-0 rounded-full border px-[18px] text-[15px] font-medium transition duration-300 active:scale-95 ${on ? "border-brown bg-brown text-cream" : "border-line bg-white text-brown hover:-translate-y-0.5"}`;
const chip2 = (on) => `h-9 shrink-0 rounded-full border px-4 text-[13.5px] font-medium transition duration-300 active:scale-95 ${on ? "border-clay bg-clay text-cream" : "border-line bg-white/70 text-brown hover:-translate-y-0.5"}`;

export default function Work({ covers, data: WORK }) {
  const [f, setF] = useState("all");
  const [sf, setSf] = useState("all");
  const [sel, setSel] = useState(null);
  const step = WORK.initial || 6;
  const [n, setN] = useState(step);
  const dlg = useRef(null);

  const mains = WORK.filters.filter((t) => t.id !== "all");
  const subs = (mains.find((t) => t.id === f)?.subs || []).filter((s) => s.id);
  const all = WORK.items.filter((w) => (f === "all" || w.cat === f) && (sf === "all" || w.sub === sf));
  const list = all.slice(0, n);
  const pickMain = (id) => { setF(id); setSf("all"); setN(step); };
  const pickSub = (id) => { setSf(id); setN(step); };
  const open = (w) => { setSel(w); requestAnimationFrame(() => dlg.current?.showModal()); };
  const close = () => { dlg.current?.close(); setSel(null); };

  return (
    <>
      <div role="tablist" aria-label="Filter work" className="no-scrollbar -mx-5 mt-4 flex gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        {[{ id: "all", label: WORK.allLabel || "All" }, ...mains].map((t) => (
          <button key={t.id} role="tab" aria-selected={f === t.id} onClick={() => pickMain(t.id)} className={chip(f === t.id)}>{t.label}</button>
        ))}
      </div>

      {subs.length > 0 && (
        <div key={f} role="tablist" aria-label="Filter sub category" className="pop no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {[{ id: "all", label: WORK.allLabel || "All" }, ...subs].map((t) => (
            <button key={t.id} role="tab" aria-selected={sf === t.id} onClick={() => pickSub(t.id)} className={chip2(sf === t.id)}>{t.label}</button>
          ))}
        </div>
      )}

      <ul key={`${f}-${sf}`} className="mt-5 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
        {list.map((w, i) => (
          <li key={w.id} className="pop mb-4 break-inside-avoid lg:mb-5" style={{ "--i": i % 4 }}>
            <button type="button" onClick={() => open(w)} aria-label={`Preview: ${w.title}`} className="group block w-full overflow-hidden rounded-[20px] bg-white text-left shadow-card transition duration-500 hover:-translate-y-1">
              <span className="relative block overflow-hidden bg-cream" style={{ aspectRatio: ratioOf(w.ratio) }}>
                <span className="absolute inset-0 transition duration-700 group-hover:scale-105">{covers[w.id]}</span>
                {w.type === "video" && w.video && <span className="absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center rounded-full bg-cream/95 text-brown shadow-soft"><Icon n="play" className="h-4 w-4" /></span>}
              </span>
              {(w.label || w.title || w.text) && (
                <span className="block px-[15px] pb-[18px] pt-[15px]">
                  {w.label && <span className="block font-mono text-[11.5px] uppercase tracking-[.08em] text-wine">{w.label}</span>}
                  {w.title && <span className={`${w.label ? "mt-2 " : ""}block font-serif text-[18.5px] leading-[1.2] text-brown`}>{w.title}</span>}
                  {w.text && <span className="mt-2 block text-[14.5px] leading-[1.45] text-ink/85">{w.text}</span>}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {all.length > step && (
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setN(n >= all.length ? step : n + step)} className="btn btn-clay !h-11 !px-8">{n >= all.length ? WORK.less || "Show less" : WORK.more || "Show more"}</button>
        </div>
      )}

      <dialog ref={dlg} onClose={() => setSel(null)} onClick={(e) => e.target === dlg.current && close()} aria-label={sel?.title || "Preview"} className="dlg m-auto w-[min(92vw,440px)] overflow-hidden rounded-3xl bg-white p-0 text-brown">
        {sel && (
          <div>
            <div className="relative max-h-[68vh] w-full bg-cream" style={{ aspectRatio: ratioOf(sel.ratio) }}>
              {sel.type === "video" && sel.video ? <video src={sel.video} controls autoPlay playsInline className="absolute inset-0 h-full w-full bg-black object-contain" /> : covers[sel.id]}
              <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream/95 text-brown shadow-soft"><Icon n="close" /></button>
            </div>
            {(sel.label || sel.title || sel.text || sel.href) && (
              <div className="p-5">
                {sel.label && <p className="font-mono text-[12px] uppercase tracking-[.08em] text-wine">{sel.label}</p>}
                {sel.title && <p className={`${sel.label ? "mt-2 " : ""}font-serif text-[24px] leading-[1.15]`}>{sel.title}</p>}
                {sel.text && <p className="mt-2 text-[15px] leading-[1.5] text-ink/85">{sel.text}</p>}
                {sel.href && <a href={sel.href} target="_blank" rel="noopener noreferrer" className="btn btn-clay mt-4 w-full">Open <Icon n="arrow" className="h-[18px] w-[18px]" /></a>}
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}