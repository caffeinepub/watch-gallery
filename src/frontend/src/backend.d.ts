import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Watch {
    id: bigint;
    name: string;
    description: string;
    brand: string;
    image: ExternalBlob;
    price: number;
}
export interface backendInterface {
    addWatch(brand: string, name: string, description: string, price: number, image: ExternalBlob): Promise<void>;
    getAllWatches(): Promise<Array<Watch>>;
    getWatch(id: bigint): Promise<Watch>;
    getWatchesByBrand(brand: string): Promise<Array<Watch>>;
}
