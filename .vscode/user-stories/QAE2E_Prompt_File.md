# End-to-End QA Workflow with Natural Language

## Workflow Overview

This prompt guides you through a complete 7-step QA workflow using MCP servers and AI agents to go from a user story to committed automated test scripts.

Use this workflow to:

- Review the application manually and through automation
- Validate the feature against the acceptance criteria
- Create and execute Playwright test plans and scripts
- Heal failing automation tests
- Produce detailed QA reports
- Commit all test artifacts to the Git repository

## STEP 1: Read User Story

### Prompt

```text
I need to start a new testing workflow. Please read the user story from the file:

.vscode/user-stories/OrangeHRM User Story 1.md

Summarize the key requirements, acceptance criteria, and testing scope.
```

### Expected Output

- Summary of the user story
- List of acceptance criteria
- Application URL and test credentials
- Key features to test

## STEP 2: Create Test Plan

### Prompt

```text
Based on the user story Scrum 001 for the OrangeHRM login page that we just reviewed, use the playwright-test-planner agent to:

1. Read the application URL and test credentials from the user story.
2. Explore the application and understand all workflows mentioned in the acceptance criteria.
3. Create a comprehensive test plan that covers all acceptance criteria, including:
   - Happy path scenarios
   - Negative scenarios, validation errors, and empty fields
   - Edge cases and boundary conditions
   - Navigation flow tests
   - UI element validation

4. Save the test plan as:

specs/orangehrm-login-test-plan.md

Ensure each test scenario includes:
- Clear test case title
- Detailed step-by-step instructions
- Expected result for each step
- Test data requirements
```

### Expected Output

- Complete test plan Markdown file saved to `specs/orangehrm-login-test-plan.md`
- Organized test scenarios with clear structure
- Browser exploration screenshots when needed

## STEP 3: Perform Exploratory Testing

### Prompt

```text
Now I need to perform manual exploratory testing using Playwright MCP browser tools.

Please read the test plan from:

specs/orangehrm-login-test-plan.md

Then execute the scenarios defined in that plan:

1. Use the Playwright browser tools to manually execute each test scenario from the plan.
2. Follow the test case instructions in each state.
3. Verify that expected results match actual results.
4. Take screenshots at key steps and error states.
5. Document the findings:
   - Test execution results for each scenario
   - Any UI inconsistencies or unexpected behaviors
   - Missing validations or bugs discovered
   - Screenshots/evidence

Check PASS/FAIL for each test scenario.
```

### Expected Output

- Manual test execution results
- Screenshots of the application at various states
- List of observations and findings
- Issues discovered during exploratory testing

## STEP 4: Generate Automation Scripts

### Prompt

```text
Now I need to create automated test scripts using the playwright-test-generator agent.

Please review:

1. The test plan from `specs/orangehrm-login-test-plan.md`.
2. Exploratory testing results from Step 3, including actual element selectors and UI observations.

Using insights from the manual exploratory testing:
- Leverage locators that were successfully used in Step 3
- Use stable element properties such as IDs, data attributes, roles, and text
- Discover and document actual behavior instead of assuming UI behavior
- Incorporate any workarounds for UI quirks discovered during testing

Generate Playwright JavaScript test suites that:

1. Create scripts for each test scenario from the test plan.
2. Organize scripts into appropriate test suites under `tests/orangehrm-login/`.
3. Use the test case names and steps from the test plan.
4. Use reliable locators and established Playwright testing practices.
5. Add comments for complex steps.
6. Use proper wait strategies, assertions, and robust test hooks.
7. Configure multiple browsers, including Chromium, Firefox, and Safari/WebKit.

Requirements for all scripts:
- Follow Playwright best practices
- Include proper `page` object assertions
- Use descriptive test names matching the test plan
- Use robust locators
- Add comments for complex steps
- Add cleanup logic where required
- Include validation for navigation and edge cases

Ensure each test scenario includes clear test data and a complete pass/fail assertion.
```

### Expected Output

- Complete test plan Markdown file saved to `specs/`
- Organized test scenarios with clear structure
- Browser exploration screenshots when needed

## STEP 5: Execute and Heal Automation Tests

### Prompt

```text
Now I need to execute the generated automation scripts and heal any failures using the playwright-test-healer agent.

1. Run all automation scripts in `tests/orangehrm-login/`.
2. Identify every failing test.
3. For each failing test, use the playwright-test-healer agent to:
   - Analyze the failure, screenshots, and timing issues
   - Auto-heal the test by fixing selectors, waits, or assertions
   - Update the test script with the fixes
   - Document why the failure occurred
4. Re-run the healed tests to verify they pass.
5. Repeat the healing process until all relevant tests are stable and passing.

Document:
- Initial results with pass/fail count
- Healing activities performed
- Final results after healing
- Any tests that could not be automatically healed
```

### Expected Output

- Automation tests executed
- Failing tests identified and healed
- Healed scripts updated in `tests/orangehrm-login/`
- Final stable execution results
- Summary of healing activities

## STEP 6: Create Test Report

### Prompt

```text
Now I need to create a comprehensive test execution report based on manual testing, automation execution, and healing activities.

Please compile results from:
- Step 3: Manual exploratory testing results
- Step 4: Generated automation scripts
- Step 5: Automated test execution and healing results

Structure the report as:

test-results/SCRUM-001-orangehrm-login-test-report.md

Include:

1. Executive Summary
   - Total test cases
   - Test cases executed manually and automatically
   - Overall pass/fail/blocked status

2. Manual Test Results
   - Results from Step 3 exploratory testing
   - Screenshots and observations
   - Issues found during manual testing

3. Automated Test Results
   - Initial automation execution results
   - Healing activities performed after failures
   - Final execution summary
   - Pass/fail count for each test suite

4. Defects Log
   - Bug ID
   - Severity: Critical / High / Medium / Low
   - Title and description
   - Steps to reproduce
   - Expected versus actual behavior
   - Screenshots/evidence
   - Environment details

5. Test Coverage Analysis
   - Acceptance criteria covered
   - Coverage from manual versus automated tests
   - Any gaps in coverage
   - Recommendations for additional testing

6. Summary and Recommendations
   - Overall quality assessment
   - Risk areas
   - Next steps
```

### Expected Output

- Comprehensive test execution report
- Clear PASS/FAIL status for all test scenarios
- Detailed bug reports for failures
- Complete test coverage analysis
- Evidence and screenshots attached where available

## STEP 7: Commit to Git Repository

### Prompt

```text
Now I need to commit all the test artifacts to the Git repository using the GitHub MCP agent.

Git Repository URL:
https://github.com/Rajendra-Chozhan/Playwright_Agentic_AI_Framework.git

Please perform the following Git operations:

1. Initialize the Git repository if not already initialized.
2. Stage all files in the workspace, including new and modified files.
3. Create a commit with this message:

feat(test): Add complete test suite for SCRUM-001 OrangeHRM login workflow

4. Push all changes to the GitHub repository.

Include the following artifacts:
- User story documentation
- Test plan
- Manual exploratory test results
- Automation test scripts
- Test execution report
- Screenshots/evidence
- Defects log
- Test coverage analysis

The commit should represent a complete QA workflow for SCRUM-001.

5. Provide a summary of what was committed.
```

### Expected Output

- Test artifacts committed to Git
- Commit created with the requested message
- Changes pushed successfully to GitHub

# Complete Workflow Execution

## Single Combined Prompt

```text
I want to demonstrate a complete end-to-end QA workflow using natural language and MCP servers.

STEP 1 - READ USER STORY:
First, read the user story from:

.vscode/user-stories/OrangeHRM User Story 1.md

Provide a brief summary of what needs to be tested, the acceptance criteria, application URL, credentials, and testing scope.

STEP 2 - CREATE TEST PLAN:
Use the playwright-test-planner agent to create a comprehensive test plan based on the user story.
The agent should explore the application URL from the user story and cover all acceptance criteria.
Save it as: specs/orangehrm-login-test-plan.md

STEP 3 - EXPLORATORY TESTING:
Read the test plan from specs/orangehrm-login-test-plan.md and use Playwright browser tools to manually execute each test scenario.
Document findings with screenshots and note every issue discovered.

STEP 4 - GENERATE AUTOMATION SCRIPTS:
Review both the test plan and exploratory testing results from Step 3.
Use the playwright-test-generator agent to create JavaScript Playwright test scripts in tests/orangehrm-login/.
Leverage robust, stable locators discovered during manual testing.

STEP 5 - EXECUTE AND HEAL TESTS:
Run all automation scripts from tests/orangehrm-login/.
Use the playwright-test-healer agent to identify and heal every failing test.
Fix selectors, waits, timing issues, or assertions as needed.
Re-run the healed tests until all relevant tests are stable and passing.
Document initial results, healing activities, and final pass/fail results.

STEP 6 - CREATE TEST REPORT:
Create a comprehensive test execution report at:
test-results/SCRUM-001-orangehrm-login-test-report.md

Compile results from Steps 3, 4, and 5.
Include PASS/FAIL status, healing summary, defects log, test coverage analysis, screenshots/evidence, overall quality assessment, risks, and recommendations.

STEP 7 - COMMIT TO GIT:
Use the GitHub MCP agent to commit all test artifacts with a descriptive commit message and push the changes to:
https://github.com/Rajendra-Chozhan/Playwright_Agentic_AI_Framework.git

Include the user story documentation, test plan, manual results, automation scripts, test report, screenshots/evidence, defects log, and test coverage analysis.
Resolve SCRUM-001.
Provide a summary of what was committed.
```
