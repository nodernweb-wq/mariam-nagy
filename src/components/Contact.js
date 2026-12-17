import { wa } from "@/lib/utils";
import Icon from "./Icon";
import SocialIcon from "./SocialIcon";

export default function Contact({ c }) {
  const { CTA, CONTACT, SOCIALS } = c;
  return (
    <section
      id="contact"
      aria-labelledby="cta-h"
      className="cv zzt zzt-cream bg-brown pb-6 pt-16 text-center text-cream"
    >
      <div className="wrap lg:max-w-[640px]">
        <p className="eyebrow rv !text-gold">{CTA.eyebrow}</p>
        <h2 id="cta-h" className="h2 rv !mt-4 !text-cream">
          {CTA.title}
        </h2>
        <p className="rv mx-auto mt-3.5 max-w-[340px] text-[15.5px] leading-[1.5] text-cream/90">
          {CTA.text}
        </p>
        <a
          href={wa(CONTACT)}
          rel="noopener"
          className="btn btn-clay mt-6 !h-[52px] w-full"
        >
          <Icon n="whatsapp" className="h-5 w-5" />
          {CTA.whatsapp}
        </a>
        <ul className="mt-5 flex justify-center gap-4">
          {CONTACT.email && (
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                aria-label="Email"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/15 transition duration-300 hover:-translate-y-0.5 hover:bg-white/25"
              >
                <Icon n="mail" className="h-[19px] w-[19px]" />
              </a>
            </li>
          )}
          {SOCIALS.filter((x) => x.url).map((x) => (
            <li key={x.label + x.url}>
              <a
                href={x.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={x.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/15 transition duration-300 hover:-translate-y-0.5 hover:bg-white/25"
              >
                <SocialIcon n={x.icon} image={x.iconImage} className="h-[19px] w-[19px]" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href={CONTACT.drive}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-cream mt-5 !h-[52px] w-full"
        >
          <Icon n="drive" className="h-5 w-5" />
          {CTA.drive}
        </a>
      </div>
    </section>
  );
}
