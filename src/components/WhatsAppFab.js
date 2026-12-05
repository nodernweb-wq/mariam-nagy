import { wa } from "@/lib/utils";
import Icon from "./Icon";

// shown only after the hero (CSS scroll-driven, no JS)
export default function WhatsAppFab({ c }) {
  return <a href={wa(c.CONTACT)} rel="noopener" aria-label="WhatsApp" className="fab fixed bottom-[96px] right-[22px] z-40 grid h-12 w-12 place-items-center rounded-full border-2 border-cream bg-clay text-cream shadow-card transition hover:scale-105"><Icon n="whatsapp" className="h-6 w-6" /></a>;
}
