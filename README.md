# Ritu Chahal’s portfolio

Ritu Chahal’s research and engineering portfolio uses Astro and TypeScript. Its JSON content system supports reusable project and publication pages with media and references. The design builds on [as-folio](https://github.com/dadangnh/as-folio), including its layouts, search, and theme controls. The intended site is [chahalritu.github.io](https://chahalritu.github.io/).

## Run locally

Use Node.js 24 and Yarn 4.13. On installations with Corepack, run `corepack enable` to make Yarn available.

```sh
yarn install --immutable
yarn dev
```

Use `yarn test:types` to check types, `yarn build` to generate the production site, and `yarn preview` to inspect it locally.

## Project guides

| Guide | What it covers |
| --- | --- |
| [Content](src/content/README.md) | Profile, projects, publications, photos, videos, and references |
| [Components](src/components/README.md) | Shared layouts and reusable UI components |
| [Deployment](docs/deployment/README.md) | GitHub Pages setup and publishing |
| [Distill assets](public/assets/js/distillpub/README.md) | Inherited assets for the optional Distill layout |

Start with [site.json](src/content/site.json). Copy the draft JSON examples in the project and publication folders when you have work to add. Keep this index current when adding module guides.

The upstream theme and this adaptation carry the [MIT license](LICENSE).
