# Cristina Soriano · Portfolio

**B2B marketing that understands people · Data, psychology & AI**

Personal portfolio of Cristina Soriano González, International Marketing Specialist at MEYLE AG (Hamburg).
Designed and built by me, with AI as a co-pilot.

🔗 **Live site:** [portfolio.mystina.blog](https://portfolio.mystina.blog) · **LinkedIn:** [in/cristina-soriano-gonzalez](https://www.linkedin.com/in/cristina-soriano-gonzalez)

![Preview](public/og-image.png)

## What’s inside

| Section | What it does |
|---|---|
| Hero | Animated name reveal and floating “Data · Psychology · AI” tags |
| Marquee & stats | A moving keyword ribbon and numbers that count up on scroll |
| Experience | Interactive timeline, from Madrid (2021) to Hamburg (2026) |
| Approach | Interactive Venn diagram: data, psychology and AI, with me in the middle |
| Currently exploring | Focus areas at MEYLE AG, on cards that tilt with the cursor |
| Ideas lab | Side projects, “How I built it” and **Identity Lab**, my portfolio service for other professionals |
| Education | Psychology degree and Master in Digital Marketing (ESIC) |
| Beyond work | Who I am, my roots and my balance, in three tabs |
| Contact | Contact form that prepares an email, plus a downloadable CV |

## Design system

- **Typography:** Instrument Serif (headings) + DM Sans (text)
- **Colours:** granate `#7A1F33`, rosa palo `#EED3CF`, cream `#F8EFE8`, ink `#2B1D1D`
- **Motion:** subtle, scroll-based animations with Framer Motion; all of them respect `prefers-reduced-motion`
- The same brand is shared with my editorial blog, [Mystina](https://mystina.blog).

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React + Vite 8), prerendered as a static site
- Tailwind CSS v4
- Framer Motion
- TypeScript
- Docker + nginx (unprivileged), published with GitHub Actions to `ghcr.io`

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173 (or the port shown in the terminal).

## Publishing

Hosted on my own server: every push to `main` builds a Docker image with GitHub Actions,
Watchtower updates the container and Cloudflare Tunnel serves it at portfolio.mystina.blog.
Server setup: [`deploy/GUIA_JUAN.md`](deploy/GUIA_JUAN.md).

```bash
npm run build      # static site in dist/client
```

---

Want a portfolio like this one? [Let’s work together](mailto:csorianogonzalez99@gmail.com?subject=I%20want%20a%20portfolio%20like%20yours).
