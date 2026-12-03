<p align="center">
  <img src=".github/assets/banner.svg" alt="Project Evolution Tree — animated portfolio and living changelog" width="100%">
</p>

<p align="center">
  <a href="https://lex9341.github.io/project-evolution-tree/"><img src="https://img.shields.io/badge/live%20demo-lex9341.github.io-2ea043?logo=github" alt="Live demo"></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Framer%20Motion-12-0055FF?logo=framer&logoColor=white" alt="Framer Motion">
  <img src="https://img.shields.io/badge/license-all%20rights%20reserved-lightgrey" alt="All rights reserved">
</p>

<p align="center">
  <b>A portfolio that shows where every project came from, where it stands and where it's going.</b><br>
  Every project has its status, stack, health, risks and next milestone, and its releases are drawn as an animated version tree.
</p>

<p align="center">
  <a href="https://lex9341.github.io/project-evolution-tree/"><b>🌐 Open the live site →</b></a>
</p>

![Overview](docs/screenshots/overview.png)

## ✨ Features

- **Featured work** with real cover images, plus portfolio-wide stats, health and the latest releases.
- **Searchable catalog.** Filter by status (released, in progress, planned) or search by stack, feature or category.
- **A page per project** with its cover, links, problem and solution, a **screenshot gallery with a lightbox**, core features, roadmap, risks and design rules.
- **Interactive version tree.** Major versions form the trunk, minor versions branch off it and patches become sub-branches. Click a node to open a drawer with its details.
- **Global roadmap board** and a chronological release feed.
- **Animated background**, motion transitions and a dark developer-grade theme.

### Versioning model

| Version | Meaning | Drawn as |
|---|---|---|
| `1.0.0`, `2.0.0` | Major release | Main trunk |
| `1.1.0`, `2.1.0` | Minor release | Branch |
| `1.1.1`, `2.1.1` | Patch | Sub-branch |

## 📸 Screenshots

| Featured work | Project catalog |
|---|---|
| ![Featured](docs/screenshots/featured.png) | ![Projects](docs/screenshots/projects.png) |

![Project page](docs/screenshots/project-page.png)

## 🗺 Routes

| Route | Page |
|---|---|
| `/#/` | Overview / command center |
| `/#/projects` | Searchable project catalog |
| `/#/projects/:slug` | Full version tree of one project |
| `/#/roadmap` | Released / in-progress / planned roadmap |

It uses `HashRouter`, so it runs on GitHub Pages or any static host without rewrite rules.

## 🚀 Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint      # oxlint
npm run build     # type-check + production build in dist/
```

## ✍️ Adding a project

All content is in [`src/data/projects.ts`](src/data/projects.ts). Add a project with its versions, an `accent` color and optional `cover` / `screenshots` (images go in `public/media/<slug>/`), and the catalog, tree, roadmap and stats update on their own. Projects without a cover get a generated one in their accent color.

```
src/
  data/projects.ts            portfolio content: projects, versions, roadmap
  data/status.ts              status and health definitions
  components/                 tree canvas, version cards, drawer, hero, panels
  pages/                      Home, Projects, Project, Roadmap, 404
  utils/projectStats.ts       derived portfolio statistics
```

## 📄 License

Source is public for portfolio purposes — all rights reserved. See [LICENSE](LICENSE).

---

<p align="center">Made by <a href="https://github.com/Lex9341">akiro</a></p>
