import { test, expect, type Page } from '@playwright/test';

const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const dashboardUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index';

async function openLoginPage(page: Page) {
  await page.goto(loginUrl, { waitUntil: 'commit', timeout: 90_000 });
  await expect(page).toHaveURL(/\/auth\/login$/, { timeout: 90_000 });
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible({ timeout: 90_000 });
}

async function login(page: Page, username: string, password: string) {
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

async function logout(page: Page) {
  if (!page.url().includes('/dashboard/index')) {
    return;
  }

  await page.getByRole('heading', { name: 'Dashboard' }).waitFor();
  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
  await expect(page).toHaveURL(/\/auth\/login$/);
}

test.describe('OrangeHRM login', () => {
  test.beforeEach(async ({ page }) => {
    await openLoginPage(page);
  });

  test.afterEach(async ({ page }) => {
    await logout(page);
  });

  test('login page loads with the expected title and controls', async ({ page }) => {
    await expect(page).toHaveTitle('OrangeHRM');
    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.getByText('Username : Admin')).toBeVisible();
    await expect(page.getByText('Password : admin123')).toBeVisible();
  });

  test('username and password fields accept text and password is masked', async ({ page }) => {
    const username = page.getByRole('textbox', { name: 'Username' });
    const password = page.getByRole('textbox', { name: 'Password' });

    await expect(username).toBeEditable();
    await expect(password).toBeEditable();

    await username.fill('Admin');
    await password.fill('admin123');

    await expect(username).toHaveValue('Admin');
    await expect(password).toHaveValue('admin123');
    await expect(password).toHaveAttribute('type', 'password');
  });

  test('Login button is visible and enabled', async ({ page }) => {
    const loginButton = page.getByRole('button', { name: 'Login' });
    await expect(loginButton).toBeEnabled();
  });

  test('both fields empty displays required validation', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByText('Required')).toHaveCount(2);
    await expect(page.getByRole('alert')).toHaveCount(0);
  });

  test('username empty prevents submission', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByText('Required')).toHaveCount(1);
  });

  test('password empty prevents submission', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByText('Required')).toHaveCount(1);
  });

  test('invalid username shows invalid-credentials alert', async ({ page }) => {
    await login(page, 'InvalidUser', 'admin123');

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole('alert')).toContainText('Invalid credentials');
  });

  test('invalid password shows invalid-credentials alert', async ({ page }) => {
    await login(page, 'Admin', 'wrongPassword');

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole('alert')).toContainText('Invalid credentials');
  });

  test('both invalid credentials show invalid-credentials alert', async ({ page }) => {
    await login(page, 'InvalidUser', 'wrongPassword');

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole('alert')).toContainText('Invalid credentials');
  });

  test('valid credentials navigate to dashboard and can log out', async ({ page }) => {
    await login(page, 'Admin', 'admin123');

    await expect(page).toHaveURL(dashboardUrl);
    await expect(page).toHaveTitle('OrangeHRM');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    await logout(page);
  });

  test('protected dashboard route redirects without authentication', async ({ page, context }) => {
    await context.clearCookies();
    await page.goto(dashboardUrl);

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  });

  test('credential case and whitespace variants remain exact in the fields', async ({ page }) => {
    const username = page.getByRole('textbox', { name: 'Username' });
    const password = page.getByRole('textbox', { name: 'Password' });

    await username.fill('admin');
    await password.fill('ADMIN123');
    await expect(username).toHaveValue('admin');
    await expect(password).toHaveValue('ADMIN123');

    await username.fill('   ');
    await password.fill('   ');
    await expect(username).toHaveValue('   ');
    await expect(password).toHaveValue('   ');
  });

  test('repeated invalid submissions remain usable and then accept valid credentials', async ({ page }) => {
    const invalidCases = [
      ['InvalidOne', 'wrongOne'],
      ['InvalidTwo', 'wrongTwo'],
      ['InvalidThree', 'wrongThree'],
    ];

    for (const [username, password] of invalidCases) {
      await login(page, username, password);
      await expect(page).toHaveURL(/\/auth\/login$/);
      await expect(page.getByRole('alert')).toContainText('Invalid credentials', { timeout: 15_000 });
    }

    await login(page, 'Admin', 'admin123');
    await expect(page).toHaveURL(dashboardUrl);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });
});
