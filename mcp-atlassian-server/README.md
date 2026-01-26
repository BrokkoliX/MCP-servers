# Atlassian MCP Server

Model Context Protocol (MCP) server for Atlassian products integration, including Jira and Confluence.

## Overview

This MCP server provides tools to interact with Atlassian products (Jira and Confluence) through AI assistants like Claude Desktop or Tabnine. It enables you to:

- **Jira**: Search issues, create/update issues, add comments, list projects
- **Confluence**: Search pages, create pages, get page content, list spaces

## Prerequisites

- Node.js 18 or higher
- Atlassian account with API access
- Atlassian API token ([Generate here](https://id.atlassian.com/manage-profile/security/api-tokens))

## Installation

```bash
# Install dependencies
npm install
```

## Configuration

### Environment Variables

You need to set the following environment variables:

- `ATLASSIAN_DOMAIN`: Your Atlassian domain (e.g., `yourcompany.atlassian.net`)
- `ATLASSIAN_EMAIL`: Your Atlassian account email
- `ATLASSIAN_API_TOKEN`: Your Atlassian API token

### For Tabnine

Add to your `.tabnine/mcp_servers.json`:

```json
{
  "mcpServers": {
    "atlassian": {
      "command": "node",
      "args": [
        "/absolute/path/to/taskmanager-mcp-servers/mcp-atlassian-server/index.js"
      ],
      "env": {
        "ATLASSIAN_DOMAIN": "yourcompany.atlassian.net",
        "ATLASSIAN_EMAIL": "your.email@company.com",
        "ATLASSIAN_API_TOKEN": "your-api-token-here"
      }
    }
  }
}
```

### For Claude Desktop

Add to your Claude Desktop configuration (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS):

```json
{
  "mcpServers": {
    "atlassian": {
      "command": "node",
      "args": [
        "/absolute/path/to/taskmanager-mcp-servers/mcp-atlassian-server/index.js"
      ],
      "env": {
        "ATLASSIAN_DOMAIN": "yourcompany.atlassian.net",
        "ATLASSIAN_EMAIL": "your.email@company.com",
        "ATLASSIAN_API_TOKEN": "your-api-token-here"
      }
    }
  }
}
```

## Available Tools

### Jira Tools

#### `jira_search_issues`
Search for Jira issues using JQL (Jira Query Language).

**Parameters:**
- `jql` (required): JQL query string (e.g., "project = PROJ AND status = Open")
- `maxResults` (optional): Maximum number of results (default: 50)

**Example:**
```
Search for all open bugs in project ABC:
jql: "project = ABC AND status = Open AND type = Bug"
```

#### `jira_get_issue`
Get details of a specific Jira issue.

**Parameters:**
- `issueKey` (required): Issue key (e.g., "PROJ-123")

#### `jira_create_issue`
Create a new Jira issue.

**Parameters:**
- `projectKey` (required): Project key (e.g., "PROJ")
- `summary` (required): Issue summary/title
- `description` (optional): Issue description
- `issueType` (optional): Issue type (default: "Task")

#### `jira_update_issue`
Update an existing Jira issue.

**Parameters:**
- `issueKey` (required): Issue key (e.g., "PROJ-123")
- `summary` (optional): New summary
- `description` (optional): New description

#### `jira_add_comment`
Add a comment to a Jira issue.

**Parameters:**
- `issueKey` (required): Issue key (e.g., "PROJ-123")
- `comment` (required): Comment text

#### `jira_list_projects`
List all accessible Jira projects.

**Parameters:** None

### Confluence Tools

#### `confluence_search`
Search for Confluence content using CQL (Confluence Query Language).

**Parameters:**
- `query` (required): CQL search query
- `limit` (optional): Maximum number of results (default: 25)

**Example:**
```
Search for pages with "API" in title:
query: "title ~ \"API\""
```

#### `confluence_get_page`
Get content of a specific Confluence page.

**Parameters:**
- `pageId` (required): Page ID
- `expand` (optional): Fields to expand (default: "body.storage,version")

#### `confluence_create_page`
Create a new Confluence page.

**Parameters:**
- `spaceKey` (required): Space key where to create the page
- `title` (required): Page title
- `content` (required): Page content (HTML or Confluence storage format)

#### `confluence_list_spaces`
List all accessible Confluence spaces.

**Parameters:**
- `limit` (optional): Maximum number of spaces (default: 25)

## Usage Examples

### Jira Examples

1. **Search for your assigned issues:**
   ```
   Use jira_search_issues with:
   jql: "assignee = currentUser() AND status != Done"
   ```

2. **Create a bug report:**
   ```
   Use jira_create_issue with:
   projectKey: "PROJ"
   summary: "Login button not working"
   description: "When clicking the login button, nothing happens"
   issueType: "Bug"
   ```

3. **Add a comment:**
   ```
   Use jira_add_comment with:
   issueKey: "PROJ-123"
   comment: "I've investigated this issue and found the root cause"
   ```

### Confluence Examples

1. **Search for documentation:**
   ```
   Use confluence_search with:
   query: "type=page AND space=DEV AND title~\"API\""
   ```

2. **Create a new page:**
   ```
   Use confluence_create_page with:
   spaceKey: "DEV"
   title: "API Documentation"
   content: "<h1>API Overview</h1><p>This page documents our API endpoints.</p>"
   ```

## Security Notes

- **Never commit your API token** to version control
- Store credentials securely using environment variables
- Use API tokens with minimum required permissions
- Regularly rotate your API tokens

## Troubleshooting

### Authentication Errors

If you get authentication errors:
1. Verify your email and API token are correct
2. Check that your Atlassian domain is correct (without `https://`)
3. Ensure your API token hasn't expired

### Permission Errors

If you can't access certain projects or spaces:
1. Verify you have proper permissions in Jira/Confluence
2. Check that the project/space key is correct
3. Contact your Atlassian administrator for access

## API Documentation

- [Jira REST API](https://developer.atlassian.com/cloud/jira/platform/rest/v3/)
- [Confluence REST API](https://developer.atlassian.com/cloud/confluence/rest/v1/)
- [JQL (Jira Query Language)](https://support.atlassian.com/jira-service-management-cloud/docs/use-advanced-search-with-jira-query-language-jql/)
- [CQL (Confluence Query Language)](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/)

## License

MIT

## Contributing

Contributions are welcome! Please ensure:
1. Code follows existing style
2. Documentation is updated
3. Environment variables are documented

## Support

For issues or questions, please open an issue in the repository.
