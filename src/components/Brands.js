import LogoRow from "./LogoRow";

export default function Brands({ c }) {
  const { BRANDS } = c;
  if (!BRANDS?.items?.length) return null;
  return (
    <section id="brands" aria-label="Brands" className="scl-t relative bg-[#f4eadb] pb-1 pt-9 lg:[--scl-top:theme(colors.deep)]">
      <div className="wrap">
        <LogoRow data={BRANDS} icon="briefcase" />
      </div>
    </section>
  );
}