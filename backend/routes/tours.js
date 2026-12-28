const express = require("express");
const Tour = require("../models/Tour");

const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Tour.find());
});

router.get("/:id", async (req, res) => {
  const tour = await Tour.findById(req.params.id);
  if (!tour) return res.status(404).json({ message: "Tur bulunamadı" });
  res.json(tour);
});

module.exports = router;
