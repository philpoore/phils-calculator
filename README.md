# Scientific Calculator

A fully-featured scientific calculator with a Tokyo Night hacker theme. Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Basic Operations** — Addition, subtraction, multiplication, division
- **Scientific Functions** — sin, cos, tan (and inverses), sqrt, cbrt, x^y, log, ln, factorial, percent, reciprocal, absolute value
- **DEG/RAD Mode** — Toggle between degrees and radians for trigonometric functions
- **Constants** — Pi and Euler's number (e)
- **Keyboard Support** — Use your keyboard for quick calculations

## Screenshot

The calculator features the Tokyo Night color palette with:
- Purple glow accents
- JetBrains Mono monospace font
- Color-coded buttons (operators, scientific functions, numbers)
- Responsive design

## Quick Start

Open `src/index.html` in your browser:

```bash
open src/index.html
```

Or serve with any static file server:

```bash
npx serve src
```

## Development

### Install Dependencies

```bash
npm install
```

### Run Tests

```bash
# Run all Vitest tests (unit + DOM)
npm test

# Run unit tests only
npm run test:unit

# Run Playwright E2E tests
npm run test:e2e

# Run all tests (Vitest + Playwright)
npm run test:all
```

### Project Structure

```
phils-calculator/
├── src/
│   ├── index.html       # Main HTML
│   ├── style.css        # Tokyo Night themed styles
│   ├── calculator.js    # Pure calculator logic (Calculator class)
│   └── script.js        # UI layer (DOM event handling)
├── tests/
│   ├── unit/            # Unit tests for Calculator class
│   ├── dom/             # DOM integration tests
│   └── e2e/             # Playwright browser tests
├── SPEC.md              # Full specification document
├── vitest.config.js     # Vitest configuration
└── playwright.config.js # Playwright configuration
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Enter digit |
| `.` | Decimal point |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete last character |
| `Escape` or `c` | Clear |

## Tech Stack

- **Frontend** — Vanilla HTML, CSS, JavaScript (ES Modules)
- **Unit Testing** — Vitest with jsdom
- **E2E Testing** — Playwright
- **Font** — JetBrains Mono

## License

MIT
