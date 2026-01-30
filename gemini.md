# Project Constitution (gemini.md)

## 1. Data Schemas

- **Input**: `SeleniumJavaCode` (String) - The raw Java code pasted by the user.
- **Output**: `PlaywrightTSCode` (String) - The converted TypeScript code using Playwright Test.
- **Payload**: `ConversionRequest` `{ inputCode: string, options: { ... } }`

## 2. Behavioral Rules

- **Reliability**: The converter must produce valid, runnable Playwright code.
- **Idiomatic**: Generated code should use Playwright best practices (e.g., `locator` instead of `$`, `await` correctly).
- **Mapping**: Convert TestNG annotations (`@Test`, `@BeforeMethod`) to Playwright hooks (`test`, `test.beforeEach`).
- **Readability**: Prioritize readability over strict 1:1 mapping.
- **Safety**: Do not hallucinate capabilities that don't exist in Playwright.

## 3. Architectural Invariants

- **UI First**: The primary interface is a Web UI (React/Vite).
- **Backend/Logic**: Logic likely runs in the browser (if possible via regex/parsing) or a lightweight backend if deep parsing is needed. 
  - **Decision**: Attempt browser-based parsing/regex first for simplicity, or simple Node server if AST needed.
- **Logic changes update SOPs first.**
