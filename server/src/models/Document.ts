import { Document, Schema, model, Types } from "mongoose";

export interface IDocument extends Document {

    chatId: Types.ObjectId;

    originalName: string;

    storedName: string;

    mimeType: string;

    size: number;

    cloudinaryUrl?: string;

    cloudinaryPublicId?: string;

    pageCount: number;

    chunkCount: number;

    status: "processing" | "ready" | "failed";

    uploadedBy: "user" | "assistant";

    documentType: string;

    summary: string;

    keywords: string[];

}

const documentSchema = new Schema<IDocument>(
    {

        chatId: {
            type: Schema.Types.ObjectId,
            ref: "Chat",
            required: true,
        },

        originalName: {
            type: String,
            required: true,
        },

        storedName: {
            type: String,
            required: true,
        },

        mimeType: {
            type: String,
            required: true,
        },

        size: {
            type: Number,
            required: true,
        },

        cloudinaryUrl: {
            type: String
        },

        cloudinaryPublicId: {
            type: String
        },

        pageCount: {
            type: Number,
            default: 0,
        },

        chunkCount: {
            type: Number,
            default: 0,
        },

        status: {
            type: String,
            enum: ["processing", "ready", "failed"],
            default: "processing",
        },

        uploadedBy: {
            type: String,
            enum: ["user", "assistant"],
            required: true,
        },

        documentType: {
            type: String,
            default: "pdf",
        },

        summary: {
            type: String,
            default: "",
        },

        keywords: {
            type: [String],
            default: [],
        },

    },
    {
        timestamps: true,
    }
);

export default model<IDocument>("Document", documentSchema);