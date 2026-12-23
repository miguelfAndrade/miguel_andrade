# AGENTS.md

Guidelines for AI coding agents working on this repository.

## Project overview

This repository contains Miguel Andrade's personal blog.

The website is built with Astro and deployed as a static website using GitHub Pages.

The main goals are:

- Maintain a minimalist, editorial visual identity.
- Publish personal articles and technical content using Markdown.
- Keep the implementation simple, maintainable and lightweight.
- Preserve good accessibility, responsive design and SEO practices.
- Avoid unnecessary dependencies and client-side frameworks.

### Technology stack

| Technology | Purpose |
|---|---|
| Astro 7 | Static website framework |
| TypeScript | Client-side scripts and typed code |
| Markdown | Blog content |
| CSS | Styling and responsive layouts |
| astro-mermaid | Mermaid diagram rendering |
| Shiki | Code syntax highlighting |
| GitHub Actions | Build and deployment |
| GitHub Pages | Website hosting |

## Development environment

### Requirements

- Node.js 24
- npm

### Commands

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the production website:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run the Astro CLI:

```bash
npm run astro -- --help
```

Use `npm ci` instead of `npm install` when reproducing an environment from the committed `package-lock.json`.

### Development rules

- Use the existing npm scripts instead of invoking tools through unrelated package managers.
- Do not modify dependency versions unnecessarily.
- Keep `package-lock.json` synchronized with changes to `package.json`.
- Do not commit generated output such as `dist/` or local development caches.
- Do not introduce environment variables or backend services unless explicitly required.

## Project architecture

### Directory structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── public/
│   ├── cv/
│   └── img/
│
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── PostCard.astro
│   │   └── ...
│   │
│   ├── content/
│   │   └── blog/
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── PostLayout.astro
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [...slug].astro
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   └── content.config.ts
│
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

Follow the existing directory structure when adding functionality. Only introduce new directories when there is a clear architectural reason.

### Pages and routing

Astro uses file-based routing.

- `src/pages/index.astro`: Homepage.
- `src/pages/about.astro`: About page.
- `src/pages/404.astro`: Not-found page.
- `src/pages/blog/index.astro`: Blog listing.
- `src/pages/blog/[...slug].astro`: Individual blog articles.

Use Astro's dynamic routing and static generation capabilities for new routes.

All internal links and asset references must work under the GitHub Pages repository base path.

Use:

```js
const base = import.meta.env.BASE_URL;
```

Avoid hardcoding root-relative URLs such as `/blog/` or `/img/icon.webp` when they need to work under the repository base path.

## Astro components

Components are located in `src/components/`.

Layouts are located in `src/layouts/`.

### Conventions

- Use `.astro` components for static content and layouts.
- Use TypeScript for client-side scripts when appropriate.
- Prefer server-side rendering at build time over unnecessary browser-side rendering.
- Keep components focused on a single responsibility.
- Reuse existing components instead of duplicating markup.
- Keep component-specific styles close to their components when appropriate.
- Use semantic HTML elements.
- Add accessible labels and appropriate ARIA attributes to interactive controls.

Do not introduce React, Vue, Svelte or another frontend framework unless a specific requirement justifies it.

## Blog content

Blog articles are stored as Markdown files in:

```text
src/content/blog/
```

Organize articles into descriptive subdirectories when useful.

Example:

```text
src/content/blog/
├── programming/
│   ├── astro-introduction.md
│   └── software-architecture.md
├── graphics/
│   └── opengl-notes.md
└── personal/
    └── first-post.md
```

### Content collection

The blog collection is defined in `src/content.config.ts`.

The current schema contains:

| Property | Required | Description |
|---|---|---|
| `title` | Yes | Article title |
| `description` | Yes | Article summary |
| `pubDate` | Yes | Publication date |
| `updatedDate` | No | Last update date |
| `category` | No | Article category |
| `tags` | No | Article tags |
| `draft` | No | Whether the article is unpublished |

Keep the content schema consistent with the actual requirements of the blog.

When modifying the schema, check all existing Markdown articles for compatibility.

### Writing new articles

Create a Markdown file inside `src/content/blog/`.

Example:

```markdown
---
title: "My New Article"
description: "A short description of the article."
pubDate: 2026-12-23
category: "Programming"
tags:
  - Astro
  - Web Development
draft: false
---

# Introduction

Write the article here.
```

New articles should be discovered automatically by the content collection. Do not introduce manual article registration.

### Draft articles

Use:

```yaml
draft: true
```

Draft articles must not appear in public listings or generated public article routes.

Keep the filtering logic consistent across the homepage, blog listing and dynamic article routes.

## Markdown and diagrams

The website supports Markdown and Mermaid diagrams.

### Code blocks

Use fenced code blocks with the appropriate language identifier:

````markdown
```typescript
const message: string = "Hello world";
```
````

Syntax highlighting is provided by Shiki.

The configured themes are:

- `github-light`
- `github-dark`

Preserve compatibility with the website's light and dark themes.

### Mermaid diagrams

Mermaid is integrated through `astro-mermaid`.

Write diagrams directly inside Markdown articles:

````markdown
```mermaid
flowchart TD
    A[User] --> B[Website]
    B --> C[Astro]
    C --> D[GitHub Pages]
```
````

Do not replace Mermaid diagrams with manually generated images unless the content specifically requires an image.

Keep diagrams readable, responsive and compatible with the website's theme.

## Styling and design

Global styles are maintained in:

```text
src/styles/global.css
```

### Design principles

- Maintain the minimalist and editorial visual identity.
- Prefer whitespace and typography over decorative elements.
- Keep layouts simple and consistent.
- Avoid unnecessary animations and visual effects.
- Ensure all pages work on desktop, tablet and mobile.
- Maintain consistent spacing, typography, colours and borders.

### CSS conventions

- Use CSS custom properties for shared design tokens.
- Reuse existing variables instead of hardcoding repeated values.
- Keep selectors specific and avoid unnecessary global overrides.
- Use responsive media queries when needed.
- Respect `prefers-reduced-motion`.
- Ensure visible keyboard focus states.
- Maintain sufficient colour contrast.

Do not introduce a CSS framework or utility-first CSS library without a clear reason.

## Theme system

The website supports light and dark themes.

The theme implementation is shared between:

- `src/layouts/BaseLayout.astro`
- `src/components/Header.astro`
- `src/styles/global.css`

### Behaviour

- Respect the visitor's operating system preference by default.
- Allow visitors to switch themes manually.
- Persist manual selections using `localStorage`.
- Apply the selected theme before the page is painted to avoid theme flashing.
- Keep the theme consistent across navigation and page reloads.
- Preserve accessible theme-toggle labels and states.

### Implementation rules

- Use the existing `data-theme` attribute on the HTML root element.
- Use the existing CSS custom properties for theme-dependent colours.
- Do not introduce another theme management mechanism.
- Ensure Mermaid diagrams and code blocks remain readable in both themes.
- Test both themes whenever shared layout or styling changes are made.

## Astro configuration

The main configuration is `astro.config.mjs`.

Important settings:

- `site`: `https://miguelfandrade.github.io`
- `base`: `/miguel_andrade`
- `trailingSlash`: `always`
- Mermaid integration through `astro-mermaid`.
- Shiki light and dark syntax highlighting.

Do not change the deployment URL, repository base path or trailing-slash strategy without checking the consequences for GitHub Pages and internal links.

When adding an Astro integration, prefer official integrations or well-maintained packages and explain why the dependency is needed.

## GitHub Pages deployment

The website is deployed through:

```text
.github/workflows/deploy.yml
```

The deployment workflow:

1. Runs when changes are pushed to `main`.
2. Builds the Astro website.
3. Deploys the generated output to GitHub Pages.

Keep the deployment workflow compatible with the Astro configuration and GitHub Pages.

Do not change the deployment branch or publishing configuration unless explicitly requested.

Do not commit the generated `dist/` directory.

## Future development considerations

The following improvements are planned but are not necessarily implemented:

- Portuguese language support.
- Website search.
- Further improvements to the theme system.

When implementing these features:

- Prefer Astro's built-in capabilities where possible.
- Keep English as the default language unless explicitly requested otherwise.
- Preserve existing public URLs whenever possible.
- Avoid introducing unnecessary runtime services or backend dependencies.
- Keep the implementation compatible with static GitHub Pages hosting.

Do not implement planned features unless they are part of the current task.

## Code quality and verification

Before considering a change complete:

1. Review the existing implementation before modifying it.
2. Keep changes focused on the requested task.
3. Reuse existing components, styles and utilities.
4. Avoid unrelated refactoring.
5. Check for broken links and incorrect asset paths.
6. Verify responsive behaviour when changing layouts.
7. Run the production build.

Minimum verification command:

```bash
npm run build
```

For changes affecting the development experience or generated pages, also run:

```bash
npm run dev
npm run preview
```

Fix build errors introduced by your changes.

Do not claim that a task is complete if the relevant build or verification has not been performed.

## Documentation

Consult the official Astro documentation when working on framework-specific functionality:

- Astro documentation: https://docs.astro.build/
- Project structure: https://docs.astro.build/en/basics/project-structure/
- Astro components: https://docs.astro.build/en/basics/astro-components/
- Routing: https://docs.astro.build/en/guides/routing/
- Content collections: https://docs.astro.build/en/guides/content-collections/
- Markdown: https://docs.astro.build/en/guides/markdown-content/
- Styling: https://docs.astro.build/en/guides/styling/
- Internationalization: https://docs.astro.build/en/guides/internationalization/
- GitHub Pages deployment: https://docs.astro.build/en/guides/deploy/github/

Consult the Mermaid documentation for diagram syntax:

- https://mermaid.js.org/

Prefer official documentation over outdated tutorials or assumptions about framework behaviour.

## General agent guidelines

- Read the relevant source files before making changes.
- Explain assumptions when requirements are ambiguous.
- Prefer the simplest solution that satisfies the requirement.
- Do not add abstractions for one-off functionality.
- Do not introduce dependencies without justification.
- Do not overwrite existing user content.
- Do not expose secrets, credentials or private configuration.
- Do not modify unrelated files.
- Keep documentation consistent with the actual implementation.
- Summarize changed files and verification results when completing a task.