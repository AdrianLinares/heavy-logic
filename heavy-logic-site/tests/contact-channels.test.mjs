import assert from "node:assert/strict";
import test from "node:test";
import { createContactChannels } from "../contact-channels.mjs";

test("does not invent contact links when channels are unconfigured", () => {
  assert.deepEqual(createContactChannels(), []);
  assert.deepEqual(createContactChannels({ email: "", whatsapp: "" }), []);
});

test("creates email and WhatsApp links from configured public destinations", () => {
  assert.deepEqual(
    createContactChannels({
      email: "hola@heavylogic.dev",
      whatsapp: "+57 (300) 123-4567",
    }),
    [
      {
        label: "Escríbenos por correo",
        href: "mailto:hola@heavylogic.dev",
      },
      {
        label: "Conversemos por WhatsApp",
        href: "https://wa.me/573001234567",
      },
    ],
  );
});
