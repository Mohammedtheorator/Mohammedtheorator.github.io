# mohammedtheorator.github.io

Portfolio of Mohammed Raheem. Static site built with Astro, deployed to GitHub Pages on every push to `main`.

## Pages

| Path | What it is |
| --- | --- |
| `/` | General portfolio |
| `/for/product/` | Product Manager version |
| `/for/sales/` | Account Executive version |
| `/for/customer-success/` | Customer Success and Account Management version |
| `/for/operations/` | Operations version |
| `/work/<slug>/` | One case study page per project |

Send the matching `/for/...` link with each application.

## Edit content

- Case studies: `src/data/projects.js`
- Role-track headlines, proof numbers, and project order: `src/data/tracks.js`
- College engineering projects: add them to the `engineering` array in `src/data/projects.js` (section and pages still to be built)

## Design rules

Textures and motion follow the Visual and Motion Rules: one texture per surface (blueprint grid on the hero, paper grain on the page, contour lines on the dark band), staged reveals one element at a time, ease in-out, 150 to 320 ms, no motion on the nav, and everything off under reduced motion.

## Analytics

PostHog (US cloud). Events: `$pageview`, `$pageleave`, autocapture clicks (key links carry `data-attr`), and `outbound_click` for email, LinkedIn, GitHub, and live apps. Every event carries the session property `track` (`product`, `sales`, `customer-success`, `operations`, or `general`), so you can see which version a visitor came through.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
