# [Wardley Leadership Strategies](https://www.wardleyleadershipstrategies.com)

The Compendium of Wardley Mapping Leadership Gameplays and Strategies.

## Contributing

You can edit content directly on GitHub. Browse the strategy pages in [`docs/strategies`](./docs/strategies) or posts in [`blog`](./blog) and use the file's edit button. See [CONTRIBUTING.md](./CONTRIBUTING.md) for content structure and links.

## Development

### Installation

Use Node.js 24, as declared in [`package.json`](./package.json). Install from the lockfile with the same command as CI.

```bash
npm ci
```

### Serve and build

```bash
npm start
npm run build
```

`npm start` runs the Docusaurus development server with live reload. The production build writes to `build/` and checks routes, links and MDX. Inspect build warnings for broken Markdown links. To check the built site in a browser, run `npm run serve`.

If the faster build fails on your platform, use the webpack fallback.

```bash
DISABLE_FASTER_BUILD=true npm run build
```

The `main` branch deploys to Vercel.

### Development checks

Run the Node checks for code, configuration and dependency changes. Run Markdown lint for edits in `docs/` or `blog/`.

```bash
npm test
npm run typecheck
npm run lint:md
```

Run the production build for code, configuration and dependency changes, and for content changes that affect routes, links or MDX rendering. Jest tests sit alongside the components. For watch mode, use `npm run test:watch`. Jest mocks CSS modules, so check styles in the served build.

The Python tests check site content, including reciprocal strategy links and required headings. Run them for changes in `docs/`. CI uses Python 3.11. With Python 3.11 available as `python`, run the following in a POSIX shell.

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest tests
```

### Updating dependencies

Use `npm install` or `npm update` for intentional upgrades. Commit the updated lockfile and verify a clean `npm ci`, the development checks and `npm audit`. Review the overrides in `package.json` when their upstream packages change.

Keep the Docusaurus packages on the same release. Keep Babel on 7.x while the Jest and Docusaurus toolchains still need it. Babel 8 caused peer conflicts and left TypeScript syntax in the production bundle during the last upgrade. Use `import type` for Docusaurus type declarations in client-side components so the bundler can drop those imports.

After upgrading Mermaid or KaTeX, serve the production build and open a [Wardley Map page](https://www.wardleyleadershipstrategies.com/climatic-patterns/everything-evolves) and the [maths example](https://www.wardleyleadershipstrategies.com/markdown-features/math-equations). The KaTeX stylesheet is resolved from the same installed package used by the maths renderer.
