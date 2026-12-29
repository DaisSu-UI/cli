import type { ClientAdapter } from "./clients.js";
import { type DetectionContext } from "./detection.js";
import type { ServerDefinition } from "./types.js";
export interface Registration {
    status: "registered" | "pending" | "failed" | "unknown" | "unsupported";
    verified: boolean;
    message: string;
    checkedBy?: string;
    sessionVerified: false;
}
export declare function inspectToolFilters(value: any): string[];
export declare function inspectOpenCodeFilters(config: any): string[];
export declare function verifyClientRegistration(client: ClientAdapter, expected: ServerDefinition, context: DetectionContext, timeout?: number): Promise<Registration>;
