# SOP: Selenium Java to Playwright TypeScript Conversion

## 1. Goal
Translate legacy Selenium Java test cases into modern, executable Playwright TypeScript code using a local Ollama LLM.

## 2. Input/Output Mapping
| Selenium Java | Playwright (TS) |
|---------------|-----------------|
| `WebDriver driver = new ChromeDriver();` | `const { chromium } = require('@playwright/test');` |
| `driver.get("url");` | `await page.goto("url");` |
| `driver.findElement(By.id("..."))` | `page.locator("#...")` |
| `element.sendKeys("text")` | `await element.fill("text")` |
| `element.click()` | `await element.click()` |
| `@Test` (TestNG/JUnit) | `test('name', async ({ page }) => { ... })` |

## 3. Tool Logic (Layer 3)
1. **Ollama Prompt Engineering**:
   - System Prompt: "You are an expert test automation engineer. Convert the following Selenium Java code to Playwright TypeScript. Use `await` for all asynchronous operations. Prioritize `page.locator`. Maintain all business logic."
2. **Clean-up**:
   - Remove Java-specific imports (e.g., `org.openqa.selenium.*`).
   - Add Playwright imports (`import { test, expect } from '@playwright/test'`).

## 4. UI Flow
1. User pastes Java code into `Editor A`.
2. Click "Convert".
3. UI calls `tools/ollama_handler.py`.
4. Output displayed in `Editor B` and saved to `output/converted_test_<timestamp>.ts`.
