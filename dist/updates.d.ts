export interface UpdateOptions {
    check?: boolean;
    registry?: string;
    tag?: string;
    timeout?: number;
    fetcher?: typeof fetch;
}
export declare function updateStatus(options?: UpdateOptions): Promise<{
    status: string;
    message: string;
    package: string;
    currentVersion: string;
    checked: boolean;
    updateAvailable: boolean;
} | {
    checked: boolean;
    status: string;
    tag: string;
    message: string;
    package: string;
    currentVersion: string;
    updateAvailable: boolean;
} | {
    suggestedCommand?: string | undefined;
    checked: boolean;
    status: string;
    tag: string;
    latestVersion: any;
    updateAvailable: boolean;
    package: string;
    currentVersion: string;
}>;
