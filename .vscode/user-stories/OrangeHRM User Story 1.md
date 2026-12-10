User Story : Scrum 001 - Validate Login Page

Description


User Story

As an OrangeHRM user, I want to access the login page and enter my username and password so that I can authenticate and access my account.

Business Objective

Provide users with a simple and secure login interface to access their OrangeHRM accounts.

Business Logic

BL-01: Username is a mandatory field.

BL-02: Password is a mandatory field.

BL-03: Password characters must be masked by default.

BL-04: Login button must be available on the login page.

BL-05: Empty mandatory fields must prevent login submission.

BL-06: Invalid credentials must display an appropriate error message.

Business Rules

The login page must be accessible through the OrangeHRM login URL.

The username field must accept a username.

The password field must accept a password.

The password must be masked by default.

Valid credentials should allow access to the dashboard.

Acceptance Criteria

AC-01: OrangeHRM login page should load successfully.

AC-02: Page title should be OrangeHRM.

AC-03: Username field should be visible.

AC-04: Password field should be visible and masked.

AC-05: Login button should be visible.

AC-06: Empty mandatory fields should prevent login.

AC-07: Invalid credentials should display an error message.

AC-08: Valid credentials should navigate to the dashboard.

Expected Result

OrangeHRM login functionality should work according to the defined acceptance criteria and business rules.

URL:

https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Credentials:
Username : Admin

Password : admin123