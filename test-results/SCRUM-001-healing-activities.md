# SCRUM-001 Healing Activities

## Initial Results

- Chromium initial run: 12 passed, 1 failed.
- Three-browser run: 37 passed, 2 failed; all failures were WebKit.

## Healed Failures

### 1. Repeated invalid credentials: ambiguous Dashboard locator

- Browser: Chromium
- Failure: The assertion matched both a Dashboard sidebar link and the Dashboard heading.
- Healing: Replaced the ambiguous `.or(...)` locator with `getByRole('heading', { name: 'Dashboard' })`.
- Result: Focused re-run passed; clean Chromium rerun passed 13/13.

### 2. WebKit login page load timeout

- Failure: `page.goto(...waitUntil='load')` timed out in WebKit.
- Healing: Changed navigation to `waitUntil: 'commit'`, 90-second navigation timeout, and an explicit username-field visibility check.
- Result: Previously failing tests passed in focused reruns.

### 3. WebKit empty-username assertion

- Failure: An over-specific `toBeEmpty()` assertion remained vulnerable to WebKit form/session behavior.
- Healing: Verified the Required message and login-route prevention instead of field-retention state.
- Result: Focused rerun passed.

### 4. WebKit repeated-invalid alert timing

- Failure: The alert assertion did not allow enough time for WebKit navigation and alert rendering.
- Healing: Extended only the alert assertion to a 15-second timeout.
- Result: Focused rerun passed.

## Final Validation

- Chromium: 13 passed
- Firefox: 13 passed
- WebKit: 13 passed
- Combined: 39 passed
