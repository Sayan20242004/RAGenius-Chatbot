import { Document, Schema, model } from "mongoose";

export interface IRagUser extends Document {
    name: string;
    email: string;
    password: string;
}

const ragUserSchema = new Schema<IRagUser>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default model<IRagUser>("RagUser", ragUserSchema);