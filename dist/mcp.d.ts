import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { QueryOptions } from "./types.js";
export declare function createMcpServer(options?: QueryOptions): Promise<McpServer>;
export declare function serveMcp(options?: QueryOptions): Promise<McpServer>;
