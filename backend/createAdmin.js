import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { User } from "./models/User.js";

dotenv.config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "admin@whispers.com";
    const password = process.env.ADMIN_PASSWORD;

    if (!password || password.length < 8) {
      throw new Error("ADMIN_PASSWORD ən azı 8 simvol olmalıdır");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Bu email ilə hesab artıq mövcuddur.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name: "Administrator",
      email,
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin hesabı uğurla yaradıldı!");
  } catch (error) {
    console.error("Xəta:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();