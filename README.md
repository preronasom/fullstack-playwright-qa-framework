# Full-Stack QA Automation Framework (Playwright + JavaScript)

An end-to-end UI and REST API test automation framework built with **Playwright** and **JavaScript**, designed using the **Page Object Model (POM)** and a decoupled **API Service Layer**.

## Architecture
```text
+-- api/
¦   +-- BookingApi.js        # Encapsulates REST API requests (Auth, POST, GET, DELETE)
+-- pages/
¦   +-- BookingPage.js       # Page Object Model encapsulating UI locators & user actions
+-- tests/
¦   +-- booking.spec.js      # Automated UI, API CRUD, and Negative validation suites
+-- .github/workflows/       # CI/CD GitHub Actions test execution pipeline
```

## Key Test Scenarios Covered
1. **End-to-End API CRUD & State Cleanup (`POST` ? `GET` ? `DELETE`):** Generates an authentication token, creates a hotel reservation, validates persisted JSON fields, and deletes the test record to keep the environment clean.
2. **Negative API Validation:** Verifies that incomplete/malformed request payloads are rejected rather than creating corrupt records.
3. **UI End-to-End Flow:** Automates user inquiry submission on the storefront and asserts confirmation state.

## How to Run Locally
```bash
npm install
npx playwright install
npx playwright test --project=chromium
npx playwright show-report
```

## Engineering & AI Workflow Notes
* **AI-Assisted Development with Verification:** Used AI tools to accelerate initial boilerplate and brainstorm negative edge cases, then manually debugged and verified live gateway behavior when legacy routes returned `404` and updated button locators to resilient role-based selectors (`getByRole`).
