# Atlassian MCP Server - Quick Setup Guide

This guide will walk you through setting up the Atlassian MCP server step by step.

## Step 1: Generate Atlassian API Token

1. Visit [Atlassian API Tokens](https://id.atlassian.com/manage-profile/security/api-tokens)
2. Click **Create API token**
3. Give it a memorable name (e.g., "MCP Server")
4. Copy the token and save it securely (you won't be able to see it again!)

## Step 2: Find Your Atlassian Domain

Your Atlassian domain is the URL you use to access Jira or Confluence:
- If you access Jira at `https://yourcompany.atlassian.net/jira`, your domain is `yourcompany.atlassian.net`
- If you use a custom domain, you'll need to configure the base URL in the server code

## Step 3: Install Dependencies

```bash
cd taskmanager-mcp-servers/mcp-atlassian-server
npm install
```

## Step 4: Configure for Your AI Assistant

### Option A: Tabnine

1. Locate or create your Tabnine MCP configuration file:
   - File location: `.tabnine/mcp_servers.json` in your project root

2. Add the Atlassian server configuration:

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

3. **Important:** Replace the placeholders:
   - `/absolute/path/to/` with the actual path on your system
   - `yourcompany.atlassian.net` with your Atlassian domain
   - `your.email@company.com` with your Atlassian email
   - `your-api-token-here` with the API token from Step 1

4. Restart Tabnine

### Option B: Claude Desktop

1. Locate your Claude Desktop configuration:
   - **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
   - **Linux**: `~/.config/Claude/claude_desktop_config.json`

2. Add the Atlassian server (same configuration as above)

3. Restart Claude Desktop

## Step 5: Verify Installation

### Test with Tabnine or Claude

Try asking:
- "List my Jira projects"
- "Search for open issues assigned to me in Jira"
- "What Confluence spaces do I have access to?"

### Manual Test (Optional)

You can test the server manually:

```bash
# Set environment variables
export ATLASSIAN_DOMAIN="yourcompany.atlassian.net"
export ATLASSIAN_EMAIL="your.email@company.com"
export ATLASSIAN_API_TOKEN="your-api-token-here"

# Run the server
npm start
```

The server should start without errors. Press `Ctrl+C` to stop.

## Common Issues and Solutions

### "Missing Atlassian credentials" Error

**Problem:** The server can't find your credentials.

**Solution:** 
- Check that environment variables are set correctly in the MCP configuration
- Ensure there are no extra spaces in the values
- Verify the configuration file is in the correct location

### "Authentication failed" Error

**Problem:** Your credentials are incorrect or expired.

**Solution:**
- Verify your email address is correct
- Regenerate your API token and update the configuration
- Check that you're using the correct Atlassian domain

### "Project not found" or "Space not found" Errors

**Problem:** You don't have permission to access that project/space.

**Solution:**
- Verify you have the correct permissions in Jira/Confluence
- Contact your Atlassian administrator for access
- Use `jira_list_projects` or `confluence_list_spaces` to see what you can access

### Cannot Find Projects/Spaces

**Problem:** The server works but returns empty results.

**Solution:**
- Check your permissions in Atlassian
- Verify you're logged into the correct Atlassian organization
- Try accessing the projects/spaces through the Atlassian web interface first

## Security Best Practices

1. **Never commit credentials** to version control
2. **Use environment variables** for sensitive data
3. **Rotate API tokens** regularly (every 90 days recommended)
4. **Use minimal permissions** - only grant access to projects/spaces you need
5. **Monitor API token usage** in Atlassian settings

## What You Can Do

Once set up, you can:

### Jira
- Search issues with JQL
- Create new issues
- Update existing issues
- Add comments
- View issue details
- List all your projects

### Confluence
- Search pages and content
- Create new pages
- View page content
- List all your spaces

## Next Steps

1. Check out [JQL documentation](https://support.atlassian.com/jira-service-management-cloud/docs/use-advanced-search-with-jira-query-language-jql/) to write advanced queries
2. Read the [Confluence CQL guide](https://developer.atlassian.com/cloud/confluence/advanced-searching-using-cql/) for powerful searches
3. Explore the [full README](./README.md) for detailed tool documentation

## Getting Help

If you encounter issues:
1. Check the [troubleshooting section](./README.md#troubleshooting) in the README
2. Verify your Atlassian API token is still valid
3. Review Atlassian's [API documentation](https://developer.atlassian.com/cloud/)
4. Open an issue in the repository

Happy integrating! 🚀
