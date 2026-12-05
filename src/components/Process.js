
export default function Process({ c }) {
  const { PROCESS } = c;
  const last = PROCESS.steps.length - 1;
  return (
    <section id="process" aria-labelledby="pr-h" className="cv zzt zzt-brown bg-cream pb-16 pt-14">
      <div className="wrap lg:max-w-[760px]">
        <p className="eyebrow rv">{PROCESS.eyebrow}</p>
        <h2 id="pr-h" className="h2 rv !mt-3 max-w-[330px] sm:max-w-none">{PROCESS.title}</h2>
        <ol className="mt-5 space-y-3.5">
          {PROCESS.steps.map((s, i) => (
            <li key={s.lead} className={`paper pop flex items-center gap-3.5 !rounded-[18px] p-4 ${i === last ? "border-2 border-gold" : "border border-line"}`} style={{ "--i": i }}>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-[13px] ${i === last ? "bg-gold text-brown" : "border-[1.5px] border-wine bg-cream text-wine"}`}>{String(i + 1).padStart(2, "0")}</span>
              <p className="text-[15.5px] leading-[1.45] text-brown"><b className="font-semibold">{s.lead}</b> — {s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
