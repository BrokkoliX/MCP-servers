#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import axios from 'axios';

// Configuration from environment variables
const ATLASSIAN_DOMAIN = process.env.ATLASSIAN_DOMAIN; // e.g., 'yourcompany.atlassian.net'
const ATLASSIAN_EMAIL = process.env.ATLASSIAN_EMAIL;
const ATLASSIAN_API_TOKEN = process.env.ATLASSIAN_API_TOKEN;

// Create axios instance for Jira
const createJiraClient = () => {
  if (!ATLASSIAN_DOMAIN || !ATLASSIAN_EMAIL || !ATLASSIAN_API_TOKEN) {
    throw new Error('Missing Atlassian credentials. Please set ATLASSIAN_DOMAIN, ATLASSIAN_EMAIL, and ATLASSIAN_API_TOKEN environment variables.');
  }

  return axios.create({
    baseURL: `https://${ATLASSIAN_DOMAIN}/rest/api/3`,
    auth: {
      username: ATLASSIAN_EMAIL,
      password: ATLASSIAN_API_TOKEN,
    },
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  });
};

// Create axios instance for Confluence
const createConfluenceClient = () => {
  if (!ATLASSIAN_DOMAIN || !ATLASSIAN_EMAIL || !ATLASSIAN_API_TOKEN) {
    throw new Error('Missing Atlassian credentials. Please set ATLASSIAN_DOMAIN, ATLASSIAN_EMAIL, and ATLASSIAN_API_TOKEN environment variables.');
  }

  return axios.create({
    baseURL: `https://${ATLASSIAN_DOMAIN}/wiki/rest/api`,
    auth: {
      username: ATLASSIAN_EMAIL,
      password: ATLASSIAN_API_TOKEN,
    },
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  });
};

// Create MCP server
const server = new Server(
  {
    name: 'mcp-atlassian-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      // Jira Tools
      {
        name: 'jira_search_issues',
        description: 'Search for Jira issues using JQL (Jira Query Language)',
        inputSchema: {
          type: 'object',
          properties: {
            jql: {
              type: 'string',
              description: 'JQL query string (e.g., "project = PROJ AND status = Open")',
            },
            maxResults: {
              type: 'number',
              description: 'Maximum number of results to return (default: 50)',
              default: 50,
            },
          },
          required: ['jql'],
        },
      },
      {
        name: 'jira_get_issue',
        description: 'Get details of a specific Jira issue',
        inputSchema: {
          type: 'object',
          properties: {
            issueKey: {
              type: 'string',
              description: 'Issue key (e.g., "PROJ-123")',
            },
          },
          required: ['issueKey'],
        },
      },
      {
        name: 'jira_create_issue',
        description: 'Create a new Jira issue',
        inputSchema: {
          type: 'object',
          properties: {
            projectKey: {
              type: 'string',
              description: 'Project key (e.g., "PROJ")',
            },
            summary: {
              type: 'string',
              description: 'Issue summary/title',
            },
            description: {
              type: 'string',
              description: 'Issue description',
            },
            issueType: {
              type: 'string',
              description: 'Issue type (e.g., "Task", "Bug", "Story")',
              default: 'Task',
            },
          },
          required: ['projectKey', 'summary'],
        },
      },
      {
        name: 'jira_update_issue',
        description: 'Update an existing Jira issue',
        inputSchema: {
          type: 'object',
          properties: {
            issueKey: {
              type: 'string',
              description: 'Issue key (e.g., "PROJ-123")',
            },
            summary: {
              type: 'string',
              description: 'New summary/title',
            },
            description: {
              type: 'string',
              description: 'New description',
            },
          },
          required: ['issueKey'],
        },
      },
      {
        name: 'jira_add_comment',
        description: 'Add a comment to a Jira issue',
        inputSchema: {
          type: 'object',
          properties: {
            issueKey: {
              type: 'string',
              description: 'Issue key (e.g., "PROJ-123")',
            },
            comment: {
              type: 'string',
              description: 'Comment text',
            },
          },
          required: ['issueKey', 'comment'],
        },
      },
      {
        name: 'jira_list_projects',
        description: 'List all accessible Jira projects',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      // Confluence Tools
      {
        name: 'confluence_search',
        description: 'Search for Confluence content (pages, blog posts)',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Search query (CQL - Confluence Query Language)',
            },
            limit: {
              type: 'number',
              description: 'Maximum number of results (default: 25)',
              default: 25,
            },
          },
          required: ['query'],
        },
      },
      {
        name: 'confluence_get_page',
        description: 'Get content of a specific Confluence page',
        inputSchema: {
          type: 'object',
          properties: {
            pageId: {
              type: 'string',
              description: 'Page ID',
            },
            expand: {
              type: 'string',
              description: 'Fields to expand (comma-separated: body.storage, version, etc.)',
              default: 'body.storage,version',
            },
          },
          required: ['pageId'],
        },
      },
      {
        name: 'confluence_create_page',
        description: 'Create a new Confluence page',
        inputSchema: {
          type: 'object',
          properties: {
            spaceKey: {
              type: 'string',
              description: 'Space key where to create the page',
            },
            title: {
              type: 'string',
              description: 'Page title',
            },
            content: {
              type: 'string',
              description: 'Page content (HTML or Confluence storage format)',
            },
          },
          required: ['spaceKey', 'title', 'content'],
        },
      },
      {
        name: 'confluence_list_spaces',
        description: 'List all accessible Confluence spaces',
        inputSchema: {
          type: 'object',
          properties: {
            limit: {
              type: 'number',
              description: 'Maximum number of spaces to return (default: 25)',
              default: 25,
            },
          },
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      // Jira handlers
      case 'jira_search_issues': {
        const jira = createJiraClient();
        const response = await jira.post('/search', {
          jql: args.jql,
          maxResults: args.maxResults || 50,
          fields: ['summary', 'status', 'assignee', 'created', 'updated', 'priority', 'issuetype'],
        });
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'jira_get_issue': {
        const jira = createJiraClient();
        const response = await jira.get(`/issue/${args.issueKey}`);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'jira_create_issue': {
        const jira = createJiraClient();
        const response = await jira.post('/issue', {
          fields: {
            project: {
              key: args.projectKey,
            },
            summary: args.summary,
            description: args.description ? {
              type: 'doc',
              version: 1,
              content: [
                {
                  type: 'paragraph',
                  content: [
                    {
                      type: 'text',
                      text: args.description,
                    },
                  ],
                },
              ],
            } : undefined,
            issuetype: {
              name: args.issueType || 'Task',
            },
          },
        });
        return {
          content: [
            {
              type: 'text',
              text: `Issue created successfully: ${response.data.key}\n${JSON.stringify(response.data, null, 2)}`,
            },
          ],
        };
      }

      case 'jira_update_issue': {
        const jira = createJiraClient();
        const updateFields = {};
        if (args.summary) updateFields.summary = args.summary;
        if (args.description) {
          updateFields.description = {
            type: 'doc',
            version: 1,
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: args.description,
                  },
                ],
              },
            ],
          };
        }
        await jira.put(`/issue/${args.issueKey}`, { fields: updateFields });
        return {
          content: [
            {
              type: 'text',
              text: `Issue ${args.issueKey} updated successfully`,
            },
          ],
        };
      }

      case 'jira_add_comment': {
        const jira = createJiraClient();
        const response = await jira.post(`/issue/${args.issueKey}/comment`, {
          body: {
            type: 'doc',
            version: 1,
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    text: args.comment,
                  },
                ],
              },
            ],
          },
        });
        return {
          content: [
            {
              type: 'text',
              text: `Comment added successfully to ${args.issueKey}\n${JSON.stringify(response.data, null, 2)}`,
            },
          ],
        };
      }

      case 'jira_list_projects': {
        const jira = createJiraClient();
        const response = await jira.get('/project');
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      // Confluence handlers
      case 'confluence_search': {
        const confluence = createConfluenceClient();
        const response = await confluence.get('/content/search', {
          params: {
            cql: args.query,
            limit: args.limit || 25,
          },
        });
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'confluence_get_page': {
        const confluence = createConfluenceClient();
        const response = await confluence.get(`/content/${args.pageId}`, {
          params: {
            expand: args.expand || 'body.storage,version',
          },
        });
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      case 'confluence_create_page': {
        const confluence = createConfluenceClient();
        const response = await confluence.post('/content', {
          type: 'page',
          title: args.title,
          space: {
            key: args.spaceKey,
          },
          body: {
            storage: {
              value: args.content,
              representation: 'storage',
            },
          },
        });
        return {
          content: [
            {
              type: 'text',
              text: `Page created successfully: ${response.data.title}\n${JSON.stringify(response.data, null, 2)}`,
            },
          ],
        };
      }

      case 'confluence_list_spaces': {
        const confluence = createConfluenceClient();
        const response = await confluence.get('/space', {
          params: {
            limit: args.limit || 25,
          },
        });
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(response.data, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage = error.response?.data
      ? JSON.stringify(error.response.data, null, 2)
      : error.message;
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Atlassian MCP server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
