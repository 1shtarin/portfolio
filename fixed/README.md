# Portfolio

This Next.js app is statically exported for GitHub Pages. The workflow at
`../.github/workflows/deploy.yml` builds the app from this directory and deploys
the generated `out/` directory.

In the repository's **Settings → Pages**, set the build and deployment source
to **GitHub Actions**. The workflow publishes this project at
`https://1shtarin.github.io/portfolio/`.

For local development, run `npm install` once and then `npm run dev`. The
GitHub Pages base path is only set by the deployment workflow.
