import { test, expect } from '../../fixtures/base.fixture';

test.describe('Login functionality - automationexercise.com', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('should show an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login('invalid_user@example.com', 'wrongPassword123');
    await expect(loginPage.loginErrorMessage).toBeVisible();
  });

  test('should log in successfully with valid credentials', async ({ loginPage }) => {
    // Replace with a real registered account before running
    await loginPage.login(process.env.TEST_USER_EMAIL ?? '', process.env.TEST_USER_PASSWORD ?? '');
    await expect(loginPage.loggedInAsText).toBeVisible();
  });

  test('should reject signup with an already-registered email', async ({ loginPage }) => {
    await loginPage.startSignup('Test User', process.env.TEST_USER_EMAIL ?? '');
    await expect(loginPage.signupErrorMessage).toBeVisible();
  });
});
