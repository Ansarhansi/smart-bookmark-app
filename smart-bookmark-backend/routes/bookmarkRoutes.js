const express = require("express");
const router = express.Router();
const Bookmark = require("../models/Bookmark");

// GET ALL
router.get("/", async (req, res) => {
  try {
    const bookmarks = await Bookmark.find().sort({ createdAt: -1 });
    console.log("📥 Fetching bookmarks:", bookmarks);
    res.status(200).json(bookmarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD
router.post("/", async (req, res) => {
  try {
    const { title, url } = req.body;

    const newBookmark = new Bookmark({ title, url });
    const saved = await newBookmark.save();

    console.log("➕ Added:", saved);

    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const { title, url } = req.body;

    const updated = await Bookmark.findByIdAndUpdate(
      req.params.id,
      { title, url },
      { new: true },
    );

    console.log("✏ Updated:", updated);

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Bookmark.findByIdAndDelete(req.params.id);

    console.log("🗑 Deleted:", deleted);

    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
