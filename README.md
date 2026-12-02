# NonLooped Portfolio

Personal portfolio for [NonLooped](https://nonlooped.xyz/), a full-stack developer and digital artist building desktop apps, agentic workspaces, developer tools, web apps, and Roblox worlds. Built with Next.js and Tailwind CSS.

## Live Site

<https://nonlooped.xyz/>

## Tech Stack

- Next.js 16 (App Router, Turbopack dev)
- React 19 & TypeScript
- Tailwind CSS 4
- Framer Motion
- next-themes (light / dark / system)

## Features

- Hero with retained brand positioning, experience highlights, scroll parallax, and animated tech marquee
- Featured public flagships (Cerium, NativePi, Roblox Suite, Shardwire) and supporting open-source builds driven by `src/data/projects.json`
- Contact section with copy-to-clipboard email and Discord, plus social links
- Sticky navbar with section-aware active state and theme toggle
- Scroll progress indicator
- SEO: sitemap, `robots.txt`, Open Graph image, web manifest, and JSON-LD structured data

## Project Structure

```
src/
├── app/              # Routes, metadata, OG image, and global styles
├── components/       # Page sections and UI primitives
├── data/             # Public projects and tech stack content
├── lib/              # Site config, JSON-LD, and shared utilities
└── types/            # TypeScript definitions
```

## Getting Started

```bash
git clone https://github.com/nonlooped/portfolio.git
cd portfolio
npm install
npm run dev
```

Open <http://localhost:3000> in your browser.

### Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (defaults to `https://nonlooped.xyz`) |

## Build & Deploy

```bash
npm run build
npm start
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
