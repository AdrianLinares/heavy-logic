# HEAVY LOGIC website

A small, dependency-free static landing page for HEAVY LOGIC. The page uses semantic HTML, CSS, and browser-native JavaScript modules; it does not need a build step or a backend.

## Run locally

From this directory, start a local web server:

```sh
python3 -m http.server 4173
```

Open <http://localhost:4173>. Browser-native modules require a local HTTP server; opening `index.html` directly as a `file://` URL is not supported.

## Configure contact channels

Edit `contact-config.mjs` before publishing:

```js
export const contactConfig = {
  email: "hello@your-domain.example",
  whatsapp: "+57 300 123 4567",
};
```

Use only public business contact details. Leave a value empty to keep that channel hidden. The contact section will show its setup note while both channels are empty. WhatsApp should include the country calling code; the site removes formatting characters when building the `wa.me` link.

## Check

Run the contact-link tests with Node.js:

```sh
node --test tests/*.test.mjs
```

No dependency installation is required.
