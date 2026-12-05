import Img from "./Img";

const TONE = { brown: "text-brown", wine: "text-wine" };

export default function About({ c }) {
  const { ABOUT } = c;
  return (
    <section id="about" aria-labelledby="about-h" className="cv bg-cream pb-3 pt-12">
      <div className="wrap lg:max-w-[860px]">
        <h2 id="about-h" className="rv font-serif text-[36px] leading-none text-brown sm:text-[44px]">
          <span className="relative inline-block pb-2.5">{ABOUT.title}
            <svg className="squig absolute -bottom-0.5 left-0 h-2 w-[84%]" viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden="true"><path d="M2 5C10 1 16 1 24 5S38 9 46 5s14-4 22 0 14 4 22 0 16-3 28-2" stroke="#d4a84c" strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>
          </span>
        </h2>
        <div className="paper rv mt-5 p-4 lg:p-6">
          <div className="flex gap-3.5 lg:gap-6">
            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-line bg-white lg:h-48 lg:w-40"><Img src={ABOUT.image} alt={ABOUT.alt} sizes="(min-width:1024px) 160px, 64px" quality={70} /></div>
            <p className="text-[16px] leading-[23px] text-ink lg:text-[19px] lg:leading-[1.6]">{ABOUT.text}</p>
          </div>
          <p className="mt-3.5 border-t border-line pt-3 font-hand text-[21px] leading-[1.2] text-clay lg:text-[26px]">{ABOUT.quote}</p>
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {ABOUT.stats.map((s, i) => (
            <li key={s.label} className="paper rv !rounded-2xl px-1 py-3.5 text-center">
              <p className={`font-serif text-[22px] leading-none ${TONE[s.tone] || "text-brown"}`}>{s.value}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[.03em] text-ink">{s.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
