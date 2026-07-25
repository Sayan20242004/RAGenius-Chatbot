export interface UploadedDocument {

    id: string;

    name: string;

    extension: string;

    uploadedAt: Date;

    summary?: string;

    keywords?: string[];

    entities?: string[];

    topics?: string[];

    aliases?: string[];

}

export interface DocumentMatch {

    document: UploadedDocument;

    score: number;

    reason: string;

}

export interface ResolvedDocuments {

    sourceDocuments: UploadedDocument[];

    targetDocuments: UploadedDocument[];

    operation?: string;

    section?: string;

    confidence: number;

}