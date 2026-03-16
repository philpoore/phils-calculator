/**
 * End-to-End tests with Playwright
 * Tests the full calculator in a real browser
 */
import { test, expect } from '@playwright/test';

test.describe('Calculator E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('Basic Display', () => {
    test('should load with initial display of 0', async ({ page }) => {
      const display = page.locator('.current-operand');
      await expect(display).toHaveText('0');
    });

    test('should show DEG mode indicator', async ({ page }) => {
      const modeIndicator = page.locator('.mode-indicator');
      await expect(modeIndicator).toHaveText('DEG');
    });

    test('should have correct page title', async ({ page }) => {
      await expect(page).toHaveTitle('Scientific Calculator');
    });
  });

  test.describe('Number Input', () => {
    test('should display clicked numbers', async ({ page }) => {
      await page.click('button[data-value="5"]');
      await expect(page.locator('.current-operand')).toHaveText('5');
    });

    test('should build multi-digit numbers', async ({ page }) => {
      await page.click('button[data-value="1"]');
      await page.click('button[data-value="2"]');
      await page.click('button[data-value="3"]');
      await expect(page.locator('.current-operand')).toHaveText('123');
    });

    test('should handle decimal input', async ({ page }) => {
      await page.click('button[data-value="3"]');
      await page.click('button[data-action="decimal"]');
      await page.click('button[data-value="1"]');
      await page.click('button[data-value="4"]');
      await expect(page.locator('.current-operand')).toHaveText('3.14');
    });
  });

  test.describe('Basic Arithmetic', () => {
    test('should perform addition: 5 + 3 = 8', async ({ page }) => {
      await page.click('button[data-value="5"]');
      await page.click('button[data-value="+"]');
      await page.click('button[data-value="3"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('8');
    });

    test('should perform subtraction: 9 - 4 = 5', async ({ page }) => {
      await page.click('button[data-value="9"]');
      await page.click('button[data-value="-"]');
      await page.click('button[data-value="4"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('5');
    });

    test('should perform multiplication: 7 × 9 = 63', async ({ page }) => {
      await page.click('button[data-value="7"]');
      await page.click('button[data-value="*"]');
      await page.click('button[data-value="9"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('63');
    });

    test('should perform division: 8 ÷ 2 = 4', async ({ page }) => {
      await page.click('button[data-value="8"]');
      await page.click('button[data-value="/"]');
      await page.click('button[data-value="2"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('4');
    });

    test('should show Error for division by zero', async ({ page }) => {
      await page.click('button[data-value="5"]');
      await page.click('button[data-value="/"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('Error');
    });
  });

  test.describe('Scientific Functions', () => {
    test('should calculate sin(90) = 1', async ({ page }) => {
      await page.click('button[data-value="9"]');
      await page.click('button[data-value="0"]');
      await page.click('button[data-func="sin"]');
      await expect(page.locator('.current-operand')).toHaveText('1');
    });

    test('should calculate √25 = 5', async ({ page }) => {
      await page.click('button[data-value="2"]');
      await page.click('button[data-value="5"]');
      await page.click('button[data-func="sqrt"]');
      await expect(page.locator('.current-operand')).toHaveText('5');
    });

    test('should calculate 5! = 120', async ({ page }) => {
      await page.click('button[data-value="5"]');
      await page.click('button[data-func="factorial"]');
      await expect(page.locator('.current-operand')).toHaveText('120');
    });

    test('should calculate log(100) = 2', async ({ page }) => {
      await page.click('button[data-value="1"]');
      await page.click('button[data-value="0"]');
      await page.click('button[data-value="0"]');
      await page.click('button[data-func="log"]');
      await expect(page.locator('.current-operand')).toHaveText('2');
    });

    test('should calculate 2^8 = 256', async ({ page }) => {
      await page.click('button[data-value="2"]');
      await page.click('button[data-value="^"]');
      await page.click('button[data-value="8"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('256');
    });
  });

  test.describe('Constants', () => {
    test('should insert π', async ({ page }) => {
      await page.click('button[data-value="pi"]');
      const display = await page.locator('.current-operand').textContent();
      expect(parseFloat(display)).toBeCloseTo(Math.PI, 5);
    });

    test('should insert e', async ({ page }) => {
      await page.click('button[data-value="e"]');
      const display = await page.locator('.current-operand').textContent();
      expect(parseFloat(display)).toBeCloseTo(Math.E, 5);
    });
  });

  test.describe('Clear and Backspace', () => {
    test('should clear display', async ({ page }) => {
      await page.click('button[data-value="5"]');
      await page.click('button[data-value="3"]');
      await page.click('button[data-action="clear"]');
      await expect(page.locator('.current-operand')).toHaveText('0');
    });

    test('should backspace last digit', async ({ page }) => {
      await page.click('button[data-value="1"]');
      await page.click('button[data-value="2"]');
      await page.click('button[data-value="3"]');
      await page.click('button[data-action="backspace"]');
      await expect(page.locator('.current-operand')).toHaveText('12');
    });
  });

  test.describe('Mode Toggle', () => {
    test('should toggle to RAD mode', async ({ page }) => {
      await page.click('button[data-action="toggleMode"]');
      await expect(page.locator('.mode-indicator')).toHaveText('RAD');
      await expect(page.locator('button[data-action="toggleMode"]')).toHaveText('RAD');
    });

    test('should toggle back to DEG mode', async ({ page }) => {
      await page.click('button[data-action="toggleMode"]');
      await page.click('button[data-action="toggleMode"]');
      await expect(page.locator('.mode-indicator')).toHaveText('DEG');
    });
  });

  test.describe('Keyboard Input', () => {
    test('should accept number keys', async ({ page }) => {
      await page.keyboard.press('5');
      await expect(page.locator('.current-operand')).toHaveText('5');
    });

    test('should accept operator keys', async ({ page }) => {
      await page.keyboard.press('5');
      await page.keyboard.press('+');
      await page.keyboard.press('3');
      await page.keyboard.press('Enter');
      await expect(page.locator('.current-operand')).toHaveText('8');
    });

    test('should accept Escape to clear', async ({ page }) => {
      await page.keyboard.press('5');
      await page.keyboard.press('3');
      await page.keyboard.press('Escape');
      await expect(page.locator('.current-operand')).toHaveText('0');
    });

    test('should accept Backspace', async ({ page }) => {
      await page.keyboard.press('1');
      await page.keyboard.press('2');
      await page.keyboard.press('3');
      await page.keyboard.press('Backspace');
      await expect(page.locator('.current-operand')).toHaveText('12');
    });
  });

  test.describe('Error Recovery', () => {
    test('should recover from Error with clear', async ({ page }) => {
      await page.click('button[data-value="5"]');
      await page.click('button[data-value="/"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('Error');
      
      await page.click('button[data-action="clear"]');
      await expect(page.locator('.current-operand')).toHaveText('0');
      
      await page.click('button[data-value="5"]');
      await page.click('button[data-value="+"]');
      await page.click('button[data-value="3"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('8');
    });

    test('should recover from Error by typing new number', async ({ page }) => {
      await page.click('button[data-value="5"]');
      await page.click('button[data-value="/"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('Error');
      
      await page.click('button[data-value="7"]');
      await expect(page.locator('.current-operand')).toHaveText('7');
    });
  });

  test.describe('Chained Operations', () => {
    test('should chain multiple operations', async ({ page }) => {
      // 5 + 3 + 2 = 10
      await page.click('button[data-value="5"]');
      await page.click('button[data-value="+"]');
      await page.click('button[data-value="3"]');
      await page.click('button[data-value="+"]');
      await expect(page.locator('.previous-operand')).toContainText('8');
      await page.click('button[data-value="2"]');
      await page.click('button[data-action="equals"]');
      await expect(page.locator('.current-operand')).toHaveText('10');
    });
  });
});
