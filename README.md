# TaskManager MCP Servers

Model Context Protocol (MCP) servers for the TaskManager application ecosystem.

## Overview

This repository contains MCP servers that provide enhanced functionality for the TaskManager project:

- **mcp-sqlite-server**: SQLite database interaction server for TaskManager
- **mcp-snyk-server**: Snyk security scanning integration server
- **mcp-atlassian-server**: Atlassian products integration (Jira & Confluence)

## Structure

```
taskmanager-mcp-servers/
├── mcp-sqlite-server/       # SQLite MCP server
│   ├── index.js
│   ├── package.json
│   └── README.md
├── mcp-snyk-server/          # Snyk security MCP server
│   ├── index.js
│   ├── package.json
│   └── README.md
├── mcp-atlassian-server/     # Atlassian integration MCP server
│   ├── index.js
│   ├── package.json
│   └── README.md
├── package.json              # Workspace configuration
└── README.md                 # This file
```

## Quick Start

### Installation

```bash
# Install all dependencies
npm run install:all
```

### Running Servers

```bash
# Start SQLite server
npm run start:sqlite

# Start Snyk server
npm run start:snyk

# Start Atlassian server
npm run start:atlassian
```

## Individual Server Documentation

Each MCP server has its own detailed documentation:

- [SQLite Server Documentation](./mcp-sqlite-server/README.md)
- [Snyk Server Documentation](./mcp-snyk-server/README.md)
- [Atlassian Server Documentation](./mcp-atlassian-server/README.md)

## Configuration

### For Tabnine

Add to your `.tabnine/mcp_servers.json`:

```json
{
  "mcpServers": {
    "sqlite-taskmanager": {
      "command": "node",
      "args": [
        "/path/to/taskmanager-mcp-servers/mcp-sqlite-server/index.js"
      ],
      "env": {}
    },
    "snyk-security": {
      "command": "node",
      "args": [
        "/path/to/taskmanager-mcp-servers/mcp-snyk-server/index.js"
      ],
      "env": {
        "SNYK_TOKEN": "your-snyk-token",
        "PROJECT_PATH": "/path/to/your/project"
      }
    },
    "atlassian": {
      "command": "node",
      "args": [
        "/path/to/taskmanager-mcp-servers/mcp-atlassian-server/index.js"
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

Add to your Claude Desktop configuration:

```json
{
  "mcpServers": {
    "sqlite-taskmanager": {
      "command": "node",
      "args": [
        "/path/to/taskmanager-mcp-servers/mcp-sqlite-server/index.js"
      ]
    }
  }
}
```

## Related Projects

- [TaskManager Backend](https://github.com/BrokkoliX/taskmanager-backend)
- [TaskManager Frontend](https://github.com/BrokkoliX/taskmanager-frontend)

## License

MIT

## Contributing

Pull requests are welcome! Please ensure:
1. Code follows existing style
2. Tests pass (where applicable)
3. Documentation is updated

## Support

For issues or questions, please open an issue in this repository.
