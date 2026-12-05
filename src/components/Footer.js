
export default function Footer({ c }) {
  const { FOOTER } = c;
  return <footer className="bg-brown pb-24 pt-2 text-center font-mono text-[13px] text-cream/85">{FOOTER.text}</footer>;
}
