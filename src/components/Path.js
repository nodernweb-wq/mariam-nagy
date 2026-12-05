
export default function Path({ c }) {
  const { PATH } = c;
  const last = PATH.items.length - 1;
  return (
    <section id="path" aria-labelledby="path-h" className="cv zzt zzt-white bg-cream pb-14 pt-14">
      <div className="wrap lg:max-w-[760px]">
        <p className="eyebrow rv">{PATH.eyebrow}</p>
        <h2 id="path-h" className="h2 rv !mt-3">{PATH.title}</h2>
        <ol className="relative mt-6 space-y-[13px]">
          <span aria-hidden="true" className="absolute bottom-6 left-[17px] top-6 border-l-[1.5px] border-dashed border-wine/45" />
          {PATH.items.map((t, i) => (
            <li key={t} className="pop relative flex items-center gap-3" style={{ "--i": i }}>
              <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-[12.5px] ${i === last ? "bg-gold text-brown shadow-soft ring-2 ring-white" : "border-[1.5px] border-wine bg-cream text-wine"}`}>{String(i + 1).padStart(2, "0")}</span>
              <div className={`flex h-[42px] flex-1 items-center justify-between rounded-[14px] bg-white px-4 text-[16px] shadow-soft ${i === last ? "border-2 border-gold font-semibold" : "border border-line"} text-brown`}>
                <span>{t}</span>
                {i === last && <span className="font-mono text-[11.5px] uppercase tracking-[.04em] text-wine">{PATH.current}</span>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
