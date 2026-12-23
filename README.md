# adrian-grimm.net

Personal homepage, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com) and hosted on GitHub Pages.

## Develop

```sh
nvm use        # Node version from .nvmrc
npm install
npm run dev    # http://localhost:4321
npm run build  # type check, then build to dist/
npm run preview
```

## Edit

- Homepage text and links: `src/data/profile.ts`
- Link logos: `src/data/icons.ts` (sources and licenses are noted there)
- Legal pages: `src/pages/impressum.astro`, `src/pages/privacy.astro`
- Portrait: `src/assets/portrait.png`; the link preview image is `public/og.png`
- Colors and font: `src/styles/global.css`

## Deploy

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.
In the repository settings, Pages uses "GitHub Actions" as its source and `adrian-grimm.net` as its custom domain.
