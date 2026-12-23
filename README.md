# PortfolioWebsite

Standalone Next.js and TypeScript recreation of the Figma Sites portfolio. The project serves its own assets and does not connect to Figma at runtime.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` to check TypeScript and `npm run build` to export the site into `out/`. Serve that folder with any static web host.

GitHub includes the generated `photo-catalog.json` and optimized images in `public/portfolio-photos/`. When the sibling `Content/` folder is absent, builds validate and use these committed assets. Original full-size source files stay local.

The page uses Helvetica Neue where installed and a Helvetica/Arial fallback elsewhere.

The portfolio shows every photo in `Content/` in a responsive masonry grid, preserving its aspect ratio. It uses four columns on desktop, two on tablets, and one on phones. The compact opaque white header stays visible while photos scroll behind it. Each reload randomizes the full collection in the browser; clicking a photo opens its larger version. There is no footer or shuffle control.

## Deploy to Vercel

Import the repository with the Next.js framework preset and use the repository root. The default build command runs `npm run build`. The committed catalog and optimized photos let Vercel build from the checkout alone.

## Add photos

With no images in `Content/`, the grid shows sample images in four aspect ratios. Adding your first photo replaces the samples.

Put image files in the sibling `Content/` folder or its subfolders. Development and production builds automatically discover every JPG, JPEG, PNG, WebP, AVIF, and GIF. No manifest entry is required to include a photo. Optionally, add a path relative to `Content/` and descriptive alt text to `photos.json`; otherwise the filename supplies the description. For example:

```json
{
  "0": { "file": "editorial/cover.jpg", "alt": "Describe the photograph here" },
  "1": { "file": "portrait.webp", "alt": "Describe this photograph here" }
}
```

Development and production builds create WebP files in `public/portfolio-photos/`, up to 1,600 pixels on the long edge for the grid and up to 3,200 pixels for the photo viewer. They also generate `photo-catalog.json` with image URLs, descriptions, and dimensions so the grid reserves each photo's space while loading. Photos below the first few load lazily, and the viewer loads its larger version when a photo opens. The original files stay in `Content/`. Restart the dev server after adding photos or run `npm run sync:photos` to refresh the catalog and WebP files. Rebuild to update the static export.
