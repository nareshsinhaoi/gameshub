# Contributing to GameHub

Thanks for your interest in contributing! 🎮

## Ways to Contribute

- **Add a new game** — build a self-contained HTML game
- **Fix bugs** — report or patch issues
- **Improve existing games** — UX, performance, accessibility
- **Update documentation** — README, rules, help text
- **Report issues** — use GitHub Issues

## Before You Start

- Check [existing issues](https://github.com/<username>/gameshub/issues) to avoid duplicates
- For large features, open an issue first to discuss
- Keep changes focused — one game or fix per PR

## Game Guidelines

Every game must:

1. Be a **single self-contained HTML file** (CSS + JS inline)
2. Have **no external dependencies** (no CDN, no npm)
3. Match the **red/black/yellow arcade theme**
4. Be **responsive** on mobile
5. Include **SEO meta tags** (title, description, canonical)
6. Include **Game Rules modal** where applicable

## Pull Request Process

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-game`
3. Add your game in its own folder: `my-game/my-game.html`
4. Add a card to `index.html`
5. Update `sitemap.xml` and `llms.txt`
6. Submit a PR with a clear title and description

## Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):



## Code Style

- 2-space indentation
- Single quotes in JS
- No semicolons required (but consistent)
- Comment non-obvious logic

## License

By contributing, you agree your work is licensed under the **MIT License**.

## Code of Conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).