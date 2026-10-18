# Anantivo Studio

A custom React / Vite portfolio with Tailwind CSS, Motion and self-hosted fonts.

## Local preview

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. For the production build:

```sh
npm run build
npm run preview
```

## Contact configuration

Edit `src/config.js` with a real email address and WhatsApp number (international digits only). Until configured, the form downloads a plain-text project brief and the WhatsApp button explains its unavailable status. Nothing is submitted or stored. Once email is configured, submitting opens the visitor's email application; there is no backend delivery service.

## Content and assets

All three projects are explicitly labelled, fictional self-initiated concepts. Case studies describe design explorations, not completed client work. Project artwork and the hero SVG are original code-based illustrations. No external images or tracking services are used. Fontsource supplies the locally bundled open-source Syne, Manrope and Instrument Serif fonts with their package licenses.

## Accessibility

Includes a skip link, visible focus indicators, native modal dialogs with Escape support, labelled form inputs, native validation, reduced-motion handling, responsive navigation and accordion state announcements.

## Structure

- `src/main.jsx`: reusable components and portfolio content
- `src/style.css`: visual system and responsive layouts
- `src/config.js`: contact configuration
- `public/favicon.svg`: studio favicon
