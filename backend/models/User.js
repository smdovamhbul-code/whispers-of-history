import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Ad və soyad mütləqdir"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email mütləqdir"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Şifrə mütləqdir"],
      minlength: [6, "Şifrə ən azı 6 simvol olmalıdır"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);