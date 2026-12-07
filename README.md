# rooted

Personal site of Rev. David Scheuneman, built with [Eleventy](https://www.11ty.dev/)
and published with GitHub Pages.

All content is plain Markdown under `src/`, readable on GitHub with or without the build.

## Preview locally (Docker only — no Node on the host)

```sh
docker compose up              # live preview at http://localhost:8080
docker compose run --rm build  # one-off build into ./_site
```

Dependencies live in a Docker volume. To reset them: `docker compose down -v`.

## Publishing

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds on
GitHub's servers and deploys to GitHub Pages.
