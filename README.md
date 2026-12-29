# Site

Public website for ReShaped. Hosted on GitHub Pages at [reshaped.studio](https://reshaped.studio/).

The landing page presents Reshaped Studio, a local agency for small businesses. It is built with Eleventy, plain CSS, and one small script.

- **Services, prices, and booking:** edit `src/_data/studio.js`. Paste a calendar link into `bookingUrl` and every booking button uses it. While it is empty, the buttons open an email that is already started.
- **Page copy:** `src/index.njk`.
- **Hero:** `src/_includes/hero.njk` holds the four moments of the day. The art is in `src/img/studio/`, with a day and a night version of the street at three sizes.
- **Font:** Gelasio, self-hosted under the SIL Open Font License.

`/about/` and `/how-we-work/` redirect to the landing page. The three example Design Plans remain at their own addresses, but are not linked from the landing page and are marked `noindex`.

Pushes to `main` deploy through GitHub Actions after content, interaction, link, and asset checks. The workflow also supports manual deployment. Pages must use GitHub Actions as its publishing source. The build reads the host and path prefix from `actions/configure-pages`, so it supports both the project URL and its configured custom domain.

```
npm ci
npm run build
npm run serve
```

Brand reviews and direction notes are in the private `studio` repository, under `brand/`.

This repo includes the shared [Many Hats](https://github.com/reshaped-studio/many-hats) team and the [Design Dash](https://github.com/reshaped-studio/design-dash) workflow as submodules. Clone with `--recurse-submodules`. `AGENTS.md` points at both.

## Design Plan examples

Edit `src/_data/designPlans.json` to maintain the example plans. The shared template is `src/design-plans/example.njk`; wireframes are explicit SVG assets in `src/img/design-plans/`. Authoring notes are in `src/design-plans/README.md`. No private studio content is automatically included.

```
npm run test:design-plans
npm run build
python3 scripts/verify-plan-build.py _site
```

For a subdirectory build, set `PATH_PREFIX` and pass the same prefix as the second argument to the verifier. To create a preview whose links work directly from local files, run `python3 scripts/refresh-file-preview.py _site /absolute/preview/path`. The conversion touches generated output only.

## Domain

Porkbun DNS uses an apex ALIAS to `reshaped-studio.github.io` and a `www` CNAME to the same host, each with TTL 600. The previous wildcard parking record was removed with the owner’s approval. GitHub Pages settings select `reshaped.studio`; configure HTTPS enforcement once GitHub issues its certificate. No CNAME file is needed for the Actions publishing source.
