# jira.js v5.x mime.getType Bug Reproduction

Minimal reproduction case for the `mime.getType is not a function` error in jira.js v5.x when using CommonJS.

## Bug Description

When using jira.js v5.x with CommonJS (the default for most Node.js projects), calling `issueAttachments.addAttachment()` fails with:

```
TypeError: mime.getType is not a function
    at IssueAttachments._convertToFile
```

## Root Cause

- jira.js v5.x depends on `mime@^4.1.0` which is pure ESM (`"type": "module"`)
- The CommonJS build (`dist/cjs/*.cjs`) uses `require('mime')` which fails with ESM-only modules
- In mime v4.x, the ESM export doesn't provide a `.getType()` method when loaded via `require()`

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set environment variables (or edit `index.js` directly):
   ```bash
   export JIRA_HOST="https://your-domain.atlassian.net"
   export JIRA_EMAIL="your-email@example.com"
   export JIRA_API_TOKEN="your-api-token"
   export JIRA_ISSUE_KEY="PROJ-123"  # A valid issue key in your Jira
   ```

3. Run the test:
   ```bash
   npm test
   ```

## Expected Result

With jira.js v4.0.5, the attachment uploads successfully.

## Actual Result (v5.x)

```
❌ Error occurred:
mime.getType is not a function

Full stack trace:
TypeError: mime.getType is not a function
    at IssueAttachments._convertToFile (/path/to/node_modules/jira.js/dist/cjs/version3/issueAttachments.cjs:508:51)
    at IssueAttachments.addAttachment (/path/to/node_modules/jira.js/dist/cjs/version3/issueAttachments.cjs:449:31)
    ...
```

## Verification

To verify this is fixed, downgrade to v4.0.5:

```bash
npm install jira.js@4.0.5
npm test
```

The test should pass with v4.0.5.

## Environment

- Node.js: v20.x (or any LTS version)
- jira.js: v5.3.0
- Using CommonJS (default Node.js module system)

## Workaround

Until this is fixed, use jira.js v4.0.5:

```json
{
  "dependencies": {
    "jira.js": "4.0.5"
  }
}
```
