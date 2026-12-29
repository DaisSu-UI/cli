import type { Component, Knowledge, QueryOptions, ResolvedKnowledge } from "./types.js";
export declare const packageRoot: string;
export declare const cliPackage: {
    name: string;
    version: string;
};
import { type VersionIndex } from "./data-validation.js";
export declare const knowledgeDirectory: string;
export declare function availableVersions(): VersionIndex;
export declare function findProjectPackage(cwd: string): {
    path: string;
    data: Record<string, any>;
} | undefined;
export declare const libraryPackageNames: readonly ["@daisu-ui/ui", "daisu-ui"];
export declare function detectLibraryVersion(cwd: string): {
    version?: string;
    source: string;
};
export declare function loadKnowledge(options?: QueryOptions): ResolvedKnowledge;
export declare function findComponent(query: string, data: Knowledge): Component;
export declare function componentSummary(component: Component): {
    name: string;
    id: string;
    label: string;
    category: string;
    categoryId: string;
    kind: "component" | "hook" | "utility";
    description: string;
    importFrom: string;
};
export declare function listComponents(data: Knowledge, keyword?: string): {
    name: string;
    id: string;
    label: string;
    category: string;
    categoryId: string;
    kind: "component" | "hook" | "utility";
    description: string;
    importFrom: string;
}[];
/** Search each source document once, including aliases sharing a component page. */
export declare function searchDocuments(data: Knowledge, query: string, limit?: number): {
    id: string;
    title: string;
    components: string[];
    excerpt: string;
}[];
export declare function queryKnowledge(command: string, args?: string[], options?: QueryOptions): any;
