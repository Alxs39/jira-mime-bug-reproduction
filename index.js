const { Version3Client } = require('jira.js');

// Configuration - Replace with your Jira credentials
const config = {
  host: process.env.JIRA_HOST || 'https://your-domain.atlassian.net',
  authentication: {
    basic: {
      email: process.env.JIRA_EMAIL || 'your-email@example.com',
      apiToken: process.env.JIRA_API_TOKEN || 'your-api-token',
    },
  },
};

async function testAttachment() {
  console.log('Testing jira.js v5.x attachment upload...\n');

  const client = new Version3Client(config);

  try {
    // Try to add an attachment to an issue
    // Replace 'PROJ-123' with a real issue key in your Jira instance
    const issueKey = process.env.JIRA_ISSUE_KEY || 'PROJ-123';

    console.log(`Attempting to attach file to issue: ${issueKey}`);

    await client.issueAttachments.addAttachment({
      issueIdOrKey: issueKey,
      attachment: {
        file: Buffer.from('This is a test file content'),
        filename: 'test.txt',
      },
    });

    console.log('✅ Success! Attachment uploaded.');
  } catch (error) {
    console.error('❌ Error occurred:');
    console.error(error.message);
    console.error('\nFull stack trace:');
    console.error(error.stack);
    process.exit(1);
  }
}

testAttachment();
