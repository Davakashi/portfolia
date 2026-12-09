# davakashi.dev

Personal portfolio of Davaajargal Tumurtogoo, full-stack developer from Ulaanbaatar. Next.js (App Router), TypeScript, Tailwind CSS.

## Run

```bash
npm install
cp .env.example .env.local   # optional: contact form delivery
npm run dev
```

## Edit content

All copy lives in `data/`:

| File                  | Holds                                                              |
| --------------------- | ------------------------------------------------------------------ |
| `data/site.ts`        | name, links, email, hero, terminal lines, about, stats, education  |
| `data/skills.ts`      | skill groups and the marquee                                       |
| `data/projects.ts`    | project cards + detail modal content (array order = display order) |
| `data/experiences.ts` | timeline entries                                                   |

Images are in `public/`. Put the CV at `public/Davakashi-CV.pdf`.

## Contact form

`POST /api/contact` validates the input and sends it through [Resend](https://resend.com). Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (a sender on a verified domain). Without a key, dev logs messages to the console and production returns 503.

## Scripts

`dev`, `build`, `start`, `lint`, `typecheck`, `test`, `format`.
