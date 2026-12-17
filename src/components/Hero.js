import { wa } from "@/lib/utils";
import Img from "./Img";
import Icon from "./Icon";

export default function Hero({ c }) {
  const { HERO, CONTACT } = c;
  return (
    <section
      id="top"
      className="relative isolate h-[100vh] h-[100svh] min-h-[560px] overflow-hidden bg-brown pt-[72px] text-cream lg:h-auto lg:min-h-[max(640px,100svh)] lg:bg-deep"
    >
      <div className="wrap flex h-full flex-col justify-end pb-6 lg:grid lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14 lg:pb-12 lg:pt-6">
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
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(64,40,24,.96)_0%,rgba(91,58,36,.55)_20%,rgba(91,58,36,.22)_42%,rgba(91,58,36,.7)_75%,#5b3a24_100%)] lg:hidden" />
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
          <ul className="mt-7 grid grid-cols-5 gap-1 lg:mt-10 lg:flex lg:gap-5">
            {HERO.quick.map((q, i) => (
              <li key={q.label} className="pop" style={{ "--i": i + 3 }}>
                <a
                  href={q.href}
                  className="group flex flex-col items-center gap-2 lg:w-14"
                >
                  <span className="grid h-[52px] w-[52px] place-items-center rounded-full border border-white/25 bg-[#402818]/55 text-cream backdrop-blur-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:border-gold group-hover:text-gold lg:h-14 lg:w-14 lg:bg-[#402818]/40">
                    {q.iconImage
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src={q.iconImage} alt="" width="26" height="26" className="h-[26px] w-[26px] object-contain" />
                      : <Icon n={q.icon} className="h-[19px] w-[19px]" />}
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
  );
}