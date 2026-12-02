# Portfolio

This Next.js app is statically exported for GitHub Pages. The workflow at
`../.github/workflows/deploy.yml` builds the app from this directory and deploys
the generated `out/` directory.

In the repository's **Settings → Pages**, set the build and deployment source
to **GitHub Actions**. The workflow uses `/portfolio` when publishing at
`https://1shtarin.github.io/portfolio/`. If a custom domain is configured in
GitHub Pages settings, it automatically builds with root-relative paths instead.

For local development, run `npm install` once and then `npm run dev`. The
GitHub Pages base path is only set by the deployment workflow.
