# Art Lounge

Art Lounge is a static Astro and TypeScript website for an independent contemporary art and culture platform. It includes a homepage, a filterable project archive, a program calendar, individual project and program pages, and About and Collaborate pages.

## Development

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The production build writes to `dist/`. Configure your static host to serve `404.html` for missing routes.

## Publishing and inquiries

Pushes to `main` deploy to [GitHub Pages](https://yuruini.github.io/art-lounge/) through the Pages workflow. It reads the origin and base path from GitHub. Set the contact settings below as repository Actions variables if needed.

For other static hosts, set `PUBLIC_SITE_URL` in the build environment to the production origin for absolute canonical and social sharing URLs. Set `PUBLIC_BASE_PATH` if the site runs under a path such as `/art-lounge`.

Copy `.env.example` to `.env` for local contact configuration or provide the same settings through the hosting build environment.

| Setting | Behavior |
| --- | --- |
| `PUBLIC_CONTACT_EMAIL` | Shows a mail link on Collaborate. |
| `PUBLIC_INQUIRY_ENDPOINT` | Enables a standard HTML form that sends a POST with `name`, `email`, `organization`, and `message`. The endpoint handles delivery, validation, and the response page. |

When both values are empty, the site displays a contact status. Rebuild after changing deployment or contact settings.

## Editorial updates

- Edit `src/data/content.ts` to add or revise projects, programs, galleries, and partnership areas. Each record's `slug` determines its detail route.
- Set a project's `selected` flag to feature it on the homepage and `archive` to feature it in the homepage archive section. Choose `wide` for a full-width cover or `split` for a side-by-side introduction.
- Add confirmed program dates as `YYYY-MM-DD`, update venues as they are announced, and supply the registration URL when it opens. Change a completed program's `phase` to `past`.
- Use `status: 'published'` for real entries. Concept detail pages carry a noindex directive. Replace sample art, descriptions, and other placeholder information with approved content as it becomes available.
- Store web-ready images in `public/artwork/` and update each image's asset path, dimensions, alt text, and caption in the content record. Editable artwork SVGs are in `artwork-source/`.
- Update navigation and sharing defaults in `src/data/site.ts`. The shared social graphic is `public/social.png` and the visual tokens are in `src/styles/global.css`.
