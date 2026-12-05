
const LINE = { wine: ["border-wine", "text-wine"], gold: ["border-gold", "text-[#9a7424]"], brown: ["border-brown", "text-brown"] };

export default function Writing({ c }) {
  const { WRITING } = c;
  const s = WRITING.script;
  return (
    <section id="writing" aria-labelledby="wr-h" className="cv zzt zzt-cream bg-brown pb-14 pt-14 text-cream">
      <div className="wrap lg:max-w-[860px]">
        <p className="eyebrow rv !text-gold">{WRITING.eyebrow}</p>
        <h2 id="wr-h" className="h2 rv !mt-3 max-w-[300px] !text-cream sm:max-w-none">{WRITING.title}</h2>
        <div className="paper rv relative mt-4 p-4 text-brown">
          <span aria-hidden="true" className="absolute -top-1 right-4 h-3.5 w-10 rotate-2 bg-tape shadow-[0_1px_2px_rgba(91,58,36,.15)]" />
          <p className="border-b border-line pb-3 pt-2 font-mono text-[12.5px] uppercase text-wine">{s.label}</p>
          <ul className="mt-3 space-y-3">
            {s.lines.map((l) => (
              <li key={l.time} className={`border-l-2 pl-3 ${(LINE[l.tone] || LINE.brown)[0]}`}>
                <p className={`font-mono text-[12px] uppercase ${(LINE[l.tone] || LINE.brown)[1]}`}>{l.time} {l.kind}</p>
                <p className="mt-0.5 text-[15.5px] leading-[1.4] text-ink">{l.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rv mt-3 rounded-[20px] bg-cream p-4 text-brown">
          <span className="inline-block rounded-md border border-line bg-white px-2 py-1 font-mono text-[12px] uppercase text-wine">{WRITING.caption.badge}</span>
          <p className="mt-2 text-[15.5px] leading-[1.45] text-ink">{WRITING.caption.text}</p>
        </div>
        <ul className="rv mt-3 border-t border-white/15">
          {WRITING.points.map((p) => (
            <li key={p.left} className="flex items-baseline justify-between gap-4 border-b border-white/15 py-[18px]"><span className="text-[16px]">{p.left}</span><span className="font-mono text-[14px] text-gold">{p.right}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
