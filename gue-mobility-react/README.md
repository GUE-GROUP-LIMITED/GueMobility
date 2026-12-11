# GUE Mobility Website (React + Vite)

This repository contains a React + Vite website for GUE Mobility Limited, a Gue Group company focused on EV solutions, vehicle refurbishment, assembly and maintenance, parts and accessories, fleet management, and smart mobility systems.

## SEO and Indexing

- Canonical URL is set to `https://mobility.guegroup.com/` in `index.html`.
- Open Graph and Twitter meta tags are configured in `index.html`.
- Structured data (Organization and WebSite) is included via JSON-LD in `index.html`.
- `public/robots.txt` and `public/sitemap.xml` are configured for crawler discovery.
- `public/og-image.png` is provided for social previews.
- `vercel.json` redirects the legacy `guemobility.com` and `www.guemobility.com` hosts to `mobility.guegroup.com` when those hosts are attached to the deployment.

### Bing Webmaster Verification

1. Open `index.html`.
2. Replace `REPLACE_WITH_BING_VERIFICATION_CODE` in the `msvalidate.01` meta tag with your Bing verification token.
3. Deploy the site and re-run verification in Bing Webmaster Tools.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
