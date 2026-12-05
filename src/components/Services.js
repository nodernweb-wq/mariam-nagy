
const PAPER = { white: "bg-white", sand: "bg-sand", cream: "bg-cream" };
const TAPE = { gold: "bg-tape", pink: "bg-[#e1cac6]" };
const TILT = [-1.4, 1.1, 0.6, -1, 0.9, 0.5];
const TAPE_X = [34, 60, 62, 30, 58, 64];

export default function Services({ c }) {
  const { SERVICES } = c;
  return (
    <section id="services" aria-labelledby="srv-h" className="cv zzt zzt-cream bg-white pb-14 pt-14">
      <div className="wrap">
        <p className="eyebrow rv">{SERVICES.eyebrow}</p>
        <h2 id="srv-h" className="h2 rv !mt-3">{SERVICES.title}</h2>
        <p className="rv mt-3 max-w-xl text-[15.5px] leading-[1.5] text-ink/85">{SERVICES.text}</p>
        <ul className="mt-7 grid grid-cols-3 gap-3 lg:grid-cols-6 lg:gap-4">
          {SERVICES.items.map((s, i) => (
            <li key={s.title} className="pop" style={{ "--i": i }}>
              <div className={`note relative grid h-[98px] place-items-center rounded-[10px] border border-line px-2 text-center shadow-soft lg:h-[130px] ${PAPER[s.paper] || "bg-white"}`} style={{ transform: `rotate(${TILT[i % 6]}deg)` }}>
                <span aria-hidden="true" className={`absolute -top-2.5 h-3.5 w-9 -translate-x-1/2 rotate-[-2deg] opacity-90 shadow-[0_1px_2px_rgba(91,58,36,.15)] ${TAPE[s.tape] || TAPE.gold}`} style={{ left: `${TAPE_X[i % 6]}%` }} />
                <span className="font-mono text-[13.5px] leading-[1.25] text-brown lg:text-[15px]">{s.title}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
