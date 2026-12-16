import { contactConfig } from "./contact-config.mjs";
import { createContactChannels } from "./contact-channels.mjs";

const actions = document.querySelector("[data-contact-actions]");
const note = document.querySelector("[data-contact-note]");

if (actions && note) {
  const channels = createContactChannels(contactConfig);

  for (const channel of channels) {
    const link = document.createElement("a");
    link.className = "button button-outline";
    link.href = channel.href;
    link.textContent = channel.label;
    actions.append(link);
  }

  note.hidden = channels.length > 0;
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
