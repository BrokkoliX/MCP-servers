# TaskManager MCP Servers - Demo Guide

## Quick Start for Demos

### Prerequisites

Make sure dependencies are installed:
```bash
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers
npm run install:all
```

---

## 🚀 Starting MCP Servers for Demo

### Option 1: Use the Demo Script (Recommended)

```bash
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers
./start-demo.sh
```

This will:
- ✅ Check if dependencies are installed
- ✅ Start SQLite MCP Server in background
- ✅ Start Snyk MCP Server in background
- ✅ Save PIDs for easy management
- ✅ Create log files for debugging

### Option 2: Manual Start

Start each server individually:

```bash
# Terminal 1 - SQLite Server
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers
npm run start:sqlite

# Terminal 2 - Snyk Server
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers
npm run start:snyk
```

---

## 🛑 Stopping MCP Servers

### Stop all servers:
```bash
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers
./stop-demo.sh
```

### Manual stop:
```bash
# Find and kill processes
ps aux | grep "mcp-.*-server"
kill <PID>
```

---

## 📊 Checking Server Status

```bash
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers
./status-demo.sh
```

This shows:
- Server running status
- Process IDs
- Uptime
- Memory usage
- Log file locations

---

## 📝 Viewing Logs

### Live log monitoring:
```bash
# Both servers
tail -f /tmp/mcp-*.log

# SQLite server only
tail -f /tmp/mcp-sqlite-server.log

# Snyk server only
tail -f /tmp/mcp-snyk-server.log
```

### View recent log entries:
```bash
tail -n 50 /tmp/mcp-sqlite-server.log
```

---

## 🎯 Complete Demo Workflow

### 1. Before Demo - Setup

```bash
# Navigate to MCP servers directory
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers

# Ensure dependencies are installed
npm run install:all

# Start all servers
./start-demo.sh

# Verify they're running
./status-demo.sh
```

### 2. During Demo

The MCP servers run in the background. They are available to:
- Tabnine (via `.tabnine/mcp_servers.json`)
- Claude Desktop (if configured)
- Any other MCP-compatible client

### 3. After Demo - Cleanup

```bash
# Stop all servers
./stop-demo.sh

# (Optional) Clean up log files
rm /tmp/mcp-*.log
```

---

## 🔧 Troubleshooting

### Servers Won't Start

**Check if ports are in use:**
```bash
lsof -i :3000  # Adjust port as needed
```

**Check for existing processes:**
```bash
ps aux | grep node
```

**View error logs:**
```bash
cat /tmp/mcp-sqlite-server.log
cat /tmp/mcp-snyk-server.log
```

### Dependencies Issues

**Reinstall dependencies:**
```bash
npm run clean
npm run install:all
```

### Server Not Responding

**Restart individual server:**
```bash
# Stop
kill $(cat /tmp/mcp-sqlite-server.pid)

# Start
npm run start:sqlite &
```

---

## 📍 Server Locations

MCP servers are configured in:

### Backend
`/Users/robbie/Tab/TabnineTaskDemo/taskmanager-backend/.tabnine/mcp_servers.json`

```json
{
  "mcpServers": {
    "sqlite-taskmanager": {
      "command": "node",
      "args": [
        "/Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers/mcp-sqlite-server/index.js"
      ]
    },
    "snyk-security": {
      "command": "node",
      "args": [
        "/Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers/mcp-snyk-server/index.js"
      ]
    }
  }
}
```

---

## 🎪 Demo Scripts Summary

| Script | Purpose | Usage |
|--------|---------|-------|
| `start-demo.sh` | Start all MCP servers | `./start-demo.sh` |
| `stop-demo.sh` | Stop all MCP servers | `./stop-demo.sh` |
| `status-demo.sh` | Check server status | `./status-demo.sh` |

---

## 💡 Tips for Demos

1. **Start servers before the demo** - Give them time to initialize
2. **Check status** - Run `./status-demo.sh` before presenting
3. **Keep logs accessible** - Have a terminal ready with `tail -f /tmp/mcp-*.log`
4. **Clean restart** - If issues occur, run `./stop-demo.sh && ./start-demo.sh`
5. **Background mode** - Servers run in background, won't interfere with demo

---

## 🚨 Quick Commands Reference

```bash
# Start everything
./start-demo.sh

# Check if running
./status-demo.sh

# View logs
tail -f /tmp/mcp-*.log

# Stop everything
./stop-demo.sh

# Restart (if needed)
./stop-demo.sh && sleep 2 && ./start-demo.sh
```

---

## 📦 Integration with Other Demo Scripts

If you have other demo scripts in the backend, you can integrate:

```bash
# Example: Combined startup script
#!/bin/bash

# Start MCP servers
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-mcp-servers
./start-demo.sh

# Start backend
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-backend
./start-fresh.sh

# Start frontend
cd /Users/robbie/Tab/TabnineTaskDemo/taskmanager-frontend
npm start
```

---

## ✅ Pre-Demo Checklist

- [ ] MCP servers repository is up to date (`git pull`)
- [ ] Dependencies are installed (`npm run install:all`)
- [ ] Servers start successfully (`./start-demo.sh`)
- [ ] Status shows both servers running (`./status-demo.sh`)
- [ ] No errors in logs (`tail /tmp/mcp-*.log`)
- [ ] Backend can connect to MCP servers
- [ ] Environment variables are set (for Snyk)

---

**Ready for your demo!** 🎉
