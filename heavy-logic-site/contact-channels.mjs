const MIN_PHONE_DIGITS = 8;
const MAX_PHONE_DIGITS = 15;

export function createContactChannels({ email = "", whatsapp = "" } = {}) {
  const channels = [];
  const address = typeof email === "string" ? email.trim() : "";
  const phone = typeof whatsapp === "string" ? whatsapp.replace(/\D/g, "") : "";

  if (address) {
    channels.push({
      label: "Escríbenos por correo",
      href: `mailto:${address}`,
    });
  }

  if (phone.length >= MIN_PHONE_DIGITS && phone.length <= MAX_PHONE_DIGITS) {
    channels.push({
      label: "Conversemos por WhatsApp",
      href: `https://wa.me/${phone}`,
    });
  }

  return channels;
}
