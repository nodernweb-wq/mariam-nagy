
const DOT = { wine: "bg-wine", gold: "bg-gold", clay: "bg-clay", brown: "bg-brown", gray: "bg-[#7a6e63]" };

export default function Strategy({ c }) {
  const { STRATEGY } = c;
  const p = STRATEGY.plan;
  return (
    <section id="strategy" aria-labelledby="str-h" className="cv zzt zzt-white bg-cream pb-14 pt-14">
      <div className="wrap">
        <p className="eyebrow rv">{STRATEGY.eyebrow}</p>
        <h2 id="str-h" className="h2 rv !mt-3">{STRATEGY.title}</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-6">
          <div className="paper rv relative p-4 pt-[22px]">
            <span aria-hidden="true" className="absolute -top-1 left-5 h-3.5 w-10 -rotate-2 bg-tape shadow-[0_1px_2px_rgba(91,58,36,.15)]" />
            <div className="flex items-start justify-between gap-3">
              <p className="font-serif text-[20px] leading-[1.15] text-brown">{p.title}</p>
              <span className="mt-1 shrink-0 rounded-md border border-[#e7c9cc] bg-[#f6e6e6] px-2 py-1 font-mono text-[11.5px] uppercase text-wine">{p.status}</span>
            </div>
            <dl className="mt-3 grid grid-cols-[84px_1fr] gap-x-3 gap-y-2 border-t border-line pt-3">
              {p.rows.map((r) => (<div key={r.k} className="contents"><dt className="pt-0.5 font-mono text-[12px] uppercase text-wine">{r.k}</dt><dd className="text-[15px] leading-[1.45] text-ink">{r.v}</dd></div>))}
            </dl>
          </div>
          <div className="paper rv p-3">
            <ul className="grid grid-cols-7 gap-1.5">
              {STRATEGY.week.map((d) => (
                <li key={d.day} className="rounded-lg border border-line bg-cream px-0.5 py-1.5 text-center">
                  <p className="font-mono text-[10px] uppercase text-ink/75">{d.day}</p>
                  <span className={`mx-auto my-1.5 block h-2.5 w-2.5 rounded-full ${DOT[d.dot] || DOT.gray}`} />
                  <p className="text-[12px] text-brown">{d.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
