# Portfolio website

Krzysztof Zając’s portfolio, built with React, TypeScript, and Vite. The published site is at https://krzysztof400.github.io/portfolio-website/.

Use Node.js 20 or later.

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Vite prints the local preview URL. The production build runs TypeScript checks before writing to `dist/`. GitHub Pages serves the site under `/portfolio-website/`.

Project and experience details are in `src/portfolio.ts`. To update the CV, replace `public/Krzysztof_Zajac_CV.pdf`.

Run `npm run deploy` to build and publish to the `gh-pages` branch.

## Feed

Write each post in a Markdown file such as `src/posts/first-post.md`, then add it to the array in `src/posts.ts`. Posts appear newest first.

```ts
import firstPost from './posts/first-post.md?raw'

// Add this object to the posts array.
{
  date: '2026-11-30',
  title: 'First post',
  cover: { src: '/feed/first-post/cover.jpg', alt: 'Describe the cover photo' },
  markdown: firstPost,
}
```

Put feed photos under `public/feed/` and refer to them with `/feed/…` paths. The optional cover appears to the right of the title. To add more photos in the body, place Markdown images where you want them.

```markdown
## A section of the post

Write **bold text**, lists, links, blockquotes, or fenced code blocks.

![Describe this photo](/feed/first-post/detail.jpg)
```
