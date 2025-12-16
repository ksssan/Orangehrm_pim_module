//Admin Module Test Suite

import { test, expect } from '@playwright/test';

let page;

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  page = await context.newPage();

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();

  await expect(page.locator("//span[text()='PIM']")).toBeVisible();
});

test.beforeEach(async () => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
});


//  Check Login Was Successful 
test('Verify login success', async () => {
  await expect(page.locator("//span[text()='PIM']")).toBeVisible();
});

// click on PIM module
test('Navigate to PIM module', async () => {
  await page.locator("//span[text()='PIM']").click();
  await expect(page.locator("//button[normalize-space()='Add']")).toBeVisible();
});

// Add Employee
test('Add new employee', async () => {
  await page.locator("//span[text()='PIM']").click();
  await page.locator("//button[normalize-space()='Add']").click()
});

// Fill Employee Details
test('Fill employee details', async () => {
  await page.locator("//span[text()='PIM']").click();
  await page.locator("//button[normalize-space()='Add']").click();
  //await page.locator('input[type="file"]').setInputFiles('C:\\Users\\Sudharson\\Desktop\\Capture.PNG');
  await page.locator("//input[@name='firstName']").fill('Sudharsan');
  await page.locator("//input[@name='middleName']").fill('K');
  await page.locator("//input[@name='lastName']").fill('Test');
  await page.locator("//label[text()='Employee Id']/../following-sibling::div//input").fill('97531');
  await page.locator("//span[contains(@class,'oxd-switch-input')]").click();
  await page.locator("//label[text()='Username']/../following-sibling::div//input").fill('Sudharsan');
  await page.locator("//label[normalize-space()='Disabled']").click();
  await page.locator("//label[normalize-space()='Enabled']").click();
  await page.locator("//label[text()='Password']/../following-sibling::div/input").fill('Sudharsan@123');
  await page.locator("//label[text()='Confirm Password']/../following-sibling::div/input").fill('Sudharsan@123');
  await page.locator("//button[@type='submit']").click();
  await expect(page.locator("//h6[text()='Personal Details']")).toBeVisible({ timeout: 30000 });
});

// Verify Employee Added
test('Verify employee added', async () => {
  await page.locator("//span[text()='PIM']").click();
  await page.locator("//label[text()='Employee Id']/../following-sibling::div//input").fill('97531');
  await page.locator("//button[@type='submit']").click();
  await expect(page.locator("//div[text()='97531']")).toBeVisible();
});