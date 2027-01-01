const express = require("express");
const Reservation = require("../models/Reservation");
const adminMi = require("../middleware/adminMi");
const istekSiniri = require("../middleware/istekSiniri");
const rezervasyonKontrol = require("../middleware/rezervasyonKontrol");
const { bildirimGonder } = require("../services/bildirim");

const router = express.Router();
const sinir = istekSiniri(5, "Çok fazla istek. Biraz sonra tekrar deneyin.");

// Herkese açık: rezervasyon isteği (req.body rezervasyonKontrol'de temizlenir)
router.post("/", sinir, rezervasyonKontrol, async (req, res) => {
  await Reservation.create(req.body);
  bildirimGonder("rezervasyon"); // beklenmez: e-posta hatası müşteriyi etkilemez
  res.json({ success: true });
});

// Buradan sonrası yalnızca admin
router.get("/", adminMi, async (req, res) => {
  res.json(await Reservation.find().sort({ createdAt: -1 }));
});

router.put("/:id", adminMi, async (req, res) => {
  const guncel = await Reservation.findByIdAndUpdate(
    req.params.id,
    { status: req.body?.status },
    { new: true, runValidators: true },
  );
  if (!guncel) return res.status(404).json({ message: "Bulunamadı" });
  res.json(guncel);
});

router.delete("/:id", adminMi, async (req, res) => {
  const silinen = await Reservation.findByIdAndDelete(req.params.id);
  if (!silinen) return res.status(404).json({ message: "Bulunamadı" });
  res.json({ success: true });
});

module.exports = router;
