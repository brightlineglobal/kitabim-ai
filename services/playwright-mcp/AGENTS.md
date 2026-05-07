# Playwright MCP Service — Agents Guidance

## Overview
This is a Model Context Protocol (MCP) server that provides browser automation capabilities using Playwright. It's designed for automated testing and browser control scenarios.

## Key Features
- Multi-browser support (Chromium, Firefox, WebKit)
- Headless and headed modes
- Screenshot capture
- Element interaction (click, fill)
- Page content retrieval
- Resource cleanup

## Architecture
- **Protocol**: Model Context Protocol (MCP) via stdio
- **Runtime**: Node.js with TypeScript
- **Browser Engine**: Playwright
- **Session Management**: In-memory browser instances with unique IDs

## Service Dependencies
- None (standalone service)

## When to Use This Service

### Do Use For:
- Automated testing workflows
- Browser-based integration tests
- Screenshot generation and monitoring
- Form submission automation
- E2E testing support

### Don't Use For:
- Real-time user sessions (stateless per request)
- Long-running browser instances (memory management concerns)
- Production user interactions (use actual frontend instead)

## Development Notes

### Adding New Browser Tools
1. Update the `tools` array in `src/index.ts`
2. Add handler logic in `handleToolCall()`
3. Update README with tool documentation

### Browser Instance Management
- Each launched browser gets a unique ID
- Store browser references in the `browsers` Map
- Always implement proper cleanup (close_browser)

### Error Handling
- All errors are returned as JSON with `error` field
- Browser not found errors are explicit
- Operations are wrapped in try-catch blocks

## Configuration
The service runs via stdio, making it compatible with MCP clients and VS Code.

## Testing
To test the service locally:

```bash
npm run dev
```

Or build and run:
```bash
npm run build
npm start
```

## File Structure
```
src/
  index.ts          # Main MCP server implementation
package.json        # Dependencies and scripts
tsconfig.json       # TypeScript configuration
README.md           # User documentation
```
