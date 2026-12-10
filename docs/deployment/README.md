# Deployment

[Back to the project README](../../README.md)

The user-site repository is `chahalritu/chahalritu.github.io`. In its GitHub settings, select **Pages → Build and deployment → Source → GitHub Actions**.

If GitHub Actions is disabled, enable workflows from the **Actions** tab before starting a deployment.

The [Pages workflow](../../.github/workflows/deploy.yml) runs on pushes to `main` and can also be started from the Actions tab. It checks TypeScript, validates the JSON while building, and deploys the generated `dist/` folder.

For a failed run, open **Actions → Deploy to GitHub Pages** and inspect the failing step. Run `yarn install --immutable`, `yarn test:types`, and `yarn build` locally to reproduce build errors. If deployment fails after the build, check the Pages publishing source and the `github-pages` environment settings. After a successful run, open the Pages URL shown in the deployment job.
