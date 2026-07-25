import mongoose, { Schema } from "mongoose";

const guestSchema = new Schema(
  {
    guestId: {
      type: String,
      required: true,
      unique: true,
    },

    deviceName: {
      type: String,
      default: "Unknown",
    },

    migrated: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Guest", guestSchema);