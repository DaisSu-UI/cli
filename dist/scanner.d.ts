import type { Knowledge, QueryOptions, Issue } from "./types.js";
export declare function sourceFiles(directory: string): {
    root: string;
    files: string[];
};
export declare function analyzeProject(directory: string, data: Knowledge): {
    dir: string;
    scannedFiles: number;
    imports: string[];
    components: {
        files: string[];
        name: string;
        importFrom: string;
        count: number;
    }[];
    issues: Issue[];
};
export declare function usageProject(directory: string, options?: QueryOptions): {
    version: string;
    versionSource: string;
    warnings: string[];
    dir: string;
    scannedFiles: number;
    imports: string[];
    components: {
        files: string[];
        name: string;
        importFrom: string;
        count: number;
    }[];
};
export declare function lintProject(directory: string, options?: QueryOptions): {
    version: string;
    versionSource: string;
    warnings: string[];
    dir: string;
    scannedFiles: number;
    issues: Issue[];
    errors: number;
    warningsCount: number;
};
export declare function doctorProject(directory: string, options?: QueryOptions): {
    dir: string;
    checks: {
        name: string;
        status: "pass" | "warn" | "fail";
        message: string;
    }[];
    errors: number;
};
