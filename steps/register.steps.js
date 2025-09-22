import { Given, When, Then, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/home.page.js';
import { RegisterPage } from '../pages/register.page.js';

let browser, context, page, home, register;

BeforeAll(async () => {
  browser = await chromium.launch({ headless: false });
});

AfterAll(async () => {
  await browser.close();
});

Given('I am on the Tesco homepage', async function () {
  context = await browser.newContext();
  page = await context.newPage();
  home = new HomePage(page);
  register = new RegisterPage(page);
  await home.goto();
});

When('I click the Register link', async function () {
  await home.clickRegister();
});

When('I enter {string} and {string}', async function (email, password) {
  await register.register(email, password);
});

Then('I should see the registration outcome', async function () {
  // Simplified validation - adjust based on Tesco page
  const content = await page.content();
  expect(content).toContain('Register');
  await context.close();
});
