// Calculator State
let currentOperand = '0';
let previousOperand = '';
let operator = null;
let isDegrees = true; // DEG/RAD mode

// DOM Elements
const currentOperandEl = document.querySelector('.current-operand');
const previousOperandEl = document.querySelector('.previous-operand');
const modeIndicatorEl = document.querySelector('.mode-indicator');
const modeButtonEl = document.querySelector('[data-action="toggleMode"]');
const buttons = document.querySelectorAll('.btn');

// Helper: Convert degrees to radians
function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

// Helper: Convert radians to degrees
function toDegrees(radians) {
  return radians * (180 / Math.PI);
}

// Helper: Format result for display
function formatResult(result) {
  if (result === 'Error' || isNaN(result) || !isFinite(result)) {
    return 'Error';
  }
  
  // Handle floating point precision
  result = Math.round(result * 1e12) / 1e12;
  
  let str = result.toString();
  
  // Use scientific notation for very large or very small numbers
  if (Math.abs(result) >= 1e12 || (Math.abs(result) < 1e-9 && result !== 0)) {
    str = result.toExponential(6);
  }
  
  // Truncate if too long
  if (str.length > 14) {
    if (str.includes('e')) {
      // Already in scientific notation, just truncate mantissa
      const parts = str.split('e');
      const mantissa = parseFloat(parts[0]).toPrecision(6);
      str = mantissa + 'e' + parts[1];
    } else {
      str = parseFloat(str).toPrecision(10);
    }
  }
  
  return str;
}

// Update the display
function updateDisplay() {
  currentOperandEl.textContent = currentOperand;
  
  if (operator !== null) {
    const opSymbol = operator === '^' ? '^' : operator;
    previousOperandEl.textContent = `${previousOperand} ${opSymbol}`;
  } else {
    previousOperandEl.textContent = previousOperand;
  }
  
  // Update mode indicator
  modeIndicatorEl.textContent = isDegrees ? 'DEG' : 'RAD';
  modeButtonEl.textContent = isDegrees ? 'DEG' : 'RAD';
  modeButtonEl.classList.toggle('rad-mode', !isDegrees);
  
  // Update active state on operator buttons
  document.querySelectorAll('.btn-operator, .btn-sci[data-value="^"]').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.value === operator && previousOperand !== '') {
      btn.classList.add('active');
    }
  });
}

// Append a number to current operand
function appendNumber(num) {
  if (currentOperand === 'Error') {
    currentOperand = num;
    updateDisplay();
    return;
  }
  
  // Limit display length
  if (currentOperand.replace(/[-.]/g, '').length >= 14) return;
  
  // Handle initial zero
  if (currentOperand === '0' && num !== '.') {
    currentOperand = num;
  } else {
    currentOperand += num;
  }
  updateDisplay();
}

// Append decimal point
function appendDecimal() {
  if (currentOperand === 'Error') {
    currentOperand = '0.';
    updateDisplay();
    return;
  }
  if (currentOperand.includes('.')) return;
  currentOperand += '.';
  updateDisplay();
}

// Set the operator
function setOperator(op) {
  if (currentOperand === 'Error') {
    clear();
    return;
  }
  
  // If we have a pending operation, calculate it first
  if (operator !== null && previousOperand !== '') {
    calculate();
    if (currentOperand === 'Error') return;
  }
  
  operator = op;
  previousOperand = currentOperand;
  currentOperand = '0';
  updateDisplay();
}

// Perform calculation
function calculate() {
  if (operator === null || previousOperand === '') return;
  
  const prev = parseFloat(previousOperand);
  const curr = parseFloat(currentOperand);
  let result;
  
  switch (operator) {
    case '+':
      result = prev + curr;
      break;
    case '-':
      result = prev - curr;
      break;
    case '*':
      result = prev * curr;
      break;
    case '/':
      if (curr === 0) {
        result = 'Error';
      } else {
        result = prev / curr;
      }
      break;
    case '^':
      result = Math.pow(prev, curr);
      break;
    default:
      return;
  }
  
  currentOperand = formatResult(result);
  operator = null;
  previousOperand = '';
  updateDisplay();
}

// Clear calculator
function clear() {
  currentOperand = '0';
  previousOperand = '';
  operator = null;
  updateDisplay();
}

// Backspace - remove last character
function backspace() {
  if (currentOperand === 'Error') {
    clear();
    return;
  }
  
  if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith('-'))) {
    currentOperand = '0';
  } else {
    currentOperand = currentOperand.slice(0, -1);
  }
  updateDisplay();
}

// Toggle positive/negative
function toggleSign() {
  if (currentOperand === 'Error' || currentOperand === '0') return;
  
  if (currentOperand.startsWith('-')) {
    currentOperand = currentOperand.slice(1);
  } else {
    currentOperand = '-' + currentOperand;
  }
  updateDisplay();
}

// Toggle DEG/RAD mode
function toggleMode() {
  isDegrees = !isDegrees;
  updateDisplay();
}

// Insert constant
function insertConstant(constant) {
  if (constant === 'pi') {
    currentOperand = formatResult(Math.PI);
  } else if (constant === 'e') {
    currentOperand = formatResult(Math.E);
  }
  updateDisplay();
}

// Scientific functions (unary)
function applyFunction(func) {
  if (currentOperand === 'Error') {
    clear();
    return;
  }
  
  const value = parseFloat(currentOperand);
  let result;
  
  switch (func) {
    // Trigonometric
    case 'sin':
      result = isDegrees ? Math.sin(toRadians(value)) : Math.sin(value);
      break;
    case 'cos':
      result = isDegrees ? Math.cos(toRadians(value)) : Math.cos(value);
      break;
    case 'tan':
      const tanAngle = isDegrees ? toRadians(value) : value;
      // Check for undefined tan values (90°, 270°, etc.)
      if (isDegrees && Math.abs(value % 180) === 90) {
        result = 'Error';
      } else {
        result = Math.tan(tanAngle);
      }
      break;
      
    // Inverse trigonometric
    case 'asin':
      if (value < -1 || value > 1) {
        result = 'Error';
      } else {
        result = isDegrees ? toDegrees(Math.asin(value)) : Math.asin(value);
      }
      break;
    case 'acos':
      if (value < -1 || value > 1) {
        result = 'Error';
      } else {
        result = isDegrees ? toDegrees(Math.acos(value)) : Math.acos(value);
      }
      break;
    case 'atan':
      result = isDegrees ? toDegrees(Math.atan(value)) : Math.atan(value);
      break;
      
    // Powers & Roots
    case 'square':
      result = value * value;
      break;
    case 'sqrt':
      if (value < 0) {
        result = 'Error';
      } else {
        result = Math.sqrt(value);
      }
      break;
    case 'cbrt':
      result = Math.cbrt(value);
      break;
      
    // Logarithms
    case 'log':
      if (value <= 0) {
        result = 'Error';
      } else {
        result = Math.log10(value);
      }
      break;
    case 'ln':
      if (value <= 0) {
        result = 'Error';
      } else {
        result = Math.log(value);
      }
      break;
      
    // Other
    case 'factorial':
      result = factorial(value);
      break;
    case 'percent':
      result = value / 100;
      break;
    case 'reciprocal':
      if (value === 0) {
        result = 'Error';
      } else {
        result = 1 / value;
      }
      break;
    case 'abs':
      result = Math.abs(value);
      break;
      
    default:
      return;
  }
  
  currentOperand = formatResult(result);
  updateDisplay();
}

// Factorial function
function factorial(n) {
  // Check for valid input
  if (n < 0 || !Number.isInteger(n)) {
    return 'Error';
  }
  if (n > 170) {
    return Infinity; // Will be formatted as Error
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Button click handler
function handleButtonClick(e) {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  
  const action = btn.dataset.action;
  const value = btn.dataset.value;
  const func = btn.dataset.func;
  
  switch (action) {
    case 'number':
      appendNumber(value);
      break;
    case 'decimal':
      appendDecimal();
      break;
    case 'operator':
      setOperator(value);
      break;
    case 'equals':
      calculate();
      break;
    case 'clear':
      clear();
      break;
    case 'backspace':
      backspace();
      break;
    case 'toggleSign':
      toggleSign();
      break;
    case 'toggleMode':
      toggleMode();
      break;
    case 'constant':
      insertConstant(value);
      break;
    case 'function':
      applyFunction(func);
      break;
  }
}

// Keyboard support
function handleKeydown(e) {
  // Prevent default for calculator keys to avoid conflicts
  if (e.key === 'Enter') {
    e.preventDefault();
  }
  
  // Numbers
  if (e.key >= '0' && e.key <= '9') {
    appendNumber(e.key);
  } 
  // Decimal
  else if (e.key === '.') {
    appendDecimal();
  } 
  // Basic operators
  else if (e.key === '+') {
    setOperator('+');
  } else if (e.key === '-') {
    setOperator('-');
  } else if (e.key === '*') {
    setOperator('*');
  } else if (e.key === '/') {
    e.preventDefault(); // Prevent quick find in Firefox
    setOperator('/');
  }
  // Power
  else if (e.key === '^') {
    setOperator('^');
  }
  // Calculate
  else if (e.key === 'Enter' || e.key === '=') {
    calculate();
  }
  // Backspace
  else if (e.key === 'Backspace') {
    backspace();
  }
  // Clear
  else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
    clear();
  }
  // Percent
  else if (e.key === '%') {
    applyFunction('percent');
  }
  // Pi
  else if (e.key.toLowerCase() === 'p') {
    insertConstant('pi');
  }
  // e constant
  else if (e.key.toLowerCase() === 'e' && !e.ctrlKey && !e.metaKey) {
    insertConstant('e');
  }
  // Square root
  else if (e.key.toLowerCase() === 'r') {
    applyFunction('sqrt');
  }
  // Toggle sign
  else if (e.key === '_' || e.key === 'n') {
    toggleSign();
  }
}

// Event Listeners
buttons.forEach(btn => {
  btn.addEventListener('click', handleButtonClick);
});

document.addEventListener('keydown', handleKeydown);

// Initialize display
updateDisplay();
