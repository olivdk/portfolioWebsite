# PortfolioWebsite

Standalone Next.js and TypeScript recreation of the Figma Sites portfolio. The project serves its own assets and does not connect to Figma at runtime.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` to check TypeScript and `npm run build` to export the site into `out/`. Serve that folder with any static web host.

The page uses Helvetica Neue where installed and a Helvetica/Arial fallback elsewhere. The sphere's Inter font is bundled locally.

## Deploy to Vercel

Import the repository with the Next.js framework preset and use the repository root. The default build command runs `npm run build`. Optimized photos are committed in `public/portfolio-photos/`, so Vercel can build from the checkout alone.

## Add photos

With an empty `photos.json`, the sphere shows sample images in four aspect ratios. Adding your first photo replaces the samples with your configured images. Frames follow each image’s proportions and fit within 90% of the original slot dimensions.

Put image files in the sibling `Content/` folder. In `photos.json`, map each slot to a path relative to `Content/` and provide alt text. Slots 0–9 get the larger featured positions in the sphere. The shuffle button swaps up to 10 other photos into those positions. For collections larger than 10, use consecutive slot numbers starting at 0. For example:

```json
{
  "0": { "file": "editorial/cover.jpg", "alt": "Describe the photograph here" },
  "3": { "file": "portrait.webp", "alt": "Describe this photograph here" }
}
```

Slots without a photo use the Cue artwork. After changing the manifest or replacing a source photo, run `npm run sync:photos` with the sibling `Content/` folder available. Commit the updated manifest and files in `public/portfolio-photos/`. The script generates WebP files up to 1,600 pixels on the long edge for the sphere and up to 3,200 pixels for the photo viewer. The viewer requests the larger version when a photo opens.
