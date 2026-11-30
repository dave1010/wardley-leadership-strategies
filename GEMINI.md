# AGENTS

- This Docusaurus site covers Wardley Mapping and leadership strategies. Site content lives in `docs/`, and blog posts live in `blog/`.
- Strategy pages live in `docs/strategies/<category>/<strategy>/index.md`. Terms live in `docs/terms/<term>.md`. Published routes omit `docs/`, for example `/strategies`.
- Read `CONTRIBUTING.md` before substantial content edits. Use the existing folders and front matter to find related strategies, terms and tags.

## Development checks

- Use the Node version declared in `package.json` and run `npm ci` for a clean install. See `README.md` for Python setup and dependency updates.
- For code, configuration or dependency changes, run `npm test`, `npm run typecheck` and `npm run build`. Run the build for changes to routes, internal links or MDX rendering too.
- For edits in `docs/` or `blog/`, run `npm run lint:md`. For edits in `docs/`, also run `python -m pytest tests`. If a content test fails, improve the content that triggered it.
- Update and commit `package-lock.json` with intentional dependency changes. The README records the build and dependency checks that matter for upgrades.

Keep `AGENTS.md`, `GEMINI.md` and `.github/copilot-instructions.md` identical.
