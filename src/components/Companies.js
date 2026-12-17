import LogoRow from "./LogoRow";

const Star = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" className="text-gold" fill="currentColor" aria-hidden="true"><path d="M12 1.5c.7 4.9 2.6 8.3 8.5 10.5-5.9 2.2-7.8 5.6-8.5 10.5C11.3 17.6 9.4 14.2 3.5 12 9.4 9.8 11.3 6.4 12 1.5z" /></svg>
);

const Divider = () => (
  <div className="mx-auto flex max-w-[760px] items-center gap-3 lg:max-w-[900px]" aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
    <Star />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
  </div>
);

export default function Companies({ c }) {
  const groups = (c.COMPANIES?.groups || []).filter((g) => g?.items?.length);
  if (!groups.length) return null;
  return (
    <section id="companies" aria-label="Companies" className="scl-b relative bg-[#f4eadb] pb-12 pt-1">
      <div className="wrap">
        {groups.map((g, i) => (
          <div key={i}>
            {i === 0 && <Divider />}
            <LogoRow data={g} icon="users" />
            {i < groups.length - 1 && <Divider />}
          </div>
        ))}
      </div>
    </section>
  );
}