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