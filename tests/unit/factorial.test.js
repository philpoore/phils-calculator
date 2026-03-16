/**
 * Unit tests for factorial function
 */
import { describe, it, expect } from 'vitest';
import { factorial } from '../../src/calculator.js';
import { Calculator } from '../../src/calculator.js';

describe('Factorial Function', () => {
  describe('Direct factorial function', () => {
    it('should calculate 0! = 1', () => {
      expect(factorial(0)).toBe(1);
    });

    it('should calculate 1! = 1', () => {
      expect(factorial(1)).toBe(1);
    });

    it('should calculate 5! = 120', () => {
      expect(factorial(5)).toBe(120);
    });

    it('should calculate 10! = 3628800', () => {
      expect(factorial(10)).toBe(3628800);
    });

    it('should calculate 20! correctly', () => {
      expect(factorial(20)).toBe(2432902008176640000);
    });

    it('should return Error for negative numbers', () => {
      expect(factorial(-1)).toBe('Error');
      expect(factorial(-5)).toBe('Error');
    });

    it('should return Error for non-integers', () => {
      expect(factorial(2.5)).toBe('Error');
      expect(factorial(3.14)).toBe('Error');
    });

    it('should return Infinity for n > 170', () => {
      expect(factorial(171)).toBe(Infinity);
      expect(factorial(200)).toBe(Infinity);
    });

    it('should handle edge case 170!', () => {
      const result = factorial(170);
      expect(result).toBeLessThan(Infinity);
      expect(result).toBeGreaterThan(0);
    });
  });

  describe('Calculator factorial integration', () => {
    let calc;

    beforeEach(() => {
      calc = new Calculator();
    });

    it('should calculate 5! via calculator', () => {
      calc.appendNumber('5');
      calc.applyFunction('factorial');
      expect(calc.currentOperand).toBe('120');
    });

    it('should handle 0! via calculator', () => {
      calc.applyFunction('factorial');
      expect(calc.currentOperand).toBe('1');
    });

    it('should return Error for negative via calculator', () => {
      calc.appendNumber('5');
      calc.toggleSign();
      calc.applyFunction('factorial');
      expect(calc.currentOperand).toBe('Error');
    });

    it('should return Error for decimal via calculator', () => {
      calc.appendNumber('2');
      calc.appendDecimal();
      calc.appendNumber('5');
      calc.applyFunction('factorial');
      expect(calc.currentOperand).toBe('Error');
    });
  });
});
