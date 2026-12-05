import Img from "./Img";
import Icon from "./Icon";
import Work from "./Work";

export default function WorkSection({ c }) {
  const { WORK } = c;
  const covers = Object.fromEntries(WORK.items.map((w) => [w.id, <Img key={w.id} src={w.cover} alt="" sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 92vw" quality={70} />]));
  return (
    <section id="work" aria-labelledby="work-h" className="cv bg-cream pb-14 pt-8">
      <div className="wrap">
        <div className="rv flex items-end justify-between gap-3">
          <h2 id="work-h" className="font-serif text-[28px] leading-none text-brown sm:text-[36px]">{WORK.title}</h2>
          <p className="font-hand text-[18px] leading-none text-clay">{WORK.hint}</p>
        </div>
        <Work covers={covers} data={WORK} />
      </div>
    </section>
  );
}
