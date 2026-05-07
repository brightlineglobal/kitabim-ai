import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  TextContent,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { chromium, firefox, webkit } from "playwright";

interface PlaywrightBrowser {
  type: "chromium" | "firefox" | "webkit";
  instance: any;
  context: any;
  page: any;
}

const browsers: Map<string, PlaywrightBrowser> = new Map();

const tools: Tool[] = [
  {
    name: "launch_browser",
    description: "Launch a browser instance (chromium, firefox, or webkit)",
    inputSchema: {
      type: "object",
      properties: {
        browser_type: {
          type: "string",
          enum: ["chromium", "firefox", "webkit"],
          description: "Type of browser to launch",
        },
        headless: {
          type: "boolean",
          description: "Run in headless mode (default: true)",
          default: true,
        },
      },
      required: ["browser_type"],
    },
  },
  {
    name: "navigate",
    description: "Navigate to a URL",
    inputSchema: {
      type: "object",
      properties: {
        browser_id: {
          type: "string",
          description: "Browser instance ID",
        },
        url: {
          type: "string",
          description: "URL to navigate to",
        },
      },
      required: ["browser_id", "url"],
    },
  },
  {
    name: "click",
    description: "Click an element on the page",
    inputSchema: {
      type: "object",
      properties: {
        browser_id: {
          type: "string",
          description: "Browser instance ID",
        },
        selector: {
          type: "string",
          description: "CSS selector of element to click",
        },
      },
      required: ["browser_id", "selector"],
    },
  },
  {
    name: "fill",
    description: "Fill a form field with text",
    inputSchema: {
      type: "object",
      properties: {
        browser_id: {
          type: "string",
          description: "Browser instance ID",
        },
        selector: {
          type: "string",
          description: "CSS selector of the input field",
        },
        text: {
          type: "string",
          description: "Text to fill",
        },
      },
      required: ["browser_id", "selector", "text"],
    },
  },
  {
    name: "screenshot",
    description: "Take a screenshot of the current page",
    inputSchema: {
      type: "object",
      properties: {
        browser_id: {
          type: "string",
          description: "Browser instance ID",
        },
        path: {
          type: "string",
          description: "Optional file path to save screenshot",
        },
      },
      required: ["browser_id"],
    },
  },
  {
    name: "close_browser",
    description: "Close a browser instance",
    inputSchema: {
      type: "object",
      properties: {
        browser_id: {
          type: "string",
          description: "Browser instance ID",
        },
      },
      required: ["browser_id"],
    },
  },
  {
    name: "get_content",
    description: "Get the HTML content of the current page",
    inputSchema: {
      type: "object",
      properties: {
        browser_id: {
          type: "string",
          description: "Browser instance ID",
        },
      },
      required: ["browser_id"],
    },
  },
];

async function handleToolCall(
  toolName: string,
  toolInput: Record<string, unknown>
): Promise<string> {
  try {
    switch (toolName) {
      case "launch_browser": {
        const browserType = toolInput.browser_type as string;
        const headless = (toolInput.headless ?? true) as boolean;
        const browserId = `${browserType}-${Date.now()}`;

        let browserInstance;
        if (browserType === "chromium") {
          browserInstance = await chromium.launch({ headless });
        } else if (browserType === "firefox") {
          browserInstance = await firefox.launch({ headless });
        } else {
          browserInstance = await webkit.launch({ headless });
        }

        const context = await browserInstance.newContext();
        const page = await context.newPage();

        browsers.set(browserId, {
          type: browserType as "chromium" | "firefox" | "webkit",
          instance: browserInstance,
          context,
          page,
        });

        return JSON.stringify({ success: true, browser_id: browserId });
      }

      case "navigate": {
        const browserId = toolInput.browser_id as string;
        const url = toolInput.url as string;
        const browser = browsers.get(browserId);

        if (!browser) {
          return JSON.stringify({ error: "Browser not found" });
        }

        await browser.page.goto(url);
        return JSON.stringify({ success: true, url });
      }

      case "click": {
        const browserId = toolInput.browser_id as string;
        const selector = toolInput.selector as string;
        const browser = browsers.get(browserId);

        if (!browser) {
          return JSON.stringify({ error: "Browser not found" });
        }

        await browser.page.click(selector);
        return JSON.stringify({ success: true });
      }

      case "fill": {
        const browserId = toolInput.browser_id as string;
        const selector = toolInput.selector as string;
        const text = toolInput.text as string;
        const browser = browsers.get(browserId);

        if (!browser) {
          return JSON.stringify({ error: "Browser not found" });
        }

        await browser.page.fill(selector, text);
        return JSON.stringify({ success: true });
      }

      case "screenshot": {
        const browserId = toolInput.browser_id as string;
        const path = toolInput.path as string | undefined;
        const browser = browsers.get(browserId);

        if (!browser) {
          return JSON.stringify({ error: "Browser not found" });
        }

        const screenshotPath = path || `/tmp/screenshot-${Date.now()}.png`;
        await browser.page.screenshot({ path: screenshotPath });
        return JSON.stringify({ success: true, path: screenshotPath });
      }

      case "close_browser": {
        const browserId = toolInput.browser_id as string;
        const browser = browsers.get(browserId);

        if (!browser) {
          return JSON.stringify({ error: "Browser not found" });
        }

        await browser.instance.close();
        browsers.delete(browserId);
        return JSON.stringify({ success: true });
      }

      case "get_content": {
        const browserId = toolInput.browser_id as string;
        const browser = browsers.get(browserId);

        if (!browser) {
          return JSON.stringify({ error: "Browser not found" });
        }

        const content = await browser.page.content();
        return JSON.stringify({ success: true, content });
      }

      default:
        return JSON.stringify({ error: "Unknown tool" });
    }
  } catch (error) {
    return JSON.stringify({ error: String(error) });
  }
}

async function main() {
  const server = new Server(
    {
      name: "playwright-mcp",
      version: "1.0.0",
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools };
  });

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const toolInput = request.params.arguments as Record<string, unknown>;
    const result = await handleToolCall(request.params.name, toolInput);

    return {
      content: [
        {
          type: "text",
          text: result,
        } as TextContent,
      ],
    };
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Playwright MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
