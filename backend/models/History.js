import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Başlıq mütləqdir"],
      trim: true,
    },
    category: {
      type: String,
      enum: ["period", "figure", "event"],
      default: "event",
    },
    period: {
      type: String,
      required: [true, "Dövr və ya tarix aralığı mütləqdir"],
      trim: true,
    },
    eventDate: {
      type: String,
      trim: true,
      match: [
        /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/,
        "Tarix MM-DD formatında olmalıdır",
      ],
      default: "",
    },
    summary: {
      type: String,
      required: [true, "Qısa xülasə mütləqdir"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Ətraflı məzmun mütləqdir"],
    },
    imageUrl: {
      type: String,
      default: "",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export const History = mongoose.model("History", historySchema);