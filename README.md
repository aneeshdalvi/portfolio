# Aneesh Dalvi

Personal portfolio of a Staff Software Engineer building data and AI platforms.

**Live site: [aneeshdalvi.vercel.app](https://aneeshdalvi.vercel.app)**

## What the page is for

A hiring manager should get the level, employer, and domain in the first screen, then see the named platforms and stated outcomes in one scroll.

- **Hero:** Staff Software Engineer at Walmart Global Tech, plus four named figures from the résumé.
- **Selected work:** Allocation Platform, Helix, DataGate, the Spark ETL redesign, and SLA / data-quality work.
- **About:** the staff narrative, recognition, writing, and skills, on the page.
- **Allocation walkthrough:** optional depth after About. Sample numbers, no live model or company data.
- **Career:** experience and education as a readable list.

The layout is mobile-first. Motion is limited to the project drawings and respects the reduced-motion setting.

## Built with

- [Next.js](https://nextjs.org) (App Router) and TypeScript
- [Tailwind CSS](https://tailwindcss.com), with [shadcn/ui](https://ui.shadcn.com) form components
- Hosted on [Vercel](https://vercel.com)

The site is prerendered and has no backend or database.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | What it does           |
| --------------- | ---------------------- |
| `npm run dev`   | Start the dev server   |
| `npm run lint`  | Check the code         |
| `npm run build` | Create a production build |

## Editing content

Most text (profile, proof, projects, experience, education, skills, recognition) lives in [`lib/content.ts`](lib/content.ts).

```
app/                  Layout, page and global styles
components/sections/  Hero, work, about, career, and contact
components/           Allocation walkthrough, drawings, header
lib/content.ts        Site content
public/               Photo and logos
```

## Still needed from Aneesh

- A public résumé URL in `profile.resumeUrl`. Until then the résumé button stays hidden.
- A [Formspree](https://formspree.io) form ID if a contact form is wanted. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ID`. Without it, visitors use the email address.

## Deployment

Changes go through a pull request, where GitHub Actions runs lint and build. Merging to `main` deploys to Vercel.

## License

The code is under the [Apache License 2.0](LICENSE). Company and university logos are trademarks of their owners.
