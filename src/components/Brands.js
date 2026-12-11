import Image from "next/image";
import { exists } from "@/lib/assets";

export default function Brands({ c }) {
  const { BRANDS } = c;
  // enough copies so every half is wider than any screen => logos flow one by one, never in groups
  const rep = Math.max(1, Math.ceil(2400 / (Math.max(1, BRANDS.items.length) * 60)));
  const row = (dup) => BRANDS.items.map((b, i) => (
    <li key={`${dup}${i}`} aria-hidden={dup ? true : undefined} className="mx-2 shrink-0">
      <span className="relative block h-11 w-11 overflow-hidden rounded-full border-[1.5px] border-line bg-white">
        {exists(b.logo) && <Image src={b.logo} alt={dup ? "" : b.name} fill sizes="44px" className="object-contain p-1" />}
      </span>
    </li>
  ));
  return (
    <section
      id="brands"
      aria-label="Brands"
      className="cv border-y border-line bg-cream py-5"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(91,58,36,.07) 0, rgba(91,58,36,.07) 1px, transparent 1px, transparent 6px)",
      }}
    >
      <p className="rv text-center font-mono text-[12px] uppercase tracking-[.1em] text-wine">{BRANDS.label}</p>
      <div className="mt-4 overflow-hidden">
        <ul className="marquee" style={{ animationDuration: `${Math.max(20, Math.round(rep * BRANDS.items.length * 1.5))}s` }}>{Array.from({ length: rep * 2 }, (_, k) => row(k))}</ul>
      </div>
    </section>
  );
}
