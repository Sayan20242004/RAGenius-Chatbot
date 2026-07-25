export interface Attachment {
    documentId: string;
    documentName: string;
    cloudinaryUrl: string;
}

export interface Citation {
    documentId: string;
    documentName: string;
    pageNumber: number;
    snippet: string;
    chunkId: string;
    chunkIndex: number;
}

export interface Message {

    _id: string;

    role: "user" | "assistant" | "system";

    content: string;

    attachments: Attachment[];

    citations: Citation[];

    createdAt: string;
}