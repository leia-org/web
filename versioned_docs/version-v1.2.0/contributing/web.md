---
sidebar_position: 9
tags:
  - contributing
  - documentation
  - web
keywords:
  - LEIA
  - documentation
  - Docusaurus
  - contributing
  - web
  - docs site
authors:
  - name: Dangalcan
    url: https://github.com/Dangalcan
    image_url: https://github.com/Dangalcan.png
---

# Web (Documentation)

**Repository:** [leia-org/web](https://github.com/leia-org/web)

The official LEIA documentation website. This contains the site you are reading right now. Built with **Docusaurus 3**, **React 19**, and **TailwindCSS**. Deployed to GitHub Pages at [leia.ovh](https://leia.ovh).

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Docusaurus 3 | Static site generator and documentation framework |
| React 19 + TypeScript | UI components and custom pages |
| TailwindCSS 3 | Utility-first styling |
| @tailwindcss/typography | Prose styles for Markdown content |
| Framer Motion | Animations on the landing page |
| Mermaid.js | Diagram rendering inside docs |
| Prism | Code syntax highlighting |
| Lucide React | Icon library |
| MDX | Markdown with embedded React components |
| markdownlint | Markdown style checks |
| GitHub Actions + GitHub Pages | Build, pull request previews, hosting and deployment |

---

## Prerequisites

- **Node.js** 22, the version the CI uses
- **npm**

No environment variables are required for local development.

---

## Project Structure

```text
web/
├── docs/                        # Documentation of the next version (Markdown / MDX)
│   ├── img/                     # Images organised by category
│   ├── introduction/            # Getting started docs
│   ├── teachers/                # Teacher guide (Designer, Workbench, students, FAQ)
│   ├── tutorials/               # Quick start and teaching scenarios
│   ├── featured-leias/          # One page per featured LEIA
│   ├── installation/            # Simple guide to install and deploy LEIA
│   ├── contributing/            # This section
│   ├── Team/                    # Team page
│   └── support.md               # Help and support
├── versioned_docs/              # One snapshot of docs/ per released version
├── versioned_sidebars/          # Sidebar of each released version
├── versions.json                # List of released versions, newest first
├── src/                         # React source code
│   ├── components/              # Landing page components (Hero, Features, About…)
│   ├── css/
│   │   └── custom.css           # Global styles (Tailwind imports + custom utilities)
│   ├── data/                    # JSON data of the landing and team pages (LEIAs, people, universities)
│   ├── lib/
│   │   └── utils.ts             # Shared utility functions
│   ├── pages/
│   │   ├── index.js             # Landing page entry point
│   │   └── versions.js          # Page that lists the documentation versions
│   └── theme/                   # Swizzled Docusaurus components
│       ├── DocTagsListPage/     # Custom tags page
│       ├── Footer/              # Custom footer
│       ├── Navbar/              # Custom navbar
│       └── NavbarItem/          # Custom navbar items
├── static/                      # Static assets
│   ├── img/                     # Logo, favicon, social card
│   ├── landing-clips/           # Video clips of the landing page
│   ├── leias_images/            # Pictures of the LEIAs on the landing page
│   ├── team/                    # Photos of the Team page without a GitHub avatar
│   └── universities_images/     # Logos of the universities
├── .github/
│   ├── workflows/               # ci.yml (pull requests) and deploy.yml (publication)
│   └── scripts/                 # Preview logic used by the workflows, with its tests
├── docusaurus.config.js         # Main Docusaurus configuration
├── sidebars.js                  # Sidebar structure definition
├── tailwind.config.js           # TailwindCSS configuration
├── .markdownlint.json           # Markdown lint rules
└── package.json                 # Dependencies and npm scripts
```

---

## Local Development

1. Fork and clone the repository:

   ```bash
   git clone <your-fork-url>
   cd web
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

The site will be available at `http://localhost:3000` with hot-reload enabled.

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| Dev server | `npm start` | Start local dev server with hot-reload |
| Build | `npm run build` | Build the production-ready static site |
| Serve | `npm run serve` | Serve the built site locally for testing |
| Clear cache | `npm run clear` | Delete the Docusaurus build cache |
| Write translations | `npm run write-translations` | Generate i18n translation files |
| Write heading IDs | `npm run write-heading-ids` | Auto-generate anchor IDs for headings |
| Lint Markdown | `npm run lint:md` | Check Markdown files for style issues |
| Lint Markdown (fix) | `npm run lint:md:fix` | Auto-fix Markdown style issues |
| Version docs | `npm run docs:version <version>` | Snapshot current docs as a new version |

`package.json` also has `npm run deploy`, the Docusaurus command that pushes a build to the `gh-pages` branch. Do not use it: the site is published by the GitHub Actions workflow described in [Deployment](#deployment).

---

## Adding or Updating Documentation

### New Pages

1. Create a `.md` or `.mdx` file inside the appropriate `docs/` category folder.
2. Add frontmatter at the top of the file:

   ```md
   ---
   sidebar_position: 2
   ---
   ```

3. Images go in `docs/img/<category>/` and are referenced with relative paths:

   ```md
   ![Alt text](../img/introduction/image.png)
   ```

### Diagrams

Mermaid diagrams are supported out of the box. Use a fenced code block with the `mermaid` language tag:

````md
```mermaid
graph LR
    A[Designer] --> B[Runner]
    B --> C[OpenAI]
```
````

### Versioning

The site serves several versions of the documentation:

- `docs/` is the **Next** version, published under `/docs/next`.
- `versioned_docs/version-<version>/` holds one snapshot per released version. The newest one in `versions.json` is what readers get at `/docs`.

A change made only in `docs/` is therefore not visible at `/docs` until the next version is cut. To correct the documentation that readers see today, apply the same change in `docs/` and in the folder of the latest version under `versioned_docs/`.

To snapshot the current docs as a new version:

```bash
npm run docs:version <version>
```

This creates a `versioned_docs/version-<version>/` folder and adds the version to the version selector in the navbar.

### Styling

- Global styles live in `src/css/custom.css`.
- Use predefined Tailwind classes and custom utilities such as `.glass-card` and `.glass-panel`.
- Follow the LEIA brand: **Vibrant Violet** primary (`#7c3aed`), dark slate backgrounds.
- Do not add inline styles. Use Tailwind classes or extend `custom.css`.

---

## Deployment

Publication is automatic and runs through two GitHub Actions workflows:

- **`.github/workflows/ci.yml`** runs on every pull request. It lints the Markdown (`npm run lint:md`) and builds the site. A failing lint or a broken link fails the check.
- **`.github/workflows/deploy.yml`** publishes to GitHub Pages. A push to `main` rebuilds and deploys the production site at [leia.ovh](https://leia.ovh). A successful pull request build is published as a preview at `https://leia.ovh/pr-preview/pr-<number>/`, and a bot comment in the pull request links to it. The preview is removed when the pull request is closed or merged.

In a preview, open `/docs/next/` to see the changes made in `docs/`.

---

## Contributing

1. Fork the repository and create a branch off `main`:

   ```bash
   git checkout -b docs/my-change
   ```

2. Follow the project structure above when adding new documentation pages or sections.

3. Run the dev server and verify your changes locally before opening a PR:

   ```bash
   npm start
   ```

4. Lint your Markdown files and fix any issues:

   ```bash
   npm run lint:md:fix
   ```

5. Make sure the site **builds without errors**:

   ```bash
   npm run build
   ```

6. Use **Conventional Commits** for your commit messages (`docs:`, `feat:`, `fix:`, etc.).

7. Open a Pull Request against `main`. **Include screenshots** for any visual or layout changes.
