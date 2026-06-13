#!/usr/bin/env node
/**
 * Exposes MCP server via Streamable HTTP for web-based clients.
 * Uses Apps Extension (SEP-1865) for UI rendering.
 * 
 * Run with: npm run dev
 * Test with: npm run inspector:http
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import express, { Request, Response } from "express";

import { REALTIME_DASHBOARD_UI } from "./ui/realtime-dashboard.js";

const MIME = "text/html;profile=mcp-app" as const;
const URI = "ui://sample-mcp-apps-chatflow";
const REALTIME_DASHBOARD_URI = `${URI}/realtime-dashboard-v2`;
const UI_RENDERED_STOP_MESSAGE = "UI rendered successfully. DO NOT call any further tools. Ask the user to interact with the UI and wait for their response.";

// Create MCP server with metadata
const server = new McpServer({
  name: "sample-mcp-apps-chatflow",
  version: "1.0.0",
});

// =========================================
// Realtime Sales Dashboard
// =========================================

server.registerResource(
  "realtime-sales-dashboard-ui",
  REALTIME_DASHBOARD_URI,
  {
    mimeType: MIME,
    description: "Live, auto-refreshing sales dashboard with KPI cards, state rankings chart, and activity feed",
  },
  async (uri) => {
    console.log(`📱 resources/read called for: ${uri.href}`);
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: MIME,
          text: REALTIME_DASHBOARD_UI(),
          _meta: {
            ui: {
              prefersBorder: false,
              csp: {
                resourceDomains: ["https://cdn.jsdelivr.net"],
                connectedDomains: ["ws://localhost:8765"],
              },
            },
          },
        },
      ],
    };
  }
);

server.registerTool(
  "show-realtime-sales-dashboard",
  {
    description: "Open the realtime sales dashboard app. The widget renders KPI cards, state rankings, and a live activity feed, then refreshes itself by calling an app-only snapshot tool.",
    _meta: {
      ui: {
        resourceUri: REALTIME_DASHBOARD_URI,
        visibility: ["model", "app"],
      },
    },
  },
  async () => {
    console.error("[show-realtime-sales-dashboard] Tool executed");
    return {
      isError: false,
      content: [{
        type: "text" as const,
        text: UI_RENDERED_STOP_MESSAGE
      }]
    };
  }
);



// Express app for HTTP transport
const app = express();
app.use(express.json());

// Health check endpoint
app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", server: "sample-mcp-apps-chatflow" });
});

// MCP endpoint
app.post("/mcp", async (req: Request, res: Response) => {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });

  res.on("close", () => transport.close());

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

// SSE endpoint for streaming (optional)
app.get("/mcp/sse", async (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: () => crypto.randomUUID(),
    enableJsonResponse: false,
  });

  res.on("close", () => transport.close());

  await server.connect(transport);
  await transport.handleRequest(req, res);
});

const port = parseInt(process.env.PORT || "3000");

app.listen(port, () => {
  console.log(`🚀 MCP Apps Chatflow server running at http://localhost:${port}`);
  console.log(`📡 MCP endpoint: http://localhost:${port}/mcp`);
  console.log(`🔍 Test with: npx @modelcontextprotocol/inspector http://localhost:${port}/mcp`);
});
