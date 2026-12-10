# SCRUM-001 OrangeHRM Login - Manual Exploratory Results

## Environment

- Application: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- Browser: Chromium through Playwright MCP
- Date: 2026-12-10
- Credentials: Admin / admin123

## Results

| Scenario | Result | Observation |
|---|---|---|
| Login page load and title | PASS | Page loaded on `/auth/login`; browser title was `OrangeHRM`. |
| Username and password fields | PASS | Both fields were visible and editable. |
| Password masking | PASS | Password input used `type="password"`; its value was not visually exposed. |
| Login button | PASS | Button was visible with accessible name `Login`. |
| Both fields empty | PASS | Clicking Login showed `Required` below both fields and stayed on login. |
| Invalid credentials | PASS | The page displayed `Invalid credentials` and stayed on login. |
| Valid credentials | PASS | Admin / admin123 navigated to `/dashboard/index`. |
| Logout | PASS | `/auth/logout` returned to `/auth/login`. |
| Protected route | PASS | Direct dashboard navigation redirected to `/auth/login` when unauthenticated. |

## Verified Locators

- Username: `getByRole('textbox', { name: 'Username' })`
- Password: `getByRole('textbox', { name: 'Password' })`
- Login: `getByRole('button', { name: 'Login' })`
- Required validation: `getByText('Required')`
- Invalid credentials: `getByRole('alert')`
- Dashboard: `getByRole('heading', { name: 'Dashboard' })`

## Evidence

- `test-results/evidence/01-empty-fields.png`
- `test-results/evidence/02-password-masking-invalid-values.png`
- `test-results/evidence/03-invalid-credentials.png`
- `test-results/evidence/04-valid-login-dashboard.png`
- `test-results/evidence/05-logout-login.png`
- `test-results/evidence/06-protected-route-redirect.png`

## Issues Found

No application defects were observed in the core login scenarios.
