# Việt Well

A website where people learn about fitness and wellness in Việt Nam, in English and Vietnamese.
Published by The Clubhaus.

## Where to change things

| To change | Open |
| --- | --- |
| Events in the calendar | `data/events.ts` |
| Sport tabs on the front page | `components/DisciplineTabs.tsx` |
| News cards from The Clubhaus | `components/Newsletter.tsx` |
| Strip of events we follow | `components/PartnerMarquee.tsx` |
| Stories | `data/stories.ts` |
| Beginner guides on the Learn page | `data/guides.ts` |
| City guides | `data/cities.ts` |
| Menus, buttons and short texts | `data/copy.ts` |
| Photos | `public/images/` |
| Colours and fonts | `tailwind.config.js` |

Every text has an English version (`en`) and a Vietnamese version (`vi`). Always change both.

## Events from the Content Planner

The Events tab of "ClubHaus Content Planner" is our first source for new events. Copy them into `data/events.ts`:

- When sources disagree, the organiser's own Facebook page wins: the cover picture, intro and newest posts. Check the year, old covers stay up.
- Add that page under `socials`. Set `confirmed: true` only when the page shows the 2027 date.
- No Facebook date: check a second listing. Only one source: set `tentative: true`.
- `url` is only for the organiser's own page. Any other page goes in `listing`.
- Skip duplicates and weekly club sessions.

## Before going live

- Check every event date with its organiser, then set `confirmed: true` in `data/events.ts`.
- Ask the people in the photos, and the photographer, for permission to use them here.
- Connect the forms: see `docs/forms/README.md`.
- Set `SITE_URL` to the public address. Until then the site asks Google not to list it.

## House rules

- Step 1 is information only: no tickets, bookings or payments. Events link to the organiser's own page.
- Việt Nam comes first. The calendar opens on Việt Nam; other places in Asia are one tap away.
- The Clubhaus is listed like every other organiser. The footer and About page say who publishes the site.
- Use only photos we own or have written permission to use.
- Health figures: Việt Nam's Ministry of Health first, then guidance for Asian adults, then international figures with a clear label.
- No prices and no audience numbers.
- This repository is public. Never add passwords, keys or people's contact details.

## Google AI Studio

The project runs on port 3000 with `npm run dev`. To publish it: `npm run build`, then `npm start`.
The code on the `main` branch is the current version.

## Run it on a computer

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run lint` checks the code for mistakes.
