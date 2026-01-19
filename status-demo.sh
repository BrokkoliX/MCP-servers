#!/bin/bash

# TaskManager MCP Servers - Status Check Script
# This script checks the status of all MCP servers

echo "📊 TaskManager MCP Servers Status"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check server status
check_server() {
    local name=$1
    local pid_file=$2
    local log_file=$3
    
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "🔍 $name"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    
    if [ -f "$pid_file" ]; then
        PID=$(cat "$pid_file")
        if ps -p $PID > /dev/null 2>&1; then
            echo -e "Status:   ${GREEN}✅ Running${NC}"
            echo "PID:      $PID"
            echo "Uptime:   $(ps -o etime= -p $PID | xargs)"
            echo "Memory:   $(ps -o rss= -p $PID | xargs) KB"
            
            if [ -f "$log_file" ]; then
                echo "Log:      $log_file"
                echo "Log size: $(du -h "$log_file" | cut -f1)"
            fi
        else
            echo -e "Status:   ${RED}❌ Stopped${NC} (stale PID file)"
            echo "Note:     Server was running but is now stopped"
        fi
    else
        echo -e "Status:   ${RED}❌ Not Running${NC}"
        echo "Note:     No PID file found"
    fi
    echo ""
}

# Check SQLite server
check_server "SQLite MCP Server" "/tmp/mcp-sqlite-server.pid" "/tmp/mcp-sqlite-server.log"

# Check Snyk server
check_server "Snyk MCP Server" "/tmp/mcp-snyk-server.pid" "/tmp/mcp-snyk-server.log"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Commands:"
echo "  Start:  ./start-demo.sh"
echo "  Stop:   ./stop-demo.sh"
echo "  Logs:   tail -f /tmp/mcp-*.log"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
