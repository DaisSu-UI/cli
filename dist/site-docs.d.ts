export declare function renderSiteDocs(): Promise<Record<string, string>>;
export declare function exportSiteDocs(uiDir: string, check?: boolean): Promise<{
    ok: boolean;
    check: boolean;
    generator: {
        package: string;
        version: string;
    };
    changedFiles: string[];
    message: string;
}>;
