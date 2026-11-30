const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json({ sukses: true, total: items.length, data: items });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const itemBaru = await Item.create(req.body);
    res.status(201).json({ sukses: true, data: itemBaru });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const itemUpdate = await Item.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!itemUpdate) {
      return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
    }
    res.json({ sukses: true, data: itemUpdate });
  } catch (err) {
    res.status(400).json({ sukses: false, pesan: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const itemHapus = await Item.findByIdAndDelete(req.params.id);
    if (!itemHapus) {
      return res.status(404).json({ sukses: false, pesan: "Item tidak ditemukan" });
    }
    res.json({ sukses: true, pesan: "Item berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ sukses: false, pesan: err.message });
  }
});

module.exports = router;
