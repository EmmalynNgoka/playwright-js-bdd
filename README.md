Playwright + Cucumber BDD Framework (Tesco Registration Example)
This project is a Playwright + Cucumber BDD automation framework in JavaScript using the Page Object Model (POM). It demonstrates navigating to Tesco.com, clicking Register, and entering user details. Test data is provided in the Gherkin Examples table.
📂 Project Structure
playwright.config.js        # Playwright config
package.json                # NPM scripts and dependencies
features/
  register.feature          # Gherkin scenarios with Examples
steps/
  register.steps.js         # Step definitions (Playwright + Cucumber)
pages/
  home.page.js              # Page Object for Tesco home page
  register.page.js          # Page Object for Register page

⚡ Features
•	Cucumber BDD (Gherkin syntax) for clear scenarios
•	Page Object Model (POM) for maintainable tests
•	Data-driven testing with Scenario Outline & Examples table
•	Configured baseURL
•	Runs in headed mode (browser visible)
•	Generates Playwright HTML reports
🚀 Getting Started
1. Install dependencies
npm install
2. Install Playwright browsers
npx playwright install
🧪 Running Tests
Run all Cucumber BDD tests
npm test
Run tests with headed mode
npm run test:headed
Open the Playwright HTML report
npm run test:report
📑 Example Feature File
Feature: Tesco Registration

  Scenario Outline: Register with different user data
    Given I am on the Tesco homepage
    When I click the Register link
    And I enter "<email>" and "<password>"
    Then I should see the registration outcome

    Examples:
      | email              | password     |
      | testuser@test.com  | Password123! |
      | not-an-email       | Password123! |
🛠 Tech Stack
•	Playwright – browser automation
•	Cucumber – BDD (Gherkin)
•	JavaScript (ES modules)
•	Page Object Model (POM)
📌 Next Steps
•	Add assertions for validation messages (e.g., invalid email/password).
•	Expand scenarios (Login, Basket, Checkout).
•	Integrate with CI/CD pipelines (GitHub Actions, Jenkins, Azure DevOps).
👩‍💻 Author
**Emmalyn Ngoka**
GitHub: @EmmalynNgoka (https://github.com/EmmalynNgoka)
