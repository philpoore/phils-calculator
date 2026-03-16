/**
 * Unit tests for helper functions (formatResult, toRadians, toDegrees)
 */
import { describe, it, expect } from 'vitest';
import { formatResult, toRadians, toDegrees } from '../../src/calculator.js';

describe('Helper Functions', () => {
  describe('toRadians', () => {
    it('should convert 0 degrees to 0 radians', () => {
      expect(toRadians(0)).toBe(0);
    });

    it('should convert 180 degrees to π radians', () => {
      expect(toRadians(180)).toBeCloseTo(Math.PI, 10);
    });

    it('should convert 90 degrees to π/2 radians', () => {
      expect(toRadians(90)).toBeCloseTo(Math.PI / 2, 10);
    });

    it('should convert 360 degrees to 2π radians', () => {
      expect(toRadians(360)).toBeCloseTo(2 * Math.PI, 10);
    });

    it('should convert 45 degrees to π/4 radians', () => {
      expect(toRadians(45)).toBeCloseTo(Math.PI / 4, 10);
    });
  });

  describe('toDegrees', () => {
    it('should convert 0 radians to 0 degrees', () => {
      expect(toDegrees(0)).toBe(0);
    });

    it('should convert π radians to 180 degrees', () => {
      expect(toDegrees(Math.PI)).toBeCloseTo(180, 10);
    });

    it('should convert π/2 radians to 90 degrees', () => {
      expect(toDegrees(Math.PI / 2)).toBeCloseTo(90, 10);
    });

    it('should convert 2π radians to 360 degrees', () => {
      expect(toDegrees(2 * Math.PI)).toBeCloseTo(360, 10);
    });
  });

  describe('formatResult', () => {
    it('should format integers correctly', () => {
      expect(formatResult(42)).toBe('42');
      expect(formatResult(0)).toBe('0');
      expect(formatResult(-10)).toBe('-10');
    });

    it('should format decimals correctly', () => {
      expect(formatResult(3.14)).toBe('3.14');
      expect(formatResult(0.5)).toBe('0.5');
    });

    it('should handle floating point precision issues', () => {
      // 0.1 + 0.2 = 0.30000000000000004 in JS
      const result = 0.1 + 0.2;
      expect(formatResult(result)).toBe('0.3');
    });

    it('should return Error for NaN', () => {
      expect(formatResult(NaN)).toBe('Error');
    });

    it('should return Error for Infinity', () => {
      expect(formatResult(Infinity)).toBe('Error');
      expect(formatResult(-Infinity)).toBe('Error');
    });

    it('should return Error for string "Error"', () => {
      expect(formatResult('Error')).toBe('Error');
    });

    it('should use scientific notation for very large numbers', () => {
      const result = formatResult(1e15);
      expect(result).toContain('e');
    });

    it('should use scientific notation for very small numbers', () => {
      const result = formatResult(1e-12);
      expect(result).toContain('e');
    });

    it('should not use scientific notation for moderately large numbers', () => {
      const result = formatResult(123456789);
      expect(result).toBe('123456789');
    });

    it('should truncate long decimal results', () => {
      const result = formatResult(1/3);
      expect(result.length).toBeLessThanOrEqual(14);
    });
  });
});
