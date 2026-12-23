# Bus Stop Crowd Level Indicator — 19 GitHub Actions Workflows

This package contains 19 workflow YAML files with professional display names inspired by the supplied GitHub Actions reference screenshot.

## Included
- `.github/workflows/` — 19 workflow YAML files.
- `reference/github-actions-reference.webp` — the supplied reference screenshot.

## Upload
1. Extract the ZIP.
2. In your GitHub repository, open `.github/workflows`.
3. Upload the 19 `.yml` files from the package's `.github/workflows` folder.
4. Keep existing workflows; do not replace or delete them.
5. Commit the changes.

The first line of each YAML file (`name:`) controls the workflow title shown in the GitHub Actions page. The commit message controls the larger commit description shown in workflow run history.

## Assumptions
Website checks expect `index.html`, `style.css`, and `script.js` at repository root. Java checks expect `selenium-tests/` and `appium-tests/` Maven projects. Adjust paths if your repository uses a different layout.

Green checks are shown only when the corresponding workflow actually succeeds. These workflows are checks, not fabricated successful test results.
