import { wa } from "@/lib/utils";
import Img from "./Img";
import Icon from "./Icon";

export default function Hero({ c }) {
  const { HERO, CONTACT } = c;
  return (
    <>
      <section
        id="top"
        className="relative isolate h-[calc(100vh-44px)] h-[calc(100svh-44px)] min-h-[560px] max-h-[900px] overflow-hidden bg-brown text-cream lg:h-auto lg:max-h-none lg:min-h-[max(640px,100svh)] lg:bg-deep lg:pt-[72px]"
      >
        <div className="wrap flex h-full flex-col justify-end pb-11 lg:grid lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14 lg:pb-12 lg:pt-6">
          <div className="absolute inset-0 -z-10 lg:relative lg:z-0 lg:order-2 lg:aspect-[516/500] lg:w-full lg:justify-self-end lg:overflow-hidden lg:rounded-[32px]">
            <div className="hero-img absolute inset-0">
              <Img
                src={HERO.image}
                alt={HERO.alt}
                priority
                sizes="(min-width:1024px) 520px, 100vw"
                quality={72}
                className="object-[50%_18%] lg:object-[50%_30%]"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(64,40,24,.96)_0%,rgba(91,58,36,.55)_20%,rgba(91,58,36,.22)_42%,rgba(91,58,36,.9)_80%,#5b3a24_100%)] lg:hidden" />
          </div>
          <div className="lg:order-1 lg:max-w-[540px]">
            <h1
              className="up font-sans text-[24px] font-extrabold leading-[1.1] tracking-[-.02em] sm:text-[44px] lg:text-[52px]"
              style={{ "--i": 0 }}
            >
              {HERO.title}
            </h1>
            <p
              className="up mt-3 max-w-[440px] text-[16px] leading-[1.5] text-cream/90 lg:mt-6 lg:font-serif lg:text-[19px] lg:text-cream/80"
              style={{ "--i": 1 }}
            >
              {HERO.text}
            </p>
            <div
              className="up mt-5 grid grid-cols-2 gap-3 lg:mt-9 lg:flex lg:gap-3"
              style={{ "--i": 2 }}
            >
              <a
                href={HERO.primary.href}
                className="btn btn-clay !h-12 lg:!rounded-full lg:!px-8"
              >
                {HERO.primary.label}
              </a>
              <a
                href={wa(CONTACT)}
                rel="noopener"
                className="btn btn-ghost !h-12 lg:!rounded-full lg:!border-0 lg:!bg-white lg:!px-8 lg:!text-deep"
              >
                {HERO.secondary.label}
              </a>
            </div>
            <ul className="mt-10 hidden gap-5 lg:flex">
              {HERO.quick.map((q) => (
                <li key={q.label}>
                  <a
                    href={q.href}
                    className="group flex w-14 flex-col items-center gap-2"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-white/25 text-cream transition duration-300 group-hover:border-gold group-hover:text-gold">
                      <Icon n={q.icon} className="h-[19px] w-[19px]" />
                    </span>
                    <span className="text-[12.5px] font-medium text-cream/90">
                      {q.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="relative z-10 flow-root border-b border-line bg-cream pb-3 lg:hidden">
        <div className="wrap">
          <ul className="-mt-[22px] grid grid-cols-5 gap-1 lg:max-w-[640px]">
            {HERO.quick.map((q, i) => (
              <li key={q.label} className="pop" style={{ "--i": i + 3 }}>
                <a
                  href={q.href}
                  className="group flex flex-col items-center gap-1.5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-brown shadow-soft transition duration-300 group-hover:-translate-y-0.5 group-hover:text-wine">
                    <Icon n={q.icon} className="h-[19px] w-[19px]" />
                  </span>
                  <span className="text-[12.5px] text-brown">{q.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
