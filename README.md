# Sundae Engineering Site

The Sundae Engineering landing page: a single-page React site built with Vite and Tailwind CSS. `PRODUCT.md` describes the audience and voice, and `DESIGN.md` the visual system.

## Quick start

```bash
bun install
bun run dev
```

Local dev server runs on `http://localhost:4317`.

## Build

```bash
bun run build
bun run preview
```

Preview server runs on `http://localhost:4318`.

## Project structure

- `src/SundaeSite.jsx`: page composition
- `src/layout/`: header and footer
- `src/sections/`: one file per page section, each holding its own copy
- `src/components/`: shared pieces (section headings, contact form, hero illustration)
- `src/config.js`: contact address
- `src/index.css`: design tokens and component classes
- `public/sundae-mark.svg`: logo mark
