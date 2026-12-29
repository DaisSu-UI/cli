import { type ClientAdapter, type Scope } from "./clients.js";
export interface DetectionContext {
    cwd: string;
    home: string;
    env?: NodeJS.ProcessEnv;
    platform?: NodeJS.Platform;
}
export interface ClientDetection {
    id: string;
    name: string;
    installed: boolean;
    active: boolean;
    executable?: string;
    scopeSupported: boolean;
    evidence: {
        kind: "environment" | "executable" | "config";
        value: string;
    }[];
}
export declare function findClientExecutable(names: string[], context: DetectionContext): Promise<string | undefined>;
export declare function detectClients(context: DetectionContext, scope?: Scope): Promise<ClientDetection[]>;
export declare function resolveClients(value: string, scope: Scope, context: DetectionContext): Promise<ClientAdapter[]>;
