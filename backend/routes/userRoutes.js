import express from "express";
import { User } from "../models/User.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Bütün istifadəçiləri gətir (Yalnız Admin)
router.get("/", protect, adminOnly, async (_req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({
      message: "İstifadəçilər yüklənərkən xəta baş verdi",
      error: error.message,
    });
  }
});

// İstifadəçi rolunu dəyiş (Yalnız Admin)
router.patch("/:id/role", protect, adminOnly, async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Yanlış rol" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "İstifadəçi tapılmadı" });
    }

    return res.json(updatedUser);
  } catch {
    return res.status(400).json({ message: "Rol yenilənərkən xəta baş verdi" });
  }
});

// İstifadəçini sil (Yalnız Admin)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({
        message: "Öz hesabınızı silə bilməzsiniz",
      });
    }

    const userToDelete = await User.findById(req.params.id);

    if (!userToDelete) {
      return res.status(404).json({ message: "İstifadəçi tapılmadı" });
    }

    if (userToDelete.role === "admin") {
      return res.status(403).json({
        message: "Admin hesablarını silmək mümkün deyil",
      });
    }

    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: "İstifadəçi tapılmadı" });
    }

    return res.json({ message: "İstifadəçi uğurla silindi" });
  } catch {
    return res
      .status(400)
      .json({ message: "İstifadəçi silinərkən xəta baş verdi" });
  }
});

export default router;
