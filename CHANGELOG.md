# Changelog

All notable changes to GameHub will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Nothing yet

### Changed
- Nothing yet

### Fixed
- Nothing yet

## [1.0.0] - 2025-01-15

### Added
- **Card Games:** Solitaire (Klondike), Blackjack 21, Snap!, Go Fish, War, 5-Card Draw Poker
- **Puzzle Games:** Wordle, Sudoku, 2048, Block Puzzle, Minesweeper, Memory Match, Word Search
- **Arcade Games:** Snake, Tetris, Brick Breaker, Space Shooter, Flappy Bird, Endless Runner, Hill Climb, Speed
- **Sports & Trivia:** Cricket, Daily GK Quiz, Guess the Picture, Typing Speed, Tic-Tac-Toe, Connect 4, Hangman
- Homepage with search and game grid
- Contact and feedback forms (PHP + Brevo API)
- Privacy Policy and Terms of Service pages
- SEO: Open Graph, Twitter Cards, JSON-LD structured data
- `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`
- Responsive red/black/yellow arcade theme
- GitHub Actions auto-deploy workflow
- Custom domain support (`gamehub.modulelabs.in`)

### Fixed
- Solitaire card movement (unified table click handler)
- Foundation placement logic (Ace → King by suit)

### Security
- Anonymized Google Analytics (`anonymize_ip: true`)
- Honeypot spam protection on forms

## [0.1.0] - 2024-12-01

### Added
- Initial project structure
- Basic game grid layout
- First games: Snake, Tic-Tac-Toe, Memory Match