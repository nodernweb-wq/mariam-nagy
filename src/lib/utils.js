// WhatsApp: a full link (https://wa.me/...) or just digits
export const wa = (CONTACT) => (/^https?:\/\//.test(CONTACT.whatsapp) ? CONTACT.whatsapp : `https://wa.me/${String(CONTACT.whatsapp).replace(/\D/g, "")}`);
