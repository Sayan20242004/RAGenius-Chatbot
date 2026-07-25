import { Document, Schema, model, Types } from "mongoose";

interface ICitation {
    documentId: Types.ObjectId;
    documentName: string;
    pageNumber: number;
    chunkId: string;
    snippet: string;
}

interface IAttachment {
    documentId?: Types.ObjectId;
    documentName: string;
    cloudinaryUrl: string;
    type: "uploaded" | "generated";
}

export interface IMessage extends Document {

    chatId: Types.ObjectId;
 
    role: "user" | "assistant" | "system";

    content: string;

    citations: ICitation[];

    attachments: IAttachment[];

}

const citationSchema = new Schema<ICitation>(
    {
        documentId: {
            type: Schema.Types.ObjectId,
            ref: "Document",
            required: true
        },

        documentName: {
            type: String,
            required: true
        },

        pageNumber: {
            type: Number,
            required: true
        },

        chunkId: {
            type: String,
            required: true
        },

        snippet: {
            type: String,
            default: ""
        }
    },
    {
        _id: false
    }
);

const attachmentSchema = new Schema<IAttachment>(
    {
        documentId: {
            type: Schema.Types.ObjectId,
            ref: "Document",
            required: false
        },

        documentName: {
            type: String,
            required: true
        },

        cloudinaryUrl: {
            type: String,
            required: true
        },

        type: {
            type: String,
            enum: ["uploaded", "generated"],
            default: "uploaded"
        }
    },
    {
        _id: false
    }
);

const messageSchema = new Schema<IMessage>(
    {
        chatId: {
            type: Schema.Types.ObjectId,
            ref: "Chat",
            required: true
        },

        role: {
            type: String,
            enum: [
                "user",
                "assistant",
                "system"
            ],
            required: true
        },

        content: {
            type: String,
            default: ""
            //required: true
        },

        citations: {
            type: [citationSchema],
            default: []
        },

        attachments: {
            type: [attachmentSchema],
            default: []
        }

    },
    {
        timestamps: true
    }
);

export default model<IMessage>(
    "Message",
    messageSchema
);