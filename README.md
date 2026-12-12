# HackVista 1.0 website prototype

Responsive Next.js prototype based on the HackVista sponsor deck.

## Run locally

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Included

- Event overview, tracks, schedule, prizes, sponsor information, FAQ, logistics, contact, code-of-conduct, and privacy pages.
- Windows 95 desktop-inspired interface using Themesberg's MIT-licensed UI kit stylesheet, system font, and favicon assets.
- Responsive layouts with classic raised/inset borders, window title bars, taskbar details, and keyboard focus styling.
- Registration page links to the temporary Google Form.

## Confirm before launch

- HackVista 1.0 is scheduled for 22–23 January 2027 at SRMIST Delhi-NCR Campus, Ghaziabad, Uttar Pradesh. The current Google Form is temporary and displays placeholder content (`PLACEHOLDER FORM` and `Option 1`); replace it with a finalized form before collecting responses.
- The latest event brief estimates 240 participants. Eligibility is undergraduate B.Tech students in years 1–3; team size is 2–4 and registration is free.
- Prize values are still to be announced. Sponsor figures are reproduced as written (`1.5L`, `0.85L`, etc.); the source deck does not specify their currency, and tier-specific package benefits are still to be finalized.
- The supplied brief identifies `@geekroom_srmist_ghz` as the event Instagram account. Confirm the listed contact numbers are approved for public display before deployment.
- Confirm the Google Form's event, eligibility, and team fields, and add approved privacy and event policies before collecting participant information.

The Windows 95 UI Kit assets are from [Themesberg/windows-95-ui-kit](https://github.com/themesberg/windows-95-ui-kit). Its MIT license is included at `public/vendor/windows-95-ui-kit/LICENSE`.

## Deploy

The app can be deployed to Vercel. No environment variables are required for the current prototype.
