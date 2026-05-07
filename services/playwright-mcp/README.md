# Playwright MCP Server

A Model Context Protocol (MCP) server that provides browser automation capabilities using Playwright for automated testing.

## Features

- Launch browsers (Chromium, Firefox, WebKit)
- Navigate to URLs
- Click elements
- Fill form fields
- Take screenshots
- Get page content
- Support for headless and headed modes

## Installation

```bash
npm install
```

## Running the Server

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## Tools Available

### launch_browser
Launch a browser instance with optional headless mode.

**Parameters:**
- `browser_type`: "chromium" | "firefox" | "webkit"
- `headless`: boolean (default: true)

**Returns:** `browser_id` for use in subsequent commands

### navigate
Navigate to a URL.

**Parameters:**
- `browser_id`: Browser instance ID
- `url`: URL to navigate to

### click
Click an element on the page.

**Parameters:**
- `browser_id`: Browser instance ID
- `selector`: CSS selector of element to click

### fill
Fill a form field with text.

**Parameters:**
- `browser_id`: Browser instance ID
- `selector`: CSS selector of the input field
- `text`: Text to fill

### screenshot
Take a screenshot of the current page.

**Parameters:**
- `browser_id`: Browser instance ID
- `path`: Optional file path to save screenshot

**Returns:** Path to screenshot file

### get_content
Get the HTML content of the current page.

**Parameters:**
- `browser_id`: Browser instance ID

**Returns:** HTML content of the page

### close_browser
Close a browser instance and free resources.

**Parameters:**
- `browser_id`: Browser instance ID

## Example Usage

```typescript
// Launch browser
const browser = await callTool('launch_browser', {
  browser_type: 'chromium',
  headless: true
});

// Navigate
await callTool('navigate', {
  browser_id: browser.browser_id,
  url: 'http://localhost:3000'
});

// Fill form
await callTool('fill', {
  browser_id: browser.browser_id,
  selector: 'input[type="text"]',
  text: 'hello world'
});

// Click
await callTool('click', {
  browser_id: browser.browser_id,
  selector: 'button'
});

// Screenshot
const screenshot = await callTool('screenshot', {
  browser_id: browser.browser_id
});

// Close
await callTool('close_browser', {
  browser_id: browser.browser_id
});
```

## Configuration

The server runs on stdio by default for use with MCP clients. Set the following environment variables if needed:

- `DEBUG`: Set to enable debug logging

## Architecture

- Uses MCP SDK for protocol communication
- Maintains browser instances in memory
- All operations are asynchronous
- Automatic resource cleanup on browser close
