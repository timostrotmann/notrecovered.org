# NOT Recovered

English-language ME/CFS advocacy site built with Astro and Tailwind CSS. GitHub Pages serves the static build.

## Development

Run `npm ci`, then `npm run dev`. Use `npm run build` and `npm run preview` to check the static site.

## Maintaining the site

- Edit the organisation directory in `src/data/network.ts`. Keep countries in alphabetical order and reserve `countryGroup` for confirmed NOT Recovered groups. Check each group’s own site and use a public profile from the [World ME Alliance](https://worldmealliance.org/about-us/our-members/) or [European ME Alliance](https://europeanmealliance.org/aboutus.shtml) when a direct link is unavailable.
- Edit downloadable guides and templates in `src/data/resources.ts`. Each unique slug generates a text file at `/resources/<slug>.txt`.
- Add sourced protests to `protests` in `src/data/campaigns.ts`. Use the local event date (`YYYY-MM-DD`). Each build sorts the ticker newest first and highlights the first entry. The form in `src/pages/contact.astro` uses the existing Formspree endpoint.
- Publish news in `src/content/blog/en`. Only English posts are built. Former language-prefixed URLs redirect to the root routes, and both legacy RSS endpoints serve the same English feed.
- Run `node scripts/maps.mjs` to regenerate the static globe and map from Natural Earth land data distributed by `world-atlas`. The globe is illustrative. The directory uses regional markers and a text alternative.

## Contributing

Please open a pull request or issue to suggest content, design or accessibility improvements.
