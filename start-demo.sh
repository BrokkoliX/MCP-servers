#!/bin/bash

# TaskManager MCP Servers - Demo Startup Script
# This script starts all MCP servers needed for demos

set -e

echo "🚀 Starting TaskManager MCP Servers for Demo..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Check if node_modules exist
if [ ! -d "$SCRIPT_DIR/mcp-sqlite-server/node_modules" ]; then
    echo -e "${YELLOW}⚠️  Dependencies not installed. Installing now...${NC}"
    npm run install:all
    echo ""
fi

echo -e "${BLUE}📊 Starting SQLite MCP Server...${NC}"
echo "   Path: $SCRIPT_DIR/mcp-sqlite-server"
echo "   PID will be saved to: /tmp/mcp-sqlite-server.pid"
echo ""

# Start SQLite server in background
node "$SCRIPT_DIR/mcp-sqlite-server/index.js" > /tmp/mcp-sqlite-server.log 2>&1 &
SQLITE_PID=$!
echo $SQLITE_PID > /tmp/mcp-sqlite-server.pid

echo -e "${GREEN}✅ SQLite MCP Server started (PID: $SQLITE_PID)${NC}"
echo "   Log file: /tmp/mcp-sqlite-server.log"
echo ""

echo -e "${BLUE}🔒 Starting Snyk MCP Server...${NC}"
echo "   Path: $SCRIPT_DIR/mcp-snyk-server"
echo "   PID will be saved to: /tmp/mcp-snyk-server.pid"
echo ""

# Start Snyk server in background
node "$SCRIPT_DIR/mcp-snyk-server/index.js" > /tmp/mcp-snyk-server.log 2>&1 &
SNYK_PID=$!
echo $SNYK_PID > /tmp/mcp-snyk-server.pid

echo -e "${GREEN}✅ Snyk MCP Server started (PID: $SNYK_PID)${NC}"
echo "   Log file: /tmp/mcp-snyk-server.log"
echo ""

echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}🎉 All MCP Servers are running!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo "Server Status:"
echo "  • SQLite Server: Running (PID: $SQLITE_PID)"
echo "  • Snyk Server:   Running (PID: $SNYK_PID)"
echo ""
echo "To stop servers, run:"
echo "  ./stop-demo.sh"
echo ""
echo "To view logs:"
echo "  tail -f /tmp/mcp-sqlite-server.log"
echo "  tail -f /tmp/mcp-snyk-server.log"
echo ""
