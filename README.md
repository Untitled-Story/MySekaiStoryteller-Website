# MySekaiStoryteller Web

Official website for [MySekaiStoryteller](https://github.com/Untitled-Story/MySekaiStoryteller). Download links are fetched from the GitHub Releases API in the browser: the latest stable release and the latest pre-release (shown only when newer than the stable one).

```bash
pnpm install
pnpm dev     # dev server
pnpm build   # typecheck + production build into dist/
```

## Deployment

Pushing to `main` builds the site and deploys it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, set **Pages → Source** to **GitHub Actions**. Assets use relative paths, so the site works both at `user.github.io/<repo>/` and on a custom domain.
