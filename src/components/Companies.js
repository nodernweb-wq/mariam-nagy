import Image from "next/image";
import { exists } from "@/lib/assets";

export default function Companies({ c }) {
  const { COMPANIES } = c;
  const items = COMPANIES?.items || [];
  if (!items.length) return null;
  // enough copies so every half is wider than any screen (each item ~128px wide)
  const rep = Math.max(1, Math.ceil(2400 / (items.length * 128)));
  const row = (dup) => items.map((b, i) => (
    <li key={`${dup}${i}`} aria-hidden={dup ? true : undefined} className="mx-2 shrink-0">
      <span className="relative grid h-11 w-28 place-items-center overflow-hidden rounded-xl border-[1.5px] border-line bg-white">
        {exists(b.logo)
          ? <Image src={b.logo} alt={dup ? "" : b.name} fill sizes="112px" className="object-contain p-1.5" />
          : <span className="truncate px-2 text-[11.5px] font-semibold text-brown">{b.name}</span>}
      </span>
    </li>
  ));
  return (
        <section
      id="companies"
      aria-label="Companies"
      className="cv border-b border-line bg-[#efe1c6] py-5"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(123,45,58,.09) 0, rgba(123,45,58,.09) 1px, transparent 1px, transparent 6px)",
      }}
    >
      <p className="rv text-center font-mono text-[12px] uppercase tracking-[.1em] text-wine">{COMPANIES.label}</p>
      <div className="mt-4 overflow-hidden">
        <ul className="marquee marquee-rev" style={{ animationDuration: `${Math.max(20, Math.round(rep * items.length * 3))}s` }}>{Array.from({ length: rep * 2 }, (_, k) => row(k))}</ul>
      </div>
    </section>
  );
}
