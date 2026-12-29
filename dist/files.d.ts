export declare const hash: (text: string) => string;
export interface FileChange {
    path: string;
    before: string | undefined;
    after: string | undefined;
    reason: string;
}
export declare function within(root: string, path: string): boolean;
export declare function safePath(path: string, roots: string[]): Promise<void>;
export declare function readText(path: string): Promise<string | undefined>;
export declare function applyChanges(changes: FileChange[], roots: string[]): Promise<void>;
export declare function lockProject(cwd: string, run: () => Promise<unknown>): Promise<unknown>;
