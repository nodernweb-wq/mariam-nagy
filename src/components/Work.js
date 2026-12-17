"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";

// `covers` = {id: server-rendered <Img/>} so next/image stays on the server.
const ratioOf = (v) => {
  const m = /^\s*(\d+(?:\.\d+)?)\s*[:x×/]\s*(\d+(?:\.\d+)?)\s*$/.exec(v || "");
  if (!m) return "16 / 10";
  const r = m[1] / m[2];
  return r > 0.3 && r < 3.5 ? `${m[1]} / ${m[2]}` : "16 / 10";
};

const chip = (on) =>
  `h-[42px] shrink-0 rounded-full border px-[18px] text-[15px] font-medium transition duration-300 active:scale-95 ${on ? "border-brown bg-brown text-cream" : "border-line bg-white text-brown hover:-translate-y-0.5"}`;
const chip2 = (on) =>
  `h-9 shrink-0 rounded-full border px-4 text-[13.5px] font-medium transition duration-300 active:scale-95 ${on ? "border-clay bg-clay text-cream" : "border-line bg-white/70 text-brown hover:-translate-y-0.5"}`;

const AI = {
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 12l7-7M17 5h2v2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5" />
      <path d="M16 5.8a3 3 0 0 1 0 5.4M17.5 14.3c1.7.5 2.7 2 3 4.7" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </>
  ),
  chess: (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M9 21h6M10 11c0 3-2 4-2 7h8c0-3-2-4-2-7" />
    </>
  ),
  clapper: (
    <>
      <rect x="3" y="9" width="18" height="11" rx="2" />
      <path d="M3 9l2-5 4 1-2 4M9 5l4 1-2 4M13 6l4 1-2 4" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.7-4 3.5-6 7-6s6.3 2 7 6" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  chart: <path d="M5 20v-6M11 20V6M17 20v-9M3 20h18" />,
};

function Rows({ rows }) {
  return (
    <ul className="mt-5 divide-y divide-brown/10 border-t border-brown/10">
      {rows.map((r, i) => {
        const lines = String(r.value || "")
          .split(/\r?\n/)
          .map((x) => x.trim())
          .filter(Boolean);
        return (
          <li key={i} className="flex items-center gap-3 py-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ecdfc8] text-brown">
              {r.iconImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={r.iconImage}
                  alt=""
                  width="24"
                  height="24"
                  className="h-6 w-6 object-contain"
                />
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {AI[r.icon] || AI.target}
                </svg>
              )}
            </span>
            <span className="w-[96px] shrink-0 break-words border-e border-brown/15 pe-3 font-mono text-[11px] uppercase leading-[1.35] tracking-[.06em] text-wine sm:w-[150px] sm:text-[12px]">
              {r.label}
            </span>
            {lines.length > 1 ? (
              <ul className="min-w-0 flex-1 space-y-1">
                {lines.map((l, k) => (
                  <li
                    key={k}
                    className="flex gap-2 text-[12.5px] leading-[1.35] text-ink/90 sm:text-[14px]"
                  >
                    <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {l}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="min-w-0 flex-1 text-[12.5px] leading-[1.4] text-ink/90 sm:text-[14px]">
                {lines[0]}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Work({ covers, data: WORK }) {
  const [f, setF] = useState("all");
  const [sf, setSf] = useState("all");
  const [sel, setSel] = useState(null);
  const [about, setAbout] = useState(false);
  const step = WORK.initial || 6;
  const [n, setN] = useState(step);
  const dlg = useRef(null);

  const mains = WORK.filters.filter((t) => t.id !== "all");
  const subs = (mains.find((t) => t.id === f)?.subs || []).filter((s) => s.id);
  const all = WORK.items.filter(
    (w) => (f === "all" || w.cat === f) && (sf === "all" || w.sub === sf),
  );
  const list = all.slice(0, n);
  const pickMain = (id) => {
    setF(id);
    setSf("all");
    setN(step);
  };
  const pickSub = (id) => {
    setSf(id);
    setN(step);
  };
  const open = (w) => {
    setSel(w);
    setAbout(false);
    requestAnimationFrame(() => dlg.current?.showModal());
  };
  const close = () => {
    dlg.current?.close();
    setSel(null);
    setAbout(false);
  };
  const rows = (sel?.details || []).filter((d) => d.label || d.value);
  const showAbout = about && rows.length > 0;

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter work"
        className="no-scrollbar -mx-5 mt-4 flex gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
      >
        {[{ id: "all", label: WORK.allLabel || "All" }, ...mains].map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={f === t.id}
            onClick={() => pickMain(t.id)}
            className={chip(f === t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subs.length > 0 && (
        <div
          key={f}
          role="tablist"
          aria-label="Filter sub category"
          className="pop no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0"
        >
          {[{ id: "all", label: WORK.allLabel || "All" }, ...subs].map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={sf === t.id}
              onClick={() => pickSub(t.id)}
              className={chip2(sf === t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <ul
        key={`${f}-${sf}`}
        className="mt-5 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5"
      >
        {list.map((w, i) => (
          <li
            key={w.id}
            className="pop mb-4 break-inside-avoid lg:mb-5"
            style={{ "--i": i % 4 }}
          >
            <button
              type="button"
              onClick={() => open(w)}
              aria-label={`Preview: ${w.title}`}
              className="group block w-full overflow-hidden rounded-[20px] bg-white text-left shadow-card transition duration-500 hover:-translate-y-1"
            >
              <span
                className="relative block overflow-hidden bg-cream"
                style={{ aspectRatio: ratioOf(w.ratio) }}
              >
                <span className="absolute inset-0 transition duration-700 group-hover:scale-105">
                  {covers[w.id]}
                </span>
                {w.type === "video" && w.video && (
                  <span className="absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center rounded-full bg-cream/95 text-brown shadow-soft">
                    <Icon n="play" className="h-4 w-4" />
                  </span>
                )}
              </span>
              {(w.label || w.title || w.text) && (
                <span className="block px-[15px] pb-[18px] pt-[15px]">
                  {w.label && (
                    <span className="block font-mono text-[11.5px] uppercase tracking-[.08em] text-wine">
                      {w.label}
                    </span>
                  )}
                  {w.title && (
                    <span
                      className={`${w.label ? "mt-2 " : ""}block font-serif text-[18.5px] leading-[1.2] text-brown`}
                    >
                      {w.title}
                    </span>
                  )}
                  {w.text && (
                    <span className="mt-2 block text-[14.5px] leading-[1.45] text-ink/85">
                      {w.text}
                    </span>
                  )}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
      {all.length > step && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setN(n >= all.length ? step : n + step)}
            className="btn btn-clay !h-11 !px-8"
          >
            {n >= all.length
              ? WORK.less || "Show less"
              : WORK.more || "Show more"}
          </button>
        </div>
      )}

      <dialog
        ref={dlg}
        onClose={() => {
          setSel(null);
          setAbout(false);
        }}
        onClick={(e) => e.target === dlg.current && close()}
        aria-label={
          showAbout ? WORK.aboutTitle || "About" : sel?.title || "Preview"
        }
        className={`dlg m-auto max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-3xl p-0 text-brown ${showAbout ? "w-[min(94vw,760px)] bg-cream" : "w-[min(92vw,440px)] bg-white"}`}
      >
        {sel && !showAbout && (
          <div>
            <div
              className="relative max-h-[68vh] w-full bg-cream"
              style={{ aspectRatio: ratioOf(sel.ratio) }}
            >
              {sel.type === "video" && sel.video ? (
                <video
                  src={sel.video}
                  controls
                  autoPlay
                  playsInline
                  className="absolute inset-0 h-full w-full bg-black object-contain"
                />
              ) : (
                covers[sel.id]
              )}
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream/95 text-brown shadow-soft"
              >
                <Icon n="close" />
              </button>
            </div>
            {(sel.label ||
              sel.title ||
              sel.text ||
              sel.href ||
              rows.length > 0) && (
              <div className="p-5">
                {sel.label && (
                  <p className="font-mono text-[12px] uppercase tracking-[.08em] text-wine">
                    {sel.label}
                  </p>
                )}
                {sel.title && (
                  <p
                    className={`${sel.label ? "mt-2 " : ""}font-serif text-[24px] leading-[1.15]`}
                  >
                    {sel.title}
                  </p>
                )}
                {sel.text && (
                  <p className="mt-2 text-[15px] leading-[1.5] text-ink/85">
                    {sel.text}
                  </p>
                )}
                {sel.href && (
                  <a
                    href={sel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-clay mt-4 w-full"
                  >
                    Open <Icon n="arrow" className="h-[18px] w-[18px]" />
                  </a>
                )}
                {rows.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setAbout(true)}
                    className={`btn w-full border-[1.5px] border-clay/70 bg-cream text-brown hover:bg-white ${sel.href ? "mt-3" : "mt-4"}`}
                  >
                    {WORK.aboutBtn || "About"}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {sel && showAbout && (
          <div className="p-5 sm:p-7">
            <header className="relative text-center">
              <div
                className="flex items-center justify-center gap-3 px-10"
                aria-hidden={!WORK.aboutEyebrow}
              >
                <span className="h-px flex-1 bg-gold/60" />
                {WORK.aboutEyebrow && (
                  <span className="font-mono text-[11px] uppercase tracking-[.1em] text-wine sm:text-[12px]">
                    {WORK.aboutEyebrow}
                  </span>
                )}
                <span className="h-px flex-1 bg-gold/60" />
              </div>
              <h3 className="mt-2 font-serif text-[28px] leading-[1.1] text-brown sm:text-[34px]">
                {WORK.aboutTitle || "About"}
              </h3>
              <svg
                className="mx-auto mt-1"
                width="110"
                height="10"
                viewBox="0 0 150 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8c12-8 22-8 36 0s24 8 36 0 24-8 36 0 24 8 38 0"
                  stroke="#d4a84c"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-white text-brown shadow-soft"
              >
                <Icon n="close" />
              </button>
            </header>

            <div className="mt-6 grid grid-cols-[42%_1fr] items-center gap-3 sm:grid-cols-[230px_1fr] sm:gap-6">
              <div
                className="relative w-full overflow-hidden rounded-xl bg-white shadow-soft"
                style={{ aspectRatio: ratioOf(sel.ratio) }}
              >
                {covers[sel.id]}
              </div>
              <div className="min-w-0">
                {sel.label && (
                  <p className="font-mono text-[11px] uppercase tracking-[.08em] text-wine sm:text-[12px]">
                    {sel.label}
                  </p>
                )}
                {sel.title && (
                  <p className="mt-1 font-serif text-[19px] leading-[1.2] sm:text-[24px]">
                    {sel.title}
                  </p>
                )}
                {sel.text && (
                  <p className="mt-1.5 text-[12.5px] leading-[1.45] text-ink/85 sm:text-[14.5px]">
                    {sel.text}
                  </p>
                )}
              </div>
            </div>

            <Rows rows={rows} />
          </div>
        )}
      </dialog>
    </>
  );
}
