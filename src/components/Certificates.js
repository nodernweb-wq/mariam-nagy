import Image from "next/image";
import { exists } from "@/lib/assets";

const Star = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor"><path d="M12 1.5c.7 4.9 2.6 8.3 8.5 10.5-5.9 2.2-7.8 5.6-8.5 10.5C11.3 17.6 9.4 14.2 3.5 12 9.4 9.8 11.3 6.4 12 1.5z" /></svg>
);

export default function Certificates({ c }) {
  const { CERTS } = c;
  const items = (CERTS?.items || []).filter((x) => x.image);
  if (!items.length) return null;
  return (
    <section id="certs" aria-label={CERTS.title} className="cv bg-cream py-14 sm:py-20">
      <div className="wrap">
        <header className="rv text-center">
          {CERTS.eyebrow && <p className="eyebrow">{CERTS.eyebrow}</p>}
          <h2 className="h2">{CERTS.title}</h2>
          <svg className="squig mx-auto mt-2" width="150" height="12" viewBox="0 0 150 12" fill="none" aria-hidden="true">
            <path d="M2 8c12-8 22-8 36 0s24 8 36 0 24-8 36 0 24 8 38 0" stroke="#d4a84c" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          {CERTS.text && <p className="mx-auto mt-4 max-w-[460px] text-[16px] leading-[1.5] text-ink/80 sm:text-[18px]">{CERTS.text}</p>}
        </header>

        <div className="mx-auto mt-10 grid max-w-[820px] gap-14">
          {items.map((it, i) => (
            <article key={i} className="rv">
              <div className="relative rounded-[22px] border border-gold/40 bg-white/55 p-2.5 shadow-soft sm:p-4">
                <span className="absolute -top-3 left-1/2 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-b-xl rounded-t-md bg-gold text-cream shadow-md sm:h-10 sm:w-10" aria-hidden="true">
                  <Star className="h-4 w-4" />
                </span>
                <div className="relative overflow-hidden rounded-[14px] bg-[#f4ede2]">
                  {exists(it.image)
                    ? <Image src={it.image} alt={it.alt || CERTS.title} width={1400} height={1000} sizes="(min-width:860px) 780px, 92vw" className="h-auto w-full" />
                    : <div className="grid aspect-[7/5] place-items-center text-[13px] text-brown/60">{it.alt || "Certificate"}</div>}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-3" aria-hidden="true">
                <span className="h-px w-16 bg-gold/70 sm:w-28" />
                <Star className="h-4 w-4 text-gold" />
                <span className="h-px w-16 bg-gold/70 sm:w-28" />
              </div>

              {it.href && (
                <div className="mt-6 flex justify-center">
                  <a
                    href={it.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-3 rounded-full border-[1.5px] border-clay/70 bg-cream px-8 text-[16px] font-semibold text-brown transition duration-300 hover:-translate-y-0.5 hover:bg-white active:scale-[.97]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
                    {CERTS.button || "View Certificate"}
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}