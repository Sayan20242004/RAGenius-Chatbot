    import { Types } from "mongoose";

export interface CitationDTO {
  documentId: Types.ObjectId;
  documentName: string;
  pageNumber: number;
  chunkId: string;
  similarity: number;
}

export interface CreateMessageDTO {
  chatId: Types.ObjectId;
  role: "user" | "assistant" | "system";
  content: string;
  citations?: CitationDTO[];
}