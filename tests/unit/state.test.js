/**
 * Unit tests for calculator state management
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { Calculator } from '../../src/calculator.js';

describe('Calculator State Management', () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  describe('Initial State', () => {
    it('should start with 0', () => {
      expect(calc.currentOperand).toBe('0');
    });

    it('should have no previous operand', () => {
      expect(calc.previousOperand).toBe('');
    });

    it('should have no operator', () => {
      expect(calc.operator).toBeNull();
    });

    it('should be in DEG mode', () => {
      expect(calc.isDegrees).toBe(true);
    });
  });

  describe('appendNumber', () => {
    it('should replace initial 0 with digit', () => {
      calc.appendNumber('5');
      expect(calc.currentOperand).toBe('5');
    });

    it('should append digits', () => {
      calc.appendNumber('1');
      calc.appendNumber('2');
      calc.appendNumber('3');
      expect(calc.currentOperand).toBe('123');
    });

    it('should handle multiple zeros after digit', () => {
      calc.appendNumber('1');
      calc.appendNumber('0');
      calc.appendNumber('0');
      expect(calc.currentOperand).toBe('100');
    });

    it('should limit length to 14 digits', () => {
      for (let i = 0; i < 20; i++) {
        calc.appendNumber('1');
      }
      expect(calc.currentOperand.length).toBeLessThanOrEqual(14);
    });

    it('should recover from Error state', () => {
      calc.currentOperand = 'Error';
      calc.appendNumber('5');
      expect(calc.currentOperand).toBe('5');
    });
  });

  describe('appendDecimal', () => {
    it('should add decimal point', () => {
      calc.appendDecimal();
      expect(calc.currentOperand).toBe('0.');
    });

    it('should not add multiple decimals', () => {
      calc.appendDecimal();
      calc.appendDecimal();
      expect(calc.currentOperand).toBe('0.');
    });

    it('should work after digits', () => {
      calc.appendNumber('5');
      calc.appendDecimal();
      expect(calc.currentOperand).toBe('5.');
    });

    it('should recover from Error state', () => {
      calc.currentOperand = 'Error';
      calc.appendDecimal();
      expect(calc.currentOperand).toBe('0.');
    });
  });

  describe('clear', () => {
    it('should reset all state', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.appendNumber('3');
      calc.clear();
      
      expect(calc.currentOperand).toBe('0');
      expect(calc.previousOperand).toBe('');
      expect(calc.operator).toBeNull();
    });

    it('should not reset mode', () => {
      calc.toggleMode();
      calc.clear();
      expect(calc.isDegrees).toBe(false);
    });
  });

  describe('backspace', () => {
    it('should remove last digit', () => {
      calc.appendNumber('1');
      calc.appendNumber('2');
      calc.appendNumber('3');
      calc.backspace();
      expect(calc.currentOperand).toBe('12');
    });

    it('should reset to 0 when removing last digit', () => {
      calc.appendNumber('5');
      calc.backspace();
      expect(calc.currentOperand).toBe('0');
    });

    it('should handle negative single digit', () => {
      calc.appendNumber('5');
      calc.toggleSign();
      calc.backspace();
      expect(calc.currentOperand).toBe('0');
    });

    it('should clear on Error state', () => {
      calc.currentOperand = 'Error';
      calc.backspace();
      expect(calc.currentOperand).toBe('0');
    });
  });

  describe('toggleSign', () => {
    it('should make positive number negative', () => {
      calc.appendNumber('5');
      calc.toggleSign();
      expect(calc.currentOperand).toBe('-5');
    });

    it('should make negative number positive', () => {
      calc.appendNumber('5');
      calc.toggleSign();
      calc.toggleSign();
      expect(calc.currentOperand).toBe('5');
    });

    it('should not toggle zero', () => {
      calc.toggleSign();
      expect(calc.currentOperand).toBe('0');
    });

    it('should not toggle Error', () => {
      calc.currentOperand = 'Error';
      calc.toggleSign();
      expect(calc.currentOperand).toBe('Error');
    });
  });

  describe('toggleMode', () => {
    it('should switch from DEG to RAD', () => {
      calc.toggleMode();
      expect(calc.isDegrees).toBe(false);
    });

    it('should switch from RAD to DEG', () => {
      calc.toggleMode();
      calc.toggleMode();
      expect(calc.isDegrees).toBe(true);
    });
  });

  describe('getState', () => {
    it('should return current state', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.appendNumber('3');
      
      const state = calc.getState();
      expect(state.currentOperand).toBe('3');
      expect(state.previousOperand).toBe('5');
      expect(state.operator).toBe('+');
      expect(state.isDegrees).toBe(true);
    });
  });

  describe('setOperator', () => {
    it('should set operator and move current to previous', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      
      expect(calc.operator).toBe('+');
      expect(calc.previousOperand).toBe('5');
      expect(calc.currentOperand).toBe('0');
    });

    it('should clear on Error state', () => {
      calc.currentOperand = 'Error';
      calc.setOperator('+');
      
      expect(calc.currentOperand).toBe('0');
      expect(calc.operator).toBeNull();
    });
  });

  describe('calculate', () => {
    it('should do nothing without operator', () => {
      calc.appendNumber('5');
      calc.calculate();
      expect(calc.currentOperand).toBe('5');
    });

    it('should do nothing without previous operand', () => {
      calc.appendNumber('5');
      calc.operator = '+';
      calc.calculate();
      expect(calc.currentOperand).toBe('5');
    });

    it('should reset operator and previous after calculation', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.appendNumber('3');
      calc.calculate();
      
      expect(calc.operator).toBeNull();
      expect(calc.previousOperand).toBe('');
    });
  });
});
