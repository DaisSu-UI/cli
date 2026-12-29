import type { Knowledge } from "./types.js";
export declare const dataHash: (source: string) => string;
export interface VersionIndex {
    latest: string;
    versions: string[];
    digests?: Record<string, string>;
}
export declare function validateVersionIndex(value: any): asserts value is VersionIndex;
export declare function validateKnowledge(value: any, version: string): asserts value is Knowledge;
export declare function readSnapshot(directory: string, index: VersionIndex, version: string): Knowledge;
export declare function checkDataDirectory(directory: string): {
    ok: boolean;
    latest: string;
    versions: {
        version: string;
        components: number;
        hooks: number;
        demos: number;
        deprecated: number;
        source: {
            commit: string | null;
            dirty: boolean;
            digest: string;
        };
        generatedAt: string;
    }[];
};
