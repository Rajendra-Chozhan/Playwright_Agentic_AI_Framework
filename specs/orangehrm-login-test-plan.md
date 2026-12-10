# OrangeHRM Login Test Plan

## Application Overview

Comprehensive Playwright test plan for the OrangeHRM login page at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login. The plan verifies page loading and title, control visibility and password masking, mandatory field validation, invalid credential handling, valid authentication, dashboard navigation, and edge cases.

**User story:** Scrum 001 - Validate Login Page

**Business objective:** Provide users with a simple and secure login interface to access their OrangeHRM accounts.

## Scope and Primitives

### In Scope

- Login page availability and rendering
- Page title and visible page controls
- Username and password field behavior
- Password masking
- Mandatory-field validation
- Invalid credential feedback
- Successful authentication and dashboard navigation
- Logout and direct protected-route navigation
- Whitespace, case sensitivity, and repeated-submission edge cases

### Out of Scope

- OrangeHRM employee, leave, time, or administration features reached after login
- Password reset and social login behavior
- Server-side load, security penetration, and account lockout testing
- Data creation or mutation outside authentication

### Test Environment

- Browser: Chromium desktop (additional execution in the configured Firefox and WebKit projects where supported)
- Environment: https://opensource-demo.orangehrmlive.com
- Login URL: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
- Dashboard URL: https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index
- Seed: `tests/seed.spec.ts`
- Application title: `OrangeHRM`
- Preconditions: Internet access and an available demo environment; a fresh browser context unless a scenario states otherwise

## Test Data

| Data set | Username | Password | Purpose |
|---|---|---|---|
| Valid credentials | `Admin` | `admin123` | Happy path and dashboard navigation |
| Both fields empty | _empty_ | _empty_ | Mandatory field validation |
| Username empty | _empty_ | `admin123` | Username mandatory-field validation |
| Password empty | `Admin` | _empty_ | Password mandatory-field validation |
| Invalid username | `InvalidUser` | `admin123` | Unknown account error |
| Invalid password | `Admin` | `wrongPassword` | Incorrect password error |
| Both credentials invalid | `InvalidUser` | `wrongPassword` | Generic invalid-credentials error |
| Case variation | `admin` | `admin123` | Username case sensitivity |
| Password case variation | `Admin` | `ADMIN123` | Password case sensitivity |
| Whitespace username | `   ` | `admin123` | Username whitespace edge case |
| Whitespace password | `Admin` | `   ` | Password whitespace edge case |
| Surrounding whitespace | ` Admin ` | ` admin123 ` | Exact-match/normalization edge case |

## Acceptance Criteria and Business Logic Traceability

| Requirement | Requirement text | Covered test scenarios |
|---|---|---|
| AC-01 / BL-01, BL-02 | Login page loads; username and password are mandatory | 1.1, 1.4, 2.1, 2.2 |
| AC-02 | Page title is OrangeHRM | 1.1, 2.6 |
| AC-03 / BL-01 | Username field is visible and accepts a username | 1.2 |
| AC-04 / BL-02, BL-03 | Password field is visible and masked | 1.2, 2.9 |
| AC-05 / BL-04 | Login button is visible and usable | 1.3 |
| AC-06 / BL-05 | Empty mandatory fields prevent login submission | 1.4, 2.1, 2.2 |
| AC-07 / BL-06 | Invalid credentials display an appropriate error | 2.3, 2.4, 2.5, 2.11, 2.12 |
| AC-08 | Valid credentials navigate to the dashboard | 1.3, 2.6, 2.9 |
| BL-01 | Username is mandatory | 1.4, 2.1 |
| BL-02 | Password is mandatory | 1.4, 2.2 |
| BL-03 | Password characters are masked by default | 1.2, 2.9 |
| BL-04 | Login button is available | 1.3 |
| BL-05 | Empty mandatory fields prevent submission | 1.4, 2.1, 2.2 |
| BL-06 | Invalid credentials show an appropriate error | 2.3, 2.4, 2.5, 2.12 |

## Test Scenarios

### 1. OrangeHRM Login - Page and Field Coverage

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify login page load and page title

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Navigate to the OrangeHRM login URL and wait for network completion.
    - expect: The response is successful and the login page renders.
    - expect: The page title is OrangeHRM.
    - expect: The URL remains the login route.
  2. Inspect the login-page heading and visible controls.
    - expect: The Login heading is visible.
    - expect: The username field, password field, and Login button are visible.
    - expect: The demo credential hints show Username: Admin and Password: admin123.

#### 1.2. Verify username and password fields

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Locate and inspect the Username textbox.
    - expect: The Username field is visible and editable.
    - expect: The field accepts text input.
  2. Enter Admin and verify the value.
    - expect: The username field retains Admin exactly.
  3. Locate and inspect the Password textbox.
    - expect: The Password field is visible and editable.
    - expect: The password input type is password, so entered characters are masked.
  4. Enter admin123 and verify the field value internally.
    - expect: The field accepts admin123 without exposing it visually.
    - expect: The DOM field type remains password.

#### 1.3. Verify Login button visibility and navigation behavior

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Locate the Login button before entering credentials.
    - expect: A submit button with the accessible name Login is visible.
    - expect: The button is enabled.
  2. Enter valid credentials and click Login.
    - expect: The browser navigates from /auth/login to /dashboard/index.
    - expect: The OrangeHRM dashboard page is visible.

#### 1.4. Verify both empty mandatory fields

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Leave both Username and Password empty.
    - expect: Both fields remain empty.
  2. Click Login.
    - expect: The page does not navigate away from /auth/login.
    - expect: Required validation appears for Username and Password.
    - expect: No dashboard or invalid credentials result is shown.

### 2. OrangeHRM Login - Business Logic and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 2.1. Verify password-only submission prevention

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Leave Username empty and enter admin123 in Password.
    - expect: Password is populated while Username remains empty.
  2. Click Login.
    - expect: Login is prevented.
    - expect: A Required message is displayed for Username.
    - expect: No dashboard navigation occurs.

#### 2.2. Verify username-only submission prevention

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Enter Admin and leave Password empty.
    - expect: Username is populated while Password remains empty.
  2. Click Login.
    - expect: Login is prevented.
    - expect: A Required message is displayed for Password.
    - expect: No dashboard navigation occurs.

#### 2.3. Verify invalid username

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Enter a nonexistent username and admin123 as the password.
    - expect: Both fields accept the entered values.
  2. Click Login.
    - expect: The page remains on the login route.
    - expect: An alert with text Invalid credentials is visible.
    - expect: No dashboard navigation occurs.

#### 2.4. Verify invalid password

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Enter Admin and an incorrect password.
    - expect: Both fields accept the entered values.
  2. Click Login.
    - expect: The page remains on the login route.
    - expect: An alert with text Invalid credentials is visible.
    - expect: No dashboard navigation occurs.

#### 2.5. Verify both invalid credentials

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Enter nonexistent username and password values.
    - expect: Both fields retain the entered values.
  2. Click Login.
    - expect: The login alert displays Invalid credentials.
    - expect: The user stays outside the dashboard.

#### 2.6. Verify valid credentials navigate to dashboard

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Enter username Admin and password admin123.
    - expect: Both fields contain their test values.
    - expect: Password is masked.
  2. Click Login.
    - expect: The URL becomes /web/index.php/dashboard/index.
    - expect: The page title is OrangeHRM.
    - expect: The Dashboard heading is visible.
    - expect: The user is authenticated.

#### 2.7. Verify navigation back to login after session ends

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Log in with valid credentials, open the user menu, and choose Logout.
    - expect: The session ends and the browser returns to /auth/login.
    - expect: The login page controls are available again.
    - expect: Protected dashboard content is not visible.

#### 2.8. Verify dashboard route without authentication

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Open /web/index.php/dashboard/index directly in a fresh browser context.
    - expect: The application prevents unauthenticated access.
    - expect: The browser redirects to the login page or otherwise requires authentication.

#### 2.9. Verify password masking after entry

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Enter admin123 in the Password textbox.
    - expect: The password field does not display the literal characters visually.
    - expect: The password remains stored internally for submission.
    - expect: The field type is password.
  2. Submit the password with valid username credentials.
    - expect: The valid credentials authenticate successfully.
    - expect: No password characters are exposed in the URL or dashboard navigation.

#### 2.10. Verify whitespace edge cases

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Enter surrounding whitespace for either username or password while submission is attempted.
    - expect: The application does not authenticate unless the credentials match exactly after its defined normalization.
    - expect: An invalid or required result is shown for values that are not valid credentials.
  2. Submit fields containing only whitespace.
    - expect: The application prevents login and reports required or invalid credential feedback.
    - expect: The user remains on the login page.

#### 2.11. Verify credential case sensitivity

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Submit admin / admin123, then submit Admin / ADMIN123.
    - expect: Neither altered credential set grants access.
    - expect: An Invalid credentials alert is shown.
    - expect: The valid credentials remain unchanged as Admin / admin123.

#### 2.12. Verify repeated invalid submissions

**File:** `tests/orangehrm-login.spec.ts`

**Steps:**
  1. Submit invalid credentials three times, changing the username or password each time.
    - expect: The login form remains usable after every attempt.
    - expect: Invalid credentials is shown for each failed attempt.
    - expect: There is no dashboard navigation or false successful session.
  2. Replace the invalid values with Admin / admin123 and submit.
    - expect: The next valid attempt succeeds and navigates to the dashboard.
    - expect: A stale invalid credential alert is cleared.
