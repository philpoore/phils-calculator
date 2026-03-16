/**
 * DOM Integration tests
 * Tests the calculator UI interaction via jsdom
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

describe('DOM Integration', () => {
  let dom;
  let document;
  let window;

  beforeEach(async () => {
    // Load the HTML file
    const htmlPath = path.resolve(__dirname, '../../src/index.html');
    const html = fs.readFileSync(htmlPath, 'utf-8');
    
    // Create a DOM with module support
    dom = new JSDOM(html, {
      runScripts: 'dangerously',
      resources: 'usable',
      url: 'http://localhost/',
    });
    
    document = dom.window.document;
    window = dom.window;

    // Load calculator module
    const calcPath = path.resolve(__dirname, '../../src/calculator.js');
    const calcCode = fs.readFileSync(calcPath, 'utf-8');
    
    // Execute calculator module in jsdom context
    const scriptEl = document.createElement('script');
    scriptEl.type = 'module';
    scriptEl.textContent = `
      ${calcCode}
      
      // Create calculator instance
      const calculator = new Calculator();
      window.calculator = calculator;
      
      // Store references
      const currentOperandEl = document.querySelector('.current-operand');
      const previousOperandEl = document.querySelector('.previous-operand');
      const modeIndicatorEl = document.querySelector('.mode-indicator');
      const modeButtonEl = document.querySelector('[data-action="toggleMode"]');
      
      function updateDisplay() {
        const state = calculator.getState();
        currentOperandEl.textContent = state.currentOperand;
        if (state.operator !== null) {
          previousOperandEl.textContent = state.previousOperand + ' ' + state.operator;
        } else {
          previousOperandEl.textContent = state.previousOperand;
        }
        modeIndicatorEl.textContent = state.isDegrees ? 'DEG' : 'RAD';
        modeButtonEl.textContent = state.isDegrees ? 'DEG' : 'RAD';
      }
      
      window.updateDisplay = updateDisplay;
      
      // Wire up buttons
      document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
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
    `;
    document.body.appendChild(scriptEl);
    
    // Wait for script to execute
    await new Promise(resolve => setTimeout(resolve, 100));
  });

  const clickButton = (selector) => {
    const btn = document.querySelector(selector);
    if (btn) {
      btn.click();
    }
  };

  const getDisplay = () => {
    return document.querySelector('.current-operand')?.textContent;
  };

  const getPreviousDisplay = () => {
    return document.querySelector('.previous-operand')?.textContent;
  };

  const getModeIndicator = () => {
    return document.querySelector('.mode-indicator')?.textContent;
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
