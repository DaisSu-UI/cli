import { type Scope } from "./clients.js";
import { type FileChange } from "./files.js";
import type { ServerDefinition } from "./types.js";
export interface AgentOptions {
    client: string;
    scope?: Scope;
    cwd?: string;
    home?: string;
    with?: string;
    runner?: "local" | "npx" | "global";
    pin?: boolean | string;
    env?: NodeJS.ProcessEnv;
    platform?: NodeJS.Platform;
    registration?: boolean;
    dryRun?: boolean;
    yes?: boolean;
    timeout?: number;
}
export declare function serverDefinition(cwd: string, options: AgentOptions): ServerDefinition;
export declare function clientList(): {
    skill: string;
    instructions: string;
    userConfig?: string | undefined;
    id: string;
    name: string;
    scopes: string[];
    projectConfig: string;
}[];
export declare function detectedClientList(options?: {
    cwd?: string;
    home?: string;
    env?: NodeJS.ProcessEnv;
    platform?: NodeJS.Platform;
    scope?: Scope;
}): Promise<{
    cwd: string;
    clients: {
        id: string;
        name: string;
        installed?: boolean | undefined;
        active?: boolean | undefined;
        executable?: string;
        scopeSupported?: boolean | undefined;
        evidence?: {
            kind: "environment" | "executable" | "config";
            value: string;
        }[] | undefined;
        skill: string;
        instructions: string;
        userConfig?: string | undefined;
        scopes: string[];
        projectConfig: string;
    }[];
}>;
export declare function onboardingPlan(operation: "init" | "remove", options: AgentOptions, onlyMcp?: boolean): Promise<{
    operation: "init" | "remove";
    cwd: string;
    scope: Scope;
    clients: string[];
    changes: FileChange[];
    warnings: string[];
    roots: string[];
}>;
export declare function applyOnboarding(operation: "init" | "remove", options: AgentOptions, onlyMcp?: boolean): Promise<unknown>;
export declare function onboardingStatus(options: AgentOptions, onlyMcp?: boolean): Promise<{
    cwd: string;
    scope: Scope;
    clients: {
        client: string;
        name: string;
        entries: {
            kind: string;
            path: string;
            configured: boolean;
            managed: boolean;
            problems: string[];
            matches: boolean;
        }[];
    }[];
}>;
export declare function onboardingDoctor(options: AgentOptions, onlyMcp?: boolean): Promise<{
    cwd: string;
    scope: Scope;
    clients: {
        registration: import("./registration.js").Registration;
        nextStep: string;
        handshake?: any;
        ok: boolean;
        serverReady: boolean;
        configurationProblems: string[];
        readiness: string;
        client: string;
        name: string;
        entries: {
            kind: string;
            path: string;
            configured: boolean;
            managed: boolean;
            problems: string[];
            matches: boolean;
        }[];
    }[];
    errors: number;
    pending: number;
}>;
export declare function onboardingPrint(options: AgentOptions): Promise<{
    scope: Scope;
    clients: {
        client: string;
        path: string;
        config: string;
    }[];
}>;
