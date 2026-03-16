/**
 * Calculator Logic Module
 * Pure functions and Calculator class for testability
 */

// ============== Helper Functions ==============

/**
 * Convert degrees to radians
 * @param {number} degrees 
 * @returns {number}
 */
export function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

/**
 * Convert radians to degrees
 * @param {number} radians 
 * @returns {number}
 */
export function toDegrees(radians) {
  return radians * (180 / Math.PI);
}

/**
 * Calculate factorial of n
 * @param {number} n 
 * @returns {number|string} Result or 'Error'
 */
export function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) {
    return 'Error';
  }
  if (n > 170) {
    return Infinity;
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

/**
 * Format a numeric result for display
 * @param {number|string} result 
 * @returns {string}
 */
export function formatResult(result) {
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
      const parts = str.split('e');
      const mantissa = parseFloat(parts[0]).toPrecision(6);
      str = mantissa + 'e' + parts[1];
    } else {
      str = parseFloat(str).toPrecision(10);
    }
  }
  
  return str;
}

// ============== Calculator Class ==============

/**
 * Calculator state and operations
 */
export class Calculator {
  constructor() {
    this.currentOperand = '0';
    this.previousOperand = '';
    this.operator = null;
    this.isDegrees = true;
  }

  /**
   * Reset calculator to initial state
   */
  clear() {
    this.currentOperand = '0';
    this.previousOperand = '';
    this.operator = null;
  }

  /**
   * Get current state (for display)
   */
  getState() {
    return {
      currentOperand: this.currentOperand,
      previousOperand: this.previousOperand,
      operator: this.operator,
      isDegrees: this.isDegrees
    };
  }

  /**
   * Append a digit to current operand
   * @param {string} num 
   */
  appendNumber(num) {
    if (this.currentOperand === 'Error') {
      this.currentOperand = num;
      return;
    }
    
    // Limit display length
    if (this.currentOperand.replace(/[-.]/g, '').length >= 14) return;
    
    // Handle initial zero
    if (this.currentOperand === '0' && num !== '.') {
      this.currentOperand = num;
    } else {
      this.currentOperand += num;
    }
  }

  /**
   * Append decimal point
   */
  appendDecimal() {
    if (this.currentOperand === 'Error') {
      this.currentOperand = '0.';
      return;
    }
    if (this.currentOperand.includes('.')) return;
    this.currentOperand += '.';
  }

  /**
   * Set operator for binary operation
   * @param {string} op 
   */
  setOperator(op) {
    if (this.currentOperand === 'Error') {
      this.clear();
      return;
    }
    
    // Chain operations
    if (this.operator !== null && this.previousOperand !== '') {
      this.calculate();
      if (this.currentOperand === 'Error') return;
    }
    
    this.operator = op;
    this.previousOperand = this.currentOperand;
    this.currentOperand = '0';
  }

  /**
   * Perform the pending calculation
   */
  calculate() {
    if (this.operator === null || this.previousOperand === '') return;
    
    const prev = parseFloat(this.previousOperand);
    const curr = parseFloat(this.currentOperand);
    let result;
    
    switch (this.operator) {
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
    
    this.currentOperand = formatResult(result);
    this.operator = null;
    this.previousOperand = '';
  }

  /**
   * Remove last character from current operand
   */
  backspace() {
    if (this.currentOperand === 'Error') {
      this.clear();
      return;
    }
    
    if (this.currentOperand.length === 1 || 
        (this.currentOperand.length === 2 && this.currentOperand.startsWith('-'))) {
      this.currentOperand = '0';
    } else {
      this.currentOperand = this.currentOperand.slice(0, -1);
    }
  }

  /**
   * Toggle positive/negative
   */
  toggleSign() {
    if (this.currentOperand === 'Error' || this.currentOperand === '0') return;
    
    if (this.currentOperand.startsWith('-')) {
      this.currentOperand = this.currentOperand.slice(1);
    } else {
      this.currentOperand = '-' + this.currentOperand;
    }
  }

  /**
   * Toggle DEG/RAD mode
   */
  toggleMode() {
    this.isDegrees = !this.isDegrees;
  }

  /**
   * Insert a mathematical constant
   * @param {string} constant - 'pi' or 'e'
   */
  insertConstant(constant) {
    if (constant === 'pi') {
      this.currentOperand = formatResult(Math.PI);
    } else if (constant === 'e') {
      this.currentOperand = formatResult(Math.E);
    }
  }

  /**
   * Apply a unary scientific function
   * @param {string} func 
   */
  applyFunction(func) {
    if (this.currentOperand === 'Error') {
      this.clear();
      return;
    }
    
    const value = parseFloat(this.currentOperand);
    let result;
    
    switch (func) {
      // Trigonometric
      case 'sin':
        result = this.isDegrees ? Math.sin(toRadians(value)) : Math.sin(value);
        break;
      case 'cos':
        result = this.isDegrees ? Math.cos(toRadians(value)) : Math.cos(value);
        break;
      case 'tan':
        const tanAngle = this.isDegrees ? toRadians(value) : value;
        if (this.isDegrees && Math.abs(value % 180) === 90) {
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
          result = this.isDegrees ? toDegrees(Math.asin(value)) : Math.asin(value);
        }
        break;
      case 'acos':
        if (value < -1 || value > 1) {
          result = 'Error';
        } else {
          result = this.isDegrees ? toDegrees(Math.acos(value)) : Math.acos(value);
        }
        break;
      case 'atan':
        result = this.isDegrees ? toDegrees(Math.atan(value)) : Math.atan(value);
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
    
    this.currentOperand = formatResult(result);
  }
}

// Default export for convenience
export default Calculator;
