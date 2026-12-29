import type { ServerDefinition } from "./types.js";
export declare const requiredTools: string[];
export declare function probeServer(server: ServerDefinition, cwd: string, timeout?: number): Promise<{
    ok: boolean;
    server: {
        version: string;
        name: string;
        websiteUrl?: string | undefined;
        description?: string | undefined;
        icons?: {
            src: string;
            mimeType?: string | undefined;
            sizes?: string[] | undefined;
            theme?: "light" | "dark" | undefined;
        }[] | undefined;
        title?: string | undefined;
    } | undefined;
    tools: string[];
    status: string;
} | {
    ok: boolean;
    message: string;
}>;
