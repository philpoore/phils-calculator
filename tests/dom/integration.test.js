/**
 * DOM Integration tests
 * Tests the calculator UI interaction by manually wiring up the Calculator class
 * to a DOM structure (since jsdom doesn't support ES modules properly)
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import { Calculator } from '../../src/calculator.js';

describe('DOM Integration', () => {
  let document;
  let calculator;
  let currentOperandEl;
  let previousOperandEl;
  let modeIndicatorEl;

  function updateDisplay() {
    const state = calculator.getState();
    currentOperandEl.textContent = state.currentOperand;
    if (state.operator !== null) {
      previousOperandEl.textContent = state.previousOperand + ' ' + state.operator;
    } else {
      previousOperandEl.textContent = state.previousOperand;
    }
    modeIndicatorEl.textContent = state.isDegrees ? 'DEG' : 'RAD';
  }

  beforeEach(() => {
    // Load the HTML file
    const htmlPath = path.resolve(__dirname, '../../src/index.html');
    const html = fs.readFileSync(htmlPath, 'utf-8');
    
    // Create a DOM
    const dom = new JSDOM(html, {
      url: 'http://localhost/',
    });
    
    document = dom.window.document;

    // Create calculator instance
    calculator = new Calculator();
    
    // Get display elements
    currentOperandEl = document.querySelector('.current-operand');
    previousOperandEl = document.querySelector('.previous-operand');
    modeIndicatorEl = document.querySelector('.mode-indicator');
    
    // Wire up buttons manually (simulating what script.js does)
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const value = btn.dataset.value;
        const func = btn.dataset.func;
        
        switch (action) {
          case 'number': calculator.appendNumber(value); break;
          case 'decimal': calculator.appendDecimal(); break;
          case 'operator': calculator.setOperator(value); break;
          case 'equals': calculator.calculate(); break;
          case 'clear': calculator.clear(); break;
          case 'backspace': calculator.backspace(); break;
          case 'toggleSign': calculator.toggleSign(); break;
          case 'toggleMode': calculator.toggleMode(); break;
          case 'constant': calculator.insertConstant(value); break;
          case 'function': calculator.applyFunction(func); break;
        }
        updateDisplay();
      });
    });
    
    // Initial display update
    updateDisplay();
  });

  const clickButton = (selector) => {
    const btn = document.querySelector(selector);
    if (btn) {
      btn.click();
    }
  };

  const getDisplay = () => {
    return currentOperandEl?.textContent;
  };

  const getPreviousDisplay = () => {
    return previousOperandEl?.textContent;
  };

  const getModeIndicator = () => {
    return modeIndicatorEl?.textContent;
  };

  describe('Display', () => {
    it('should show initial value of 0', () => {
      expect(getDisplay()).toBe('0');
    });

    it('should show DEG mode indicator', () => {
      expect(getModeIndicator()).toBe('DEG');
    });
  });

  describe('Number Input', () => {
    it('should display clicked number', () => {
      clickButton('[data-value="5"]');
      expect(getDisplay()).toBe('5');
    });

    it('should build multi-digit numbers', () => {
      clickButton('[data-value="1"]');
      clickButton('[data-value="2"]');
      clickButton('[data-value="3"]');
      expect(getDisplay()).toBe('123');
    });
  });

  describe('Operations via UI', () => {
    it('should perform addition: 5 + 3 = 8', () => {
      clickButton('[data-value="5"]');
      clickButton('[data-value="+"]');
      clickButton('[data-value="3"]');
      clickButton('[data-action="equals"]');
      expect(getDisplay()).toBe('8');
    });

    it('should show operator in previous display', () => {
      clickButton('[data-value="5"]');
      clickButton('[data-value="+"]');
      expect(getPreviousDisplay()).toBe('5 +');
    });
  });

  describe('Clear Button', () => {
    it('should reset display to 0', () => {
      clickButton('[data-value="5"]');
      clickButton('[data-value="3"]');
      clickButton('[data-action="clear"]');
      expect(getDisplay()).toBe('0');
    });
  });

  describe('Scientific Functions via UI', () => {
    it('should calculate square root', () => {
      clickButton('[data-value="2"]');
      clickButton('[data-value="5"]');
      clickButton('[data-func="sqrt"]');
      expect(getDisplay()).toBe('5');
    });

    it('should insert pi constant', () => {
      clickButton('[data-value="pi"]');
      expect(parseFloat(getDisplay())).toBeCloseTo(Math.PI, 5);
    });
  });

  describe('Mode Toggle', () => {
    it('should toggle to RAD mode', () => {
      clickButton('[data-action="toggleMode"]');
      expect(getModeIndicator()).toBe('RAD');
    });

    it('should toggle back to DEG mode', () => {
      clickButton('[data-action="toggleMode"]');
      clickButton('[data-action="toggleMode"]');
      expect(getModeIndicator()).toBe('DEG');
    });
  });
});
