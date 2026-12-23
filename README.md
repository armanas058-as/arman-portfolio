# Arman Shaikh — Beyond the Frame (Vertical Editorial Redesign)

Editorial portfolio redesign inspired by `vertical.framer.media`, built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, and Motion, populated with Arman Shaikh's real commercial projects, studio mockups, profile links, and PDF CV.

## Run

```powershell
$env:Path = "$env:USERPROFILE\.tools\node-v26.14.0-win-x64;$env:Path"
npm.cmd install
npm.cmd run dev        # http://localhost:3000
npm.cmd run build      # production build
npm.cmd run start      # serve production build
npm.cmd run typecheck
```

## Routes

- `/` — Editorial showcase matching Vertical's alternating dark (`#050609`), neon green (`#81FF28`), cool gray (`#D9D9D9`), off-white (`#F2F2F2`), and pure white (`#FFFFFF`) bands with tick-mark ruler dividers.
- `/work` — Full 18-project index with category filtering and Venetian-blind neon hover panels.
- `/work/[slug]` — Individual case studies for all 18 real projects.
- `/lab` — AI Creative Lab showcases and 4-step workflow.
- `/about` — Experience (`Kamal Product Co`), bio, portrait, rotating studio seal, and toolkit.
- `/contact` — Contact details, social links, CV download, and email brief form.
