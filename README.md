# Mathuram Caterers website

Static site built with [Astro](https://astro.build).

    npm install
    npm run dev                                   # local preview
    SITE_URL=https://your-domain npm run build    # output in dist/

`SITE_URL` turns on canonical links, the sitemap and share-image URLs.

- **Prices and dishes:** `src/data/menu.ts`. Every page and the price calculator read from it.
- **Phone, WhatsApp, address:** `src/data/business.ts`
- **Photos and video:** `src/assets/` and `public/video/`. These are free-licence stock (Unsplash, Pexels). Replace a file with the same name to use real photos.

The New Year and Christmas prices are seasonal. Update `buckets`, `feasts` and `couples` in the menu file, and the notes beside them in `src/pages/`, when the offer ends.

## Draft mode

`vercel.json` tells search engines not to list the site. Delete the `X-Robots-Tag` header there at the real launch.

## Opening scene

`src/components/Pot.astro` plays when the home page is opened or refreshed. It is skipped when coming from another page of the site, on a tap or scroll, and for visitors who prefer less motion. The lid (`src/assets/lid.png`) is sized to the pot in `pot.jpg`, so replace both together.
