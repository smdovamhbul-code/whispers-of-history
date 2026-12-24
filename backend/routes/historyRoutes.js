import express from "express";
import { History } from "../models/History.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Bütün tarixi qeydləri gətir (axtarış və kateqoriya filtri ilə)
router.get("/", async (req, res) => {
  try {
    const { q, category } = req.query;
    const filter = {};

    if (category && ["period", "figure", "event"].includes(category)) {
      filter.category = category;
    }

    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), "i");
      filter.$or = [
        { title: regex },
        { period: regex },
        { summary: regex },
        { content: regex },
      ];
    }

    const items = await History.find(filter).sort({ createdAt: -1 });
    return res.json(items);
  } catch (error) {
    return res.status(500).json({ message: "Məlumatlar yüklənərkən xəta baş verdi", error: error.message });
  }
});

// Tək tarixi qeyd
router.get("/:id", async (req, res) => {
  try {
    const item = await History.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Tarixi qeyd tapılmadı" });
    }
    return res.json(item);
  } catch {
    return res.status(400).json({ message: "Yanlış ID formatı" });
  }
});

// Yeni tarixi qeyd yarat (Yalnız Admin)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { title, category, period, summary, content, imageUrl } = req.body;

    if (!title || !period || !summary || !content) {
      return res.status(400).json({ message: "Başlıq, dövr, xülasə və məzmun mütləqdir" });
    }

    const created = await History.create({
      title,
      category: category || "event",
      period,
      summary,
      content,
      imageUrl: imageUrl || "",
      createdBy: req.user._id,
    });

    return res.status(201).json(created);
  } catch (error) {
    return res.status(500).json({ message: "Qeyd yaradılarkən xəta baş verdi", error: error.message });
  }
});

// Tarixi qeydi yenilə (Yalnız Admin)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const updated = await History.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Tarixi qeyd tapılmadı" });
    }

    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: "Yeniləmə zamanı xəta baş verdi", error: error.message });
  }
});

// Tarixi qeydi sil (Yalnız Admin)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const deleted = await History.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Tarixi qeyd tapılmadı" });
    }

    return res.json({ message: "Tarixi qeyd silindi", id: deleted._id });
  } catch {
    return res.status(400).json({ message: "Silinmə zamanı xəta baş verdi" });
  }
});

export default router;