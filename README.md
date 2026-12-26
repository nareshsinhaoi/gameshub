# 🎮 GameHub

> Free browser-based games — instant play, no download, no signup.

A collection of classic and casual games built with **pure HTML, CSS, and JavaScript**. Zero dependencies, zero build step — just open and play.

![GameHub](https://gamehub.modulelabs.in/Gemini_Generated_Image_a86eb422f4ae8f53.png)

---

## 🕹️ Games Included

### 🃏 Card Games
| Game | Description |
|---|---|
| **Solitaire** | Classic Klondike with drag-and-drop, undo, hints, auto-complete |
| **Blackjack 21** | Hit or stand, beat the dealer |
| **Snap!** | Fast reactions, two-player |
| **Go Fish** | Ask, collect, win |
| **War** | Flip cards, win battles |
| **5-Card Draw Poker** | Hold or draw, beat the dealer |

### 🧩 Puzzle & Logic
| Game | Description |
|---|---|
| **Wordle** | Guess the word in 6 tries |
| **Sudoku** | Classic 9×9 number puzzle |
| **2048** | Merge tiles, reach 2048 |
| **Block Puzzle** | Fit the blocks, clear lines |
| **Minesweeper** | Clear the field |
| **Memory Match** | Find all pairs |
| **Word Search** | Find the hidden words |

### 🎯 Arcade & Action
| Game | Description |
|---|---|
| **Snake** | Eat, grow, survive |
| **Tetris** | Stack & clear lines |
| **Brick Breaker** | Paddle, ball, power-ups |
| **Space Shooter** | Blast the invaders |
| **Flappy Bird** | Tap to fly |
| **Endless Runner** | Jump & slide |
| **Hill Climb** | Race uphill, collect gems |
| **Speed** | React fast and score high |

### 🧠 Sports & Trivia
| Game | Description |
|---|---|
| **Cricket** | Time your shot |
| **Daily GK Quiz** | Test your general knowledge |
| **Guess the Picture** | Can you name it? |
| **Typing Speed** | Check your WPM |
| **Tic-Tac-Toe** | X vs O, three in a row |
| **Connect 4** | Beat the computer |
| **Hangman** | Guess the word |

---

## ✨ Features

- ⚡ **Instant play** — no downloads, no installs, no signup
- 📱 **Mobile-ready** — responsive layouts on every screen size
- 🎨 **Consistent arcade theme** — dark red/black/yellow UI across all games
- 🔍 **Search** — quickly find games from the homepage
- 🧠 **Persistent stats** — best scores saved in `localStorage`
- 🎯 **Accessible** — keyboard support, `prefers-reduced-motion` handling
- 🆓 **100% free** — no ads, no tracking beyond anonymized analytics
- 🧩 **Zero dependencies** — no frameworks, no build tools, no npm

---

## 🚀 Tech Stack

- **HTML5** — semantic markup
- **CSS3** — custom properties, grid, flexbox, animations
- **Vanilla JavaScript** — ES6+, no libraries
- **PHP** — contact/feedback form handlers (Brevo API)
- **Google Analytics** — anonymized usage stats

---

## 📁 Project Structure
gameshub/
├── index.html # Homepage with search & game grid
├── contact.html # Contact form
├── feedback.html # Feedback form
├── privacy-policy.html # Privacy policy
├── terms-of-service.html # Terms of service
├── contact.php # Contact form handler
├── feedback.php # Feedback form handler
├── email_helper.php # Brevo email helper
├── robots.txt # SEO crawler rules
├── sitemap.xml # XML sitemap
├── llms.txt # LLM-friendly site summary
├── llms-full.txt # Detailed LLM context
├── og-cover.jpg # Social share image
├── solitaire/solitaire.html # Klondike Solitaire
├── blackjack/blackjack.html # Blackjack 21
├── snap/snap.html # Snap!
├── 2048/2048.html
└── ... (more games)


---

## 🛠️ Local Development

No build step needed. Just serve the files with any static server:

```bash
# Python 3
python3 -m http.server 8000

# PHP (for contact/feedback forms)
php -S localhost:8000

# Node.js
npx serve .
