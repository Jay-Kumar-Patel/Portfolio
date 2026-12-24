# Portfolio

Personal website built with Astro, TypeScript, Markdown and plain CSS.

- `npm run dev`: run locally at http://localhost:4321
- `npm run build`: check types and build the site into `dist/`

## Editing

- Name, intro and links: `src/site.ts`
- Photo: `src/assets/profile.jpg`
- Work, education and certifications: `src/background.ts`
- Homepage (About) text: `src/pages/index.astro`
- Colours (dark is the default, light below it), fonts and text sizes: `src/styles/global.css`
- Projects, posts and papers: one `.md` file each in `src/content/`. The file name becomes the URL. Add `draft: true` to hide one.

## Adding a blog post or paper note

Create `src/content/blogs/my-post.md` (or `src/content/research/my-paper.md`):

```md
---
title: Title of the post
summary: One line about it.
date: 2027-01-15
# Paper notes also need:   authors: [Author One, Author Two]
# Optional for papers:     venue, pdf (put the file in public/), code
---

Write here in Markdown.
```
