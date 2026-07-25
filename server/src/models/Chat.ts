import { Document, Schema, model, Types } from "mongoose";

export interface IChat extends Document {
  title: string;

  ownerType: "guest" | "user";

  ownerId: Types.ObjectId;

  activeDocument: Types.ObjectId | null;

  summary: string;
}

const chatSchema = new Schema<IChat>(
  {
    title: {
      type: String,
      default: "New Chat",
    },

    ownerType: {
      type: String,
      enum: ["guest", "user"],
      required: true,
    },

    ownerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },

    activeDocument: {
  type: Schema.Types.ObjectId,
  ref: "Document",
  default: null,
},

    summary: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default model<IChat>("Chat", chatSchema);