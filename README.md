# Aneesh Dalvi

Personal portfolio of a Staff Software Engineer building data and AI platforms.

**Live site: [aneeshdalvi.vercel.app](https://aneeshdalvi.vercel.app)**

## Highlights

- **Allocation Platform walkthrough:** scroll or use the chapter buttons to explore a cost allocation question, a P&L simulation and a proposed rule change. It is scripted with sample numbers, with no live model or company data.
- **Project drawings:** each illustration follows scroll position and reverses as you scroll back.
- **Career timeline:** work and study side by side on wide screens, with a connected list of roles on smaller screens.
- **Details:** a cursor spotlight, scroll-driven motion and a header that unfolds from "AD" into the full name.

The layout is mobile-first, and the animations respect the reduced motion setting.

## Built with

- [Next.js](https://nextjs.org) (App Router) and TypeScript
- [Tailwind CSS](https://tailwindcss.com), with [shadcn/ui](https://ui.shadcn.com) form components
- Native CSS scroll timelines and a React-controlled SVG walkthrough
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

Most text (profile, projects, experience, education and skills) lives in [`lib/content.ts`](lib/content.ts).

```
app/                  Layout, page and global styles
components/sections/  Hero, projects, career and contact
components/           Demo, drawings, header, About panel and more
lib/content.ts        Site content
public/               Photo and logos
```

## Contact form (optional)

The form stays hidden until a [Formspree](https://formspree.io) form ID is set. Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_FORMSPREE_ID=your_form_id
```

On Vercel, add the same variable in the project settings and redeploy.

## Deployment

Changes go through a pull request, where GitHub Actions runs lint and build. Merging to `main` deploys to Vercel.

## License

The code is under the [Apache License 2.0](LICENSE). Company and university logos are trademarks of their owners.
