# Miguel Andrade - Personal Website

Personal website and blog built with Astro.

## Tech stack

- Astro
- TypeScript
- Markdown
- CSS
- GitHub Pages

## Development

### Requirements

- Node.js 24
- npm

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Build the website

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project structure

```text
src/
├── components/
├── content/
│   └── blog/
├── data/
├── layouts/
├── pages/
└── styles/

public/
├── cv/
└── img/
```

## Writing articles

Create a Markdown file inside:

`src/content/blog/`

Example:

`src/content/blog/programming/my-article.md`

Every article must contain:

- title
- description
- pubDate

Optional properties:

- updatedDate
- category
- tags
- draft

## Publishing

Push changes to the main branch.

GitHub Actions automatically builds and deploys
the website to GitHub Pages.

## Website

https://miguelfandrade.github.io/miguel_andrade/
