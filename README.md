# Anantivo Studio

Cinematic, architectural portfolio for Anantivo Studio. Built with React, Vite, Tailwind CSS and Motion. Uses locally bundled Manrope and Instrument Serif fonts.

## Open the website on Windows

1. Download the repository ZIP and select **Extract All**.
2. Open the extracted folder that contains `package.json`. Depending on your extraction settings, it may be one folder inside the first folder.
3. Right-click an empty area in that folder and select **Open in Terminal**.
4. Run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the localhost address printed in the terminal. Keep the terminal running while viewing the website. Stop it with `Ctrl+C`.

## Production

```sh
npm ci
npm run build
npm run preview
```

Deploy the entire `dist/` folder to a static host. Both `/index.html` and `/all-work.html` are build entry points, so the gallery works without server-side routing or redirect rules. A domain-root deployment is assumed.

## Pages and interactions

- `/`: Home, Featured Work (3 concepts), Services, About, Process and Contact.
- `/all-work.html`: 12 concept categories, working category filters and project previews.
- Project cards open accessible native modal dialogs, with keyboard-operable tabs and project-specific WhatsApp links.
- Contact groups offer WhatsApp, a direct email link and Instagram. There are no enquiry forms, email forms, video players or showreels.
- Native section navigation, expanded navigation menu, responsive layouts, reduced-motion support and visible focus states.

## Contact configuration

Update `src/config.js` to change the WhatsApp number, default message, email address or Instagram handle. Leave `whatsapp` empty to hide WhatsApp throughout the site. When the business SIM is ready, add the number as international digits, without `+` or spaces; the WhatsApp buttons will reappear automatically. The site opens WhatsApp with a prepared message; the visitor chooses whether to send it. Email opens a Gmail compose window in a new tab, addressed to `anantivostudio@gmail.com` (Gmail sign-in may be required); Instagram opens `@anantivostudio` in a new tab. No message is sent automatically, and the website does not collect enquiry data.

## Honest concept content

All 12 projects are self-initiated visual explorations for fictional businesses. They are not real clients or commissioned work. The first three have interactive local content previews. Gallery examples do not offer live business services, bookings, orders, payments or medical advice. No testimonials, awards or client performance statistics are claimed.

## Images and fonts

Architectural and category imagery was created for this design with AI image generation. The visuals are illustrative, not photographs of actual studio premises or clients. WebP imagery is bundled inside SVG containers for portable source delivery. No external image service, font CDN or analytics service is required. Fontsource packages contain the open-source font licences.

## Structure

- `src/components/`: shared UI, navigation, project cards and accessible dialogs.
- `src/pages/`: homepage and All Work page.
- `src/data.js`: the 12 project concepts, services and process copy.
- `src/config.js`: configurable WhatsApp details.
- `src/style.css`: design system, layouts and responsive behaviour.
- `public/images/`: original generated visual assets, optimised for the site.

## Browser validation

Reviewed at 1440px, 768px, 390px and 320px. Checks cover horizontal overflow, 3 featured concepts, 12 gallery concepts, category filters, project dialogs, keyboard tabs, Escape dismissal, focus restoration, navigation and WhatsApp URLs. A separate check covers the production output.
