// Asistan uç noktaları: yalnızca isteği alır, işi servislere verir
const express = require("express");
const ChatLog = require("../models/ChatLog");
const Iletisim = require("../models/Iletisim");
const adminMi = require("../middleware/adminMi");
const istekSiniri = require("../middleware/istekSiniri");
const soruKaydet = require("../middleware/soruKaydet");
const { bildirimGonder } = require("../services/bildirim");
const { turlariGetir, listeCevabi, modeleSor } = require("../services/asistan");
const { kuralCevabi, listeIstiyorMu, modelCevabi, iletisimBilgisi } = require("../services/chatKurallari");

const router = express.Router();
// Sorular ve iletişim formu aynı sınırı paylaşır
const sinir = istekSiniri(20, "Çok fazla soru. Biraz sonra tekrar deneyin.");

router.post("/", sinir, soruKaydet, async (req, res) => {
  const soru = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const lng = ["tr", "no", "en"].includes(req.body?.lng) ? req.body.lng : "tr";
  if (!soru || soru.length > 500) return res.status(400).json({ message: "Soru boş veya çok uzun" });

  const hazir = kuralCevabi(soru, lng);
  if (hazir) return res.json(hazir);

  try {
    const turlar = await turlariGetir(lng);
    if (listeIstiyorMu(soru)) return res.json(listeCevabi(turlar, lng));

    const ham = await modeleSor({ soru, lng, gecmis: req.body.gecmis, turlar });
    res.json(modelCevabi(ham, lng));
  } catch (err) {
    console.error("CHAT ERROR:", err);
    res.status(503).json({ message: "Asistan şu anda cevap veremiyor." });
  }
});

// "Cevabı e-posta ile iste" formu: yalnızca açık onayla kaydedilir
router.post("/iletisim", sinir, async (req, res) => {
  const bilgi = iletisimBilgisi(req.body);
  if (!bilgi) return res.status(400).json({ message: "Bilgiler eksik veya hatalı" });
  await Iletisim.create(bilgi);
  bildirimGonder("soru", bilgi);
  res.json({ success: true });
});

// Buradan sonrası yalnızca admin
router.get("/kayitlar", adminMi, async (req, res) => {
  res.json(await ChatLog.find().sort({ createdAt: -1 }).limit(200));
});

router.get("/iletisim", adminMi, async (req, res) => {
  res.json(await Iletisim.find().sort({ createdAt: -1 }));
});

router.delete("/iletisim/:id", adminMi, async (req, res) => {
  const silinen = await Iletisim.findByIdAndDelete(req.params.id);
  if (!silinen) return res.status(404).json({ message: "Bulunamadı" });
  res.json({ success: true });
});

module.exports = router;
