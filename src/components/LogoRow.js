import Image from "next/image";
import { exists } from "@/lib/assets";

const ICONS = {
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18" /></>,
  users: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5" /><path d="M16 5.8a3 3 0 0 1 0 5.4M17.5 14.3c1.7.5 2.7 2 3 4.7" /></>,
};

// *word* in the title becomes italic
const fancy = (s) => String(s || "").split("*").map((p, i) => (i % 2 ? <em key={i} className="font-semibold">{p}</em> : p));

function Logo({ b, cls, px, named }) {
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-white ${cls}`}>
      {exists(b.logo)
        ? <Image src={b.logo} alt={named ? b.name : ""} fill sizes={`${px}px`} className="object-contain p-1" />
        : <span className="text-[11px] font-bold text-brown/60">{(b.name || "?").trim().charAt(0).toUpperCase()}</span>}
    </span>
  );
}

export default function LogoRow({ data, icon = "briefcase" }) {
  const items = data?.items || [];
  if (!items.length) return null;
  const shown = items.slice(0, 4);
  const more = items.length - shown.length;
  return (
    <details className="group mx-auto max-w-[760px]">
      <summary
        aria-label={String(data.label || "").replace(/\*/g, "")}
        className="flex cursor-pointer list-none items-center gap-3 py-4 [&::-webkit-details-marker]:hidden"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#ecdfc8] text-brown">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[icon]}</svg>
        </span>
        <span className="h-9 w-px shrink-0 bg-brown/15" aria-hidden="true" />
        <span className="min-w-0 flex-1 font-serif text-[15px] font-bold leading-[1.15] text-brown sm:text-[18px]">{fancy(data.label)}</span>
        <span className="flex shrink-0 items-center gap-1">
          {shown.map((b, i) => <Logo key={i} b={b} cls="h-8 w-8" px={32} />)}
          {more > 0 && <span className="grid h-8 min-w-8 place-items-center rounded-full border border-line bg-white px-1 text-[11px] font-semibold text-brown">+{more}</span>}
        </span>
        <svg className="shrink-0 text-brown transition-transform duration-300 group-open:rotate-90" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
      </summary>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-4 pb-5 pt-1 sm:grid-cols-6">
        {items.map((b, i) => (
          <li key={i} className="flex flex-col items-center gap-1.5 text-center">
            <Logo b={b} cls="h-14 w-14" px={56} named />
            <span className="break-words text-[11px] leading-tight text-brown/80">{b.name}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}