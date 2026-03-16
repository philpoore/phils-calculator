/**
 * Unit tests for basic arithmetic operations
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { Calculator } from '../../src/calculator.js';

describe('Arithmetic Operations', () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  describe('Addition', () => {
    it('should add two positive numbers: 5 + 3 = 8', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.appendNumber('3');
      calc.calculate();
      expect(calc.currentOperand).toBe('8');
    });

    it('should add decimal numbers: 1.5 + 2.3 = 3.8', () => {
      calc.appendNumber('1');
      calc.appendDecimal();
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.appendNumber('2');
      calc.appendDecimal();
      calc.appendNumber('3');
      calc.calculate();
      expect(calc.currentOperand).toBe('3.8');
    });

    it('should handle adding zero: 5 + 0 = 5', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.calculate();
      expect(calc.currentOperand).toBe('5');
    });

    it('should add negative numbers: 5 + (-3) = 2', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.appendNumber('3');
      calc.toggleSign();
      calc.calculate();
      expect(calc.currentOperand).toBe('2');
    });
  });

  describe('Subtraction', () => {
    it('should subtract two numbers: 9 - 4 = 5', () => {
      calc.appendNumber('9');
      calc.setOperator('-');
      calc.appendNumber('4');
      calc.calculate();
      expect(calc.currentOperand).toBe('5');
    });

    it('should handle negative result: 4 - 9 = -5', () => {
      calc.appendNumber('4');
      calc.setOperator('-');
      calc.appendNumber('9');
      calc.calculate();
      expect(calc.currentOperand).toBe('-5');
    });

    it('should subtract decimals: 5.5 - 2.2 = 3.3', () => {
      calc.appendNumber('5');
      calc.appendDecimal();
      calc.appendNumber('5');
      calc.setOperator('-');
      calc.appendNumber('2');
      calc.appendDecimal();
      calc.appendNumber('2');
      calc.calculate();
      expect(calc.currentOperand).toBe('3.3');
    });
  });

  describe('Multiplication', () => {
    it('should multiply two numbers: 7 * 9 = 63', () => {
      calc.appendNumber('7');
      calc.setOperator('*');
      calc.appendNumber('9');
      calc.calculate();
      expect(calc.currentOperand).toBe('63');
    });

    it('should multiply by zero: 5 * 0 = 0', () => {
      calc.appendNumber('5');
      calc.setOperator('*');
      calc.calculate();
      expect(calc.currentOperand).toBe('0');
    });

    it('should multiply decimals: 2.5 * 4 = 10', () => {
      calc.appendNumber('2');
      calc.appendDecimal();
      calc.appendNumber('5');
      calc.setOperator('*');
      calc.appendNumber('4');
      calc.calculate();
      expect(calc.currentOperand).toBe('10');
    });

    it('should handle negative multiplication: -3 * 4 = -12', () => {
      calc.appendNumber('3');
      calc.toggleSign();
      calc.setOperator('*');
      calc.appendNumber('4');
      calc.calculate();
      expect(calc.currentOperand).toBe('-12');
    });
  });

  describe('Division', () => {
    it('should divide two numbers: 8 / 2 = 4', () => {
      calc.appendNumber('8');
      calc.setOperator('/');
      calc.appendNumber('2');
      calc.calculate();
      expect(calc.currentOperand).toBe('4');
    });

    it('should handle division by zero: 5 / 0 = Error', () => {
      calc.appendNumber('5');
      calc.setOperator('/');
      calc.calculate();
      expect(calc.currentOperand).toBe('Error');
    });

    it('should divide with decimal result: 7 / 2 = 3.5', () => {
      calc.appendNumber('7');
      calc.setOperator('/');
      calc.appendNumber('2');
      calc.calculate();
      expect(calc.currentOperand).toBe('3.5');
    });

    it('should handle zero divided by number: 0 / 5 = 0', () => {
      calc.setOperator('/');
      calc.appendNumber('5');
      calc.calculate();
      expect(calc.currentOperand).toBe('0');
    });
  });

  describe('Power', () => {
    it('should calculate power: 2 ^ 8 = 256', () => {
      calc.appendNumber('2');
      calc.setOperator('^');
      calc.appendNumber('8');
      calc.calculate();
      expect(calc.currentOperand).toBe('256');
    });

    it('should handle power of zero: 5 ^ 0 = 1', () => {
      calc.appendNumber('5');
      calc.setOperator('^');
      calc.calculate();
      expect(calc.currentOperand).toBe('1');
    });

    it('should handle zero to power: 0 ^ 5 = 0', () => {
      calc.setOperator('^');
      calc.appendNumber('5');
      calc.calculate();
      expect(calc.currentOperand).toBe('0');
    });

    it('should handle negative exponent: 2 ^ -2 = 0.25', () => {
      calc.appendNumber('2');
      calc.setOperator('^');
      calc.appendNumber('2');
      calc.toggleSign();
      calc.calculate();
      expect(calc.currentOperand).toBe('0.25');
    });
  });

  describe('Chained Operations', () => {
    it('should chain operations: 5 + 3 + 2 = 10', () => {
      calc.appendNumber('5');
      calc.setOperator('+');
      calc.appendNumber('3');
      calc.setOperator('+'); // This triggers calculation of 5+3
      calc.appendNumber('2');
      calc.calculate();
      expect(calc.currentOperand).toBe('10');
    });

    it('should chain different operators: 10 - 3 * 2 = 14', () => {
      calc.appendNumber('1');
      calc.appendNumber('0');
      calc.setOperator('-');
      calc.appendNumber('3');
      calc.setOperator('*'); // Calculates 10-3=7
      calc.appendNumber('2');
      calc.calculate();
      expect(calc.currentOperand).toBe('14');
    });
  });
});
