/**
 * Calculator UI Script
 * Connects the Calculator logic to the DOM
 */

import { Calculator } from './calculator.js';

// Create calculator instance
const calculator = new Calculator();

// DOM Elements
const currentOperandEl = document.querySelector('.current-operand');
const previousOperandEl = document.querySelector('.previous-operand');
const modeIndicatorEl = document.querySelector('.mode-indicator');
const modeButtonEl = document.querySelector('[data-action="toggleMode"]');
const buttons = document.querySelectorAll('.btn');

/**
 * Update the display with current calculator state
 */
function updateDisplay() {
  const state = calculator.getState();
  
  currentOperandEl.textContent = state.currentOperand;
  
  if (state.operator !== null) {
    const opSymbol = state.operator === '^' ? '^' : state.operator;
    previousOperandEl.textContent = `${state.previousOperand} ${opSymbol}`;
  } else {
    previousOperandEl.textContent = state.previousOperand;
  }
  
  // Update mode indicator
  modeIndicatorEl.textContent = state.isDegrees ? 'DEG' : 'RAD';
  modeButtonEl.textContent = state.isDegrees ? 'DEG' : 'RAD';
  modeButtonEl.classList.toggle('rad-mode', !state.isDegrees);
  
  // Update active state on operator buttons
  document.querySelectorAll('.btn-operator, .btn-sci[data-value="^"]').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.value === state.operator && state.previousOperand !== '') {
      btn.classList.add('active');
    }
  });
}

/**
 * Handle button clicks
 */
function handleButtonClick(e) {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  
  const action = btn.dataset.action;
  const value = btn.dataset.value;
  const func = btn.dataset.func;
  
  switch (action) {
    case 'number':
      calculator.appendNumber(value);
      break;
    case 'decimal':
      calculator.appendDecimal();
      break;
    case 'operator':
      calculator.setOperator(value);
      break;
    case 'equals':
      calculator.calculate();
      break;
    case 'clear':
      calculator.clear();
      break;
    case 'backspace':
      calculator.backspace();
      break;
    case 'toggleSign':
      calculator.toggleSign();
      break;
    case 'toggleMode':
      calculator.toggleMode();
      break;
    case 'constant':
      calculator.insertConstant(value);
      break;
    case 'function':
      calculator.applyFunction(func);
      break;
  }
  
  updateDisplay();
}

/**
 * Handle keyboard input
 */
function handleKeydown(e) {
  // Prevent default for calculator keys
  if (e.key === 'Enter') {
    e.preventDefault();
  }
  
  // Numbers
  if (e.key >= '0' && e.key <= '9') {
    calculator.appendNumber(e.key);
  } 
  // Decimal
  else if (e.key === '.') {
    calculator.appendDecimal();
  } 
  // Basic operators
  else if (e.key === '+') {
    calculator.setOperator('+');
  } else if (e.key === '-') {
    calculator.setOperator('-');
  } else if (e.key === '*') {
    calculator.setOperator('*');
  } else if (e.key === '/') {
    e.preventDefault();
    calculator.setOperator('/');
  }
  // Power
  else if (e.key === '^') {
    calculator.setOperator('^');
  }
  // Calculate
  else if (e.key === 'Enter' || e.key === '=') {
    calculator.calculate();
  }
  // Backspace
  else if (e.key === 'Backspace') {
    calculator.backspace();
  }
  // Clear
  else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
    calculator.clear();
  }
  // Percent
  else if (e.key === '%') {
    calculator.applyFunction('percent');
  }
  // Pi
  else if (e.key.toLowerCase() === 'p') {
    calculator.insertConstant('pi');
  }
  // e constant
  else if (e.key.toLowerCase() === 'e' && !e.ctrlKey && !e.metaKey) {
    calculator.insertConstant('e');
  }
  // Square root
  else if (e.key.toLowerCase() === 'r') {
    calculator.applyFunction('sqrt');
  }
  // Toggle sign
  else if (e.key === '_' || e.key === 'n') {
    calculator.toggleSign();
  }
  else {
    // No matching key, don't update display
    return;
  }
  
  updateDisplay();
}

// Event Listeners
buttons.forEach(btn => {
  btn.addEventListener('click', handleButtonClick);
});

document.addEventListener('keydown', handleKeydown);

// Initialize display
updateDisplay();
