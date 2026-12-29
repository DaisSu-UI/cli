import type { ServerDefinition } from "./types.js";
export type Scope = "project" | "user";
export interface ClientAdapter {
    id: string;
    name: string;
    project: string;
    user?: string;
    root: string;
    skill: string;
    instructions: string;
    toml?: boolean;
    opencode?: boolean;
}
export declare const clients: ClientAdapter[];
export declare function selectClients(value: string, scope: Scope): ClientAdapter[];
export declare function clientPath(client: ClientAdapter, cwd: string, home: string, scope: Scope): string;
export declare function parseConfig(source: string, client: ClientAdapter): Record<string, any>;
export declare function serverEntry(source: string | undefined, client: ClientAdapter): unknown;
export declare function encodeServer(client: ClientAdapter, server: ServerDefinition): ServerDefinition | {
    type: string;
    command: string[];
    enabled: boolean;
} | {
    command: string;
    args: string[];
    type: string;
    enabled?: undefined;
};
export declare function decodeServer(client: ClientAdapter, value: any): ServerDefinition | undefined;
export declare function editServer(source: string | undefined, client: ClientAdapter, value: unknown | undefined): string;
export declare function printClient(client: ClientAdapter, server: ServerDefinition): string;
