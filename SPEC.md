# Calculator App Specification

A single-page HTML scientific calculator with a hacker-style Tokyo Night theme.

## Overview

A fully-featured scientific calculator built with vanilla HTML, CSS, and JavaScript. The design follows the Tokyo Night color palette with a cyberpunk/hacker aesthetic. Includes comprehensive test coverage with Vitest and Playwright.

---

## Features

### Core Functionality (Basic)
- **Digits:** 0-9
- **Operators:** `+`, `-`, `*`, `/`
- **Decimal point:** `.`
- **Clear:** `C` (reset calculator)
- **Backspace:** `⌫` (delete last character)
- **Equals:** `=` (evaluate expression)
- **Chained operations:** e.g., `5 + 3 * 2 =` works correctly

### Scientific Functions

#### Trigonometric
- **sin** — Sine (in degrees)
- **cos** — Cosine (in degrees)
- **tan** — Tangent (in degrees)

#### Inverse Trigonometric
- **sin⁻¹** — Arc sine (returns degrees)
- **cos⁻¹** — Arc cosine (returns degrees)
- **tan⁻¹** — Arc tangent (returns degrees)

#### Powers & Roots
- **x²** — Square the current value
- **xʸ** — Raise to power (binary operator)
- **√** — Square root
- **∛** — Cube root

#### Logarithmic
- **log** — Base-10 logarithm
- **ln** — Natural logarithm (base e)

#### Constants
- **π** — Pi (3.14159...)
- **e** — Euler's number (2.71828...)

#### Other
- **%** — Percentage (divide by 100)
- **±** — Toggle positive/negative
- **!** — Factorial (integer only)
- **1/x** — Reciprocal
- **|x|** — Absolute value

### Mode Toggle
- **DEG/RAD** — Toggle between degrees and radians for trig functions

### Edge Cases
- Division by zero displays `Error`
- Multiple decimal points prevented
- Leading zeros handled gracefully
- Invalid operations (e.g., √-1, log(-5), factorial of negative) display `Error`
- Factorial limited to reasonable integers (0-170)

---

## Design

### Tokyo Night Color Palette

| Element            | Color       | Hex       |
|--------------------|-------------|-----------|
| Background         | Storm       | `#24283b` |
| Card/Container     | Night       | `#1a1b26` |
| Display Background | Dark Night  | `#16161e` |
| Primary Text       | Foreground  | `#c0caf5` |
| Secondary Text     | Comment     | `#565f89` |
| Number Buttons     | Background  | `#292e42` |
| Operator Buttons   | Cyan        | `#7dcfff` |
| Equals Button      | Green       | `#9ece6a` |
| Clear/Delete       | Red         | `#f7768e` |
| Accent/Glow        | Purple      | `#bb9af7` |

### Layout

```
┌───────────────────────────────────────────────────┐
│                                         0         │  <- Display
│                                           [DEG]   │  <- Mode indicator
├─────────┬─────────┬─────────┬─────────┬───────────┤
│   sin   │   cos   │   tan   │    π    │     e     │
├─────────┼─────────┼─────────┼─────────┼───────────┤
│  sin⁻¹  │  cos⁻¹  │  tan⁻¹  │   log   │    ln     │
├─────────┼─────────┼─────────┼─────────┼───────────┤
│    x²   │   xʸ    │    √    │    ∛    │    1/x    │
├─────────┼─────────┼─────────┼─────────┼───────────┤
│    !    │    %    │   |x|   │    ±    │     C     │
├─────────┼─────────┼─────────┼─────────┼───────────┤
│    7    │    8    │    9    │    /    │     ⌫     │
├─────────┼─────────┼─────────┼─────────┼───────────┤
│    4    │    5    │    6    │    *    │           │
├─────────┼─────────┼─────────┼─────────┤     =     │
│    1    │    2    │    3    │    -    │           │
├─────────┴─────────┼─────────┼─────────┼───────────┤
│         0         │    .    │    +    │  DEG/RAD  │
└───────────────────┴─────────┴─────────┴───────────┘
```

- **Grid:** 5 columns, 9 rows (expanded for scientific functions)
- **Zero button:** spans 2 columns
- **Equals button:** spans 2 rows
- **DEG/RAD toggle:** switches trigonometric mode
- **Container:** centered card with rounded corners and subtle glow

### Button Categories & Colors

| Category           | Color        | Buttons                                    |
|--------------------|--------------|-------------------------------------------|
| Numbers            | Dark Gray    | 0-9, .                                    |
| Basic Operators    | Cyan         | +, -, *, /                                |
| Scientific (trig)  | Purple       | sin, cos, tan, sin⁻¹, cos⁻¹, tan⁻¹       |
| Scientific (other) | Magenta      | x², xʸ, √, ∛, log, ln, !, %, |x|, 1/x    |
| Constants          | Yellow       | π, e                                      |
| Utility            | Orange       | ±, ⌫                                      |
| Clear              | Red          | C                                         |
| Equals             | Green        | =                                         |
| Mode Toggle        | Blue         | DEG/RAD                                   |

### Styling Details

- **Font:** `JetBrains Mono` or `monospace` fallback (hacker aesthetic)
- **Button effects:**
  - Subtle box-shadow for depth
  - Glow effect on hover (using Tokyo Night accent colors)
  - Scale down slightly on active/click
- **Display:**
  - Right-aligned text
  - Monospace font
  - Subtle inner shadow
  - Purple accent border or glow
- **Container:**
  - Soft purple glow/shadow around the card
  - Rounded corners (12-16px)

---

## Implementation

### File Structure

```
src/
├── index.html    <- HTML structure
├── style.css     <- Tokyo Night theme & layout
└── script.js     <- Calculator logic
```

### HTML Structure (`src/index.html`)

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="calculator">
    <div class="display">0</div>
    <div class="buttons">
      <!-- Button grid -->
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```

### CSS Approach

- CSS Grid for button layout (`grid-template-columns: repeat(5, 1fr)`)
- CSS custom properties for Tokyo Night colors (extended palette)
- `grid-column: span 2` for zero button
- `grid-row: span 2` for equals button
- Transitions for smooth hover/active states
- `box-shadow` with accent colors for glow effects
- Distinct color coding for button categories (see Button Categories above)

### JavaScript Logic

```javascript
// State
let currentOperand = '0';
let previousOperand = '';
let operator = null;
let isDegrees = true;  // DEG/RAD toggle

// Basic Functions
- appendNumber(num)    // Add digit to current operand
- appendDecimal()      // Add decimal point (if not present)
- setOperator(op)      // Set operator, move current to previous
- calculate()          // Evaluate previousOperand [operator] currentOperand
- clear()              // Reset all state
- backspace()          // Remove last character from current operand
- updateDisplay()      // Render current state to display

// Scientific Functions (unary - operate on current value)
- sin(), cos(), tan()           // Trig (respect DEG/RAD mode)
- asin(), acos(), atan()        // Inverse trig
- square(), sqrt(), cbrt()      // Powers & roots
- log10(), ln()                 // Logarithms
- factorial()                   // n!
- percent()                     // /100
- reciprocal()                  // 1/x
- abs()                         // |x|
- toggleSign()                  // ±

// Scientific Functions (binary - use operator flow)
- power (xʸ)                    // Uses setOperator() flow

// Constants
- insertPi()                    // Replace current with π
- insertE()                     // Replace current with e

// Mode
- toggleDegRad()                // Switch between DEG and RAD

// Event handling
- Click listeners on all buttons
- Keyboard support
```

### Calculation Logic

```javascript
function calculate() {
  const prev = parseFloat(previousOperand);
  const curr = parseFloat(currentOperand);
  
  switch(operator) {
    case '+': return prev + curr;
    case '-': return prev - curr;
    case '*': return prev * curr;
    case '/': return curr === 0 ? 'Error' : prev / curr;
  }
}
```

---

## Keyboard Support (Optional)

| Key           | Action       |
|---------------|--------------|
| `0-9`         | Append digit |
| `.`           | Decimal      |
| `+` `-` `*` `/` | Operator   |
| `Enter` `=`   | Calculate    |
| `Backspace`   | Delete       |
| `Escape` `c`  | Clear        |

---

## Responsive Design

- Min-width: 320px
- Max-width: 480px
- Centered on page with flexbox
- Buttons scale proportionally
- Scientific buttons use smaller font for labels
- Works on mobile and desktop

---

## Testing

The project includes comprehensive test coverage using Vitest (unit/DOM tests) and Playwright (E2E tests).

### Architecture for Testability

The codebase is split into two modules:

```
src/
├── calculator.js    <- Pure logic (Calculator class, exportable)
└── script.js        <- UI layer (imports Calculator, wires DOM events)
```

- **`calculator.js`** — Contains the `Calculator` class with all calculation logic. No DOM dependencies. Exports for testing.
- **`script.js`** — Thin UI layer that creates a Calculator instance and attaches event listeners. Uses ES modules (`type="module"` in HTML).

### Test Structure

```
tests/
├── unit/
│   ├── arithmetic.test.js   # Basic operations (+, -, *, /)
│   ├── scientific.test.js   # Trig, logs, powers, roots
│   ├── factorial.test.js    # Factorial edge cases
│   ├── format.test.js       # Helper functions (formatNumber)
│   └── state.test.js        # Calculator state management
├── dom/
│   └── integration.test.js  # DOM integration with jsdom
└── e2e/
    └── calculator.spec.js   # Playwright browser tests
```

### Test Commands

```bash
npm test          # Run all Vitest tests (unit + DOM)
npm run test:unit # Run unit tests only
npm run test:e2e  # Run Playwright E2E tests
npm run test:all  # Run everything (Vitest + Playwright)
```

### Unit Tests (118 tests)

Test the `Calculator` class directly:

- **Arithmetic** — Addition, subtraction, multiplication, division, chained operations
- **Scientific** — sin/cos/tan (DEG/RAD), asin/acos/atan, sqrt/cbrt, x², xʸ, log/ln
- **Factorial** — Valid inputs (0-170), edge cases, error handling
- **Formatting** — Large numbers, decimals, scientific notation
- **State** — Clear, backspace, sign toggle, decimal handling, operator chaining

### DOM Integration Tests

Test button clicks and display updates using jsdom:

- Button interactions update display correctly
- Scientific functions work via UI
- Mode toggle (DEG/RAD) affects calculations
- Error states display properly

### E2E Tests (Playwright)

Full browser tests:

- Basic arithmetic operations
- Scientific calculations
- Chained operations
- Error handling (division by zero, invalid inputs)
- DEG/RAD mode switching
- Keyboard input support

### Configuration Files

- **`vitest.config.js`** — Vitest config with jsdom environment
- **`playwright.config.js`** — Playwright config with local server setup

---

## Summary

A scientific calculator with:
- Tokyo Night hacker aesthetic
- Glowing purple accents
- Monospace typography
- Smooth interactions
- Core arithmetic operations
- Full scientific function suite (trig, log, powers, roots)
- DEG/RAD mode toggle
- Constants (π, e)
- Comprehensive test coverage (Vitest + Playwright)
