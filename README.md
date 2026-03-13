# Portfolio Website

Source code for my personal website at [roycs-portfolio.vercel.app](https://roycs-portfolio.vercel.app).

Built with Vite, plain HTML, modular CSS, and vanilla JavaScript. No UI frameworks or runtime dependencies.

## Running locally

Requires Node.js 20.19+ and npm.

```bash
git clone https://github.com/RoyCoding8/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

To build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Repo layout

- `index.html`: page content and theme bootstrap script
- `public/Shashwata_Roy_CV.pdf`: CV served at `/Shashwata_Roy_CV.pdf`
- `public/favicon.svg`: site icon
- `src/styles/`: theme tokens (`tokens.css`), base typography (`base.css`), page layout (`layout.css`), and section styles (`components.css`)
- `src/components/`: theme toggle (`theme.js`), navigation and mobile drawer (`navigation.js`), and accessible coursework tabs (`coursework.js`)

## Deployment

Pushing to `main` deploys automatically on Vercel.

## License

[Apache 2.0](LICENSE)
