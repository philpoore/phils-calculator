/**
 * Unit tests for scientific functions
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { Calculator } from '../../src/calculator.js';

describe('Scientific Functions', () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  describe('Trigonometric (DEG mode)', () => {
    it('should calculate sin(90) = 1', () => {
      calc.appendNumber('9');
      calc.appendNumber('0');
      calc.applyFunction('sin');
      expect(calc.currentOperand).toBe('1');
    });

    it('should calculate sin(0) = 0', () => {
      calc.applyFunction('sin');
      expect(calc.currentOperand).toBe('0');
    });

    it('should calculate cos(0) = 1', () => {
      calc.applyFunction('cos');
      expect(calc.currentOperand).toBe('1');
    });

    it('should calculate cos(90) = 0', () => {
      calc.appendNumber('9');
      calc.appendNumber('0');
      calc.applyFunction('cos');
      expect(parseFloat(calc.currentOperand)).toBeCloseTo(0, 10);
    });

    it('should calculate tan(45) = 1', () => {
      calc.appendNumber('4');
      calc.appendNumber('5');
      calc.applyFunction('tan');
      expect(parseFloat(calc.currentOperand)).toBeCloseTo(1, 10);
    });

    it('should return Error for tan(90)', () => {
      calc.appendNumber('9');
      calc.appendNumber('0');
      calc.applyFunction('tan');
      expect(calc.currentOperand).toBe('Error');
    });
  });

  describe('Trigonometric (RAD mode)', () => {
    beforeEach(() => {
      calc.toggleMode(); // Switch to RAD
    });

    it('should calculate sin(π/2) = 1 in RAD mode', () => {
      calc.insertConstant('pi');
      calc.setOperator('/');
      calc.appendNumber('2');
      calc.calculate();
      calc.applyFunction('sin');
      expect(parseFloat(calc.currentOperand)).toBeCloseTo(1, 10);
    });

    it('should calculate cos(π) = -1 in RAD mode', () => {
      calc.insertConstant('pi');
      calc.applyFunction('cos');
      expect(parseFloat(calc.currentOperand)).toBeCloseTo(-1, 10);
    });
  });

  describe('Inverse Trigonometric (DEG mode)', () => {
    it('should calculate asin(1) = 90', () => {
      calc.appendNumber('1');
      calc.applyFunction('asin');
      expect(calc.currentOperand).toBe('90');
    });

    it('should calculate asin(0) = 0', () => {
      calc.applyFunction('asin');
      expect(calc.currentOperand).toBe('0');
    });

    it('should return Error for asin(2)', () => {
      calc.appendNumber('2');
      calc.applyFunction('asin');
      expect(calc.currentOperand).toBe('Error');
    });

    it('should calculate acos(0) = 90', () => {
      calc.applyFunction('acos');
      expect(calc.currentOperand).toBe('90');
    });

    it('should calculate acos(1) = 0', () => {
      calc.appendNumber('1');
      calc.applyFunction('acos');
      expect(calc.currentOperand).toBe('0');
    });

    it('should return Error for acos(2)', () => {
      calc.appendNumber('2');
      calc.applyFunction('acos');
      expect(calc.currentOperand).toBe('Error');
    });

    it('should calculate atan(1) = 45', () => {
      calc.appendNumber('1');
      calc.applyFunction('atan');
      expect(calc.currentOperand).toBe('45');
    });
  });

  describe('Powers and Roots', () => {
    it('should calculate x² of 5 = 25', () => {
      calc.appendNumber('5');
      calc.applyFunction('square');
      expect(calc.currentOperand).toBe('25');
    });

    it('should calculate √25 = 5', () => {
      calc.appendNumber('2');
      calc.appendNumber('5');
      calc.applyFunction('sqrt');
      expect(calc.currentOperand).toBe('5');
    });

    it('should return Error for √(-1)', () => {
      calc.appendNumber('1');
      calc.toggleSign();
      calc.applyFunction('sqrt');
      expect(calc.currentOperand).toBe('Error');
    });

    it('should calculate ∛8 = 2', () => {
      calc.appendNumber('8');
      calc.applyFunction('cbrt');
      expect(calc.currentOperand).toBe('2');
    });

    it('should calculate ∛(-8) = -2', () => {
      calc.appendNumber('8');
      calc.toggleSign();
      calc.applyFunction('cbrt');
      expect(calc.currentOperand).toBe('-2');
    });
  });

  describe('Logarithms', () => {
    it('should calculate log(100) = 2', () => {
      calc.appendNumber('1');
      calc.appendNumber('0');
      calc.appendNumber('0');
      calc.applyFunction('log');
      expect(calc.currentOperand).toBe('2');
    });

    it('should calculate log(1) = 0', () => {
      calc.appendNumber('1');
      calc.applyFunction('log');
      expect(calc.currentOperand).toBe('0');
    });

    it('should return Error for log(0)', () => {
      calc.applyFunction('log');
      expect(calc.currentOperand).toBe('Error');
    });

    it('should return Error for log(-5)', () => {
      calc.appendNumber('5');
      calc.toggleSign();
      calc.applyFunction('log');
      expect(calc.currentOperand).toBe('Error');
    });

    it('should calculate ln(e) = 1', () => {
      calc.insertConstant('e');
      calc.applyFunction('ln');
      expect(parseFloat(calc.currentOperand)).toBeCloseTo(1, 10);
    });

    it('should calculate ln(1) = 0', () => {
      calc.appendNumber('1');
      calc.applyFunction('ln');
      expect(calc.currentOperand).toBe('0');
    });

    it('should return Error for ln(0)', () => {
      calc.applyFunction('ln');
      expect(calc.currentOperand).toBe('Error');
    });
  });

  describe('Other Functions', () => {
    it('should calculate percent: 50% = 0.5', () => {
      calc.appendNumber('5');
      calc.appendNumber('0');
      calc.applyFunction('percent');
      expect(calc.currentOperand).toBe('0.5');
    });

    it('should calculate reciprocal: 1/4 = 0.25', () => {
      calc.appendNumber('4');
      calc.applyFunction('reciprocal');
      expect(calc.currentOperand).toBe('0.25');
    });

    it('should return Error for reciprocal of 0', () => {
      calc.applyFunction('reciprocal');
      expect(calc.currentOperand).toBe('Error');
    });

    it('should calculate absolute value: |-5| = 5', () => {
      calc.appendNumber('5');
      calc.toggleSign();
      calc.applyFunction('abs');
      expect(calc.currentOperand).toBe('5');
    });

    it('should calculate absolute value of positive: |5| = 5', () => {
      calc.appendNumber('5');
      calc.applyFunction('abs');
      expect(calc.currentOperand).toBe('5');
    });
  });

  describe('Constants', () => {
    it('should insert π', () => {
      calc.insertConstant('pi');
      expect(parseFloat(calc.currentOperand)).toBeCloseTo(Math.PI, 10);
    });

    it('should insert e', () => {
      calc.insertConstant('e');
      expect(parseFloat(calc.currentOperand)).toBeCloseTo(Math.E, 10);
    });
  });
});
