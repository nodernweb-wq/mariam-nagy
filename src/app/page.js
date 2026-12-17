import { getContent } from "@/lib/content";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Companies from "@/components/Companies";
import About from "@/components/About";
import WorkSection from "@/components/WorkSection";
import Services from "@/components/Services";
import Path from "@/components/Path";
import Proof from "@/components/Proof";
import Strategy from "@/components/Strategy";
import Writing from "@/components/Writing";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Robot from "@/components/Robot";
import WhatsAppFab from "@/components/WhatsAppFab";
import Certificates from "@/components/Certificates";
import IconProvider from "@/components/IconProvider";
const MAP = { hero: Hero, brands: Brands, companies: Companies, about: About, certs: Certificates, work: WorkSection, services: Services, path: Path, proof: Proof, strategy: Strategy, writing: Writing, process: Process, contact: Contact };

export default async function Page() {
  const c = await getContent();
   return (
    <IconProvider map={c.ICONS}>
      <Nav c={c} />
      <main>{c.SECTIONS.filter((s) => s.on && MAP[s.id]).map((s) => { const C = MAP[s.id]; return <C key={s.id} c={c} />; })}</main>
      <Footer c={c} />
      {/* <WhatsAppFab c={c} /> */}
      <Robot c={c} />
    </IconProvider>
  );
}
