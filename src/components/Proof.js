import Image from "next/image";
import { exists } from "@/lib/assets";
import ProofTabs from "./ProofTabs";

export default function Proof({ c }) {
  const { PROOF } = c;
  // server-rendered screenshots (next/image stays on the server)
  const shots = Object.fromEntries(PROOF.tabs.flatMap((t) => t.shots.map((s, i) => [`${t.id}-${i}`, exists(s.image) ? <Image key={s.image} src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 300px, 33vw" quality={70} className="object-cover" /> : null])));
  return (
    <section id="proof" aria-labelledby="proof-h" className="cv overflow-x-clip zzt zzt-cream bg-white pb-14 pt-14">
      <div className="wrap lg:max-w-[860px]">
        <div className="relative">
          <p className="eyebrow rv">{PROOF.eyebrow}</p>
          <h2 id="proof-h" className="h2 rv !mt-3 max-w-[300px] sm:max-w-none">{PROOF.title}</h2>
          <span aria-hidden="true" className="stamp absolute -top-1 right-0 grid h-14 w-14 place-items-center rounded-full border-2 border-wine bg-cream font-mono text-[9.5px] tracking-[.06em] text-wine sm:h-16 sm:w-16 sm:text-[10.5px]">{PROOF.stamp}</span>
        </div>
        <p className="rv mt-2 font-hand text-[22px] leading-tight text-clay">{PROOF.sub}</p>
        <ProofTabs tabs={PROOF.tabs} shots={shots} />
      </div>
    </section>
  );
}
