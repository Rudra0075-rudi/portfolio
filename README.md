# Rudra Joyti Maitra Soham — Portfolio

My personal portfolio, built with React and Vite, presenting projects in data analysis, web development, networking and AI automation. It has selected work, thesis research, and a full project index with a page per project.

[View portfolio](https://portfolio-one-plum-alfe087pyb.vercel.app) · [LinkedIn](https://www.linkedin.com/in/rudra-joyti-maitra-soham-50a9623b8/) · [GitHub](https://github.com/Rudra0075-rudi)

## Technology
React 19, Vite, Tailwind CSS, React Router and a Spline orb. Set in Unbounded and IBM Plex.

## Run locally
```bash
npm install
npm run dev
```

Use the local URL printed by Vite.

## Commands
| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint checks |

## Structure
- [src/data/](src/data/): projects and contact details
- [src/sections/](src/sections/): homepage sections
- [src/pages/](src/pages/): project index, project pages and 404
- [src/components/](src/components/): nav, orb, terminal, cursor and shared effects
- [src/index.css](src/index.css): colour and font tokens
- [public/](public/): static assets
- [vercel.json](vercel.json): rewrites every path to `index.html` so project URLs work when opened directly

## Editing content
- Projects: `src/data/projects.js`. Each entry becomes a card on `/projects` and its own page at `/projects/<slug>`. Set `featured: true` to show it on the homepage.
- Contact details: `src/data/profile.js`

## Extras
- Press `` ` `` (or Ctrl/Cmd+K, or the `>_` button) for a terminal. Commands live in `src/components/Terminal.jsx`.
- Accent themes (aqua, lime, ember, plasma) are defined in `src/lib/theme.js` and can be switched from the footer or with `theme <name>`.
- The intro plays once per browser session. All motion is turned off for visitors who prefer reduced motion.

## About me
I'm a Computer Science graduate from BRAC University, based in Dhaka. I work with SQL, Python and Power BI, build web applications, and explore practical AI workflows with n8n.

## Featured areas
Data quality and dashboards · Full-stack development · Workflow automation · Graph-learning research

**Author:** Rudra Joyti Maitra Soham
