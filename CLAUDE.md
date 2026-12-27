# Portfolio Website — Design & Build Guidelines

## Owner
- Personal portfolio website for **Aneesh Dalvi**.

## Stack & Components
- Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui.
- The `@aceternity` shadcn registry is configured in `components.json` and connected via the `shadcn` MCP server. Search and install components from `shadcn` / `@aceternity` when appropriate instead of building generic boxes from scratch.

## Design Rules (Anti-AI-Slop)
- Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.
- Pick a clear, restrained visual direction: off-black (`#0A0A0B`) or crisp warm off-white background, strong typographic hierarchy, generous whitespace, and at most one intentional accent color.
- Do NOT use generic purple/cyan neon gradients, cluttered badge walls, or repetitive 3-column icon-in-a-box grids.
- Keep motion subtle, fast, and purposeful — never distracting.
- Design mobile-first and verify both desktop and mobile layouts.

## Engineering Rules
- Every button, link, and form must actually work. Never fake a form submission with a "Thanks!" message if no backend/handler is wired up; instead clearly note any missing links or credentials needed from Aneesh.
- Always run `npm run build` after major changes and fix all TypeScript, lint, or build errors before finishing.
