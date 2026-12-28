const express = require("express");
const Tour = require("../models/Tour");

const router = express.Router();
const URL_ = process.env.OLLAMA_URL || "http://localhost:11434";
const MODEL = process.env.OLLAMA_MODEL || "qwen3.5:4b";

// Aynı adresten 10 dakikada en fazla 20 soru
const kayitlar = new Map();
function sinir(req, res, next) {
  const simdi = Date.now();
  const yakin = (kayitlar.get(req.ip) || []).filter((t) => simdi - t < 10 * 60 * 1000);
  if (yakin.length >= 20) return res.status(429).json({ message: "Çok fazla soru. Biraz sonra tekrar deneyin." });
  kayitlar.set(req.ip, [...yakin, simdi]);
  next();
}

const { SABIT, gizle, kuralCevabi, listeIstiyorMu, modelCevabi } = require("../services/chatKurallari");

// E-posta ve telefon numaralarını gizleyip soruyu kaydeder
const ChatLog = require("../models/ChatLog");
const adminMi = require("../middleware/adminMi");

function kaydet(req, res, next) {
  const asil = res.json.bind(res);
  res.json = (veri) => {
    const soru = typeof req.body?.message === "string" ? req.body.message.trim().slice(0, 500) : "";
    if (soru && (veri.answer || res.statusCode === 503)) {
      const no = /^[a-z0-9]{4,12}$/.test(req.body.konusma) ? req.body.konusma : undefined;
      ChatLog.create({ konusma: no, soru: gizle(soru), cevap: veri.answer || "(cevap verilemedi)", lng: req.body.lng })
        .catch((err) => console.error("KAYIT ERROR:", err));
    }
    return asil(veri);
  };
  next();
}

router.get("/kayitlar", adminMi, async (req, res) => {
  try {
    res.json(await ChatLog.find().sort({ createdAt: -1 }).limit(200));
  } catch (err) {
    console.error("KAYIT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// "Size dönelim mi?" formu: yalnızca açık onayla kaydedilir
const Iletisim = require("../models/Iletisim");

router.post("/iletisim", sinir, async (req, res) => {
  const { konusma, lng, onay } = req.body || {};
  const ad = typeof req.body?.ad === "string" ? req.body.ad.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  if (onay !== true || !ad || ad.length > 100 || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[a-z0-9]{4,12}$/.test(konusma)) {
    return res.status(400).json({ message: "Bilgiler eksik veya hatalı" });
  }
  try {
    const soru = typeof req.body.soru === "string" ? gizle(req.body.soru.trim().slice(0, 500)) : "";
    await Iletisim.create({ konusma, ad, email, soru, lng });
    res.json({ success: true });
  } catch (err) {
    console.error("ILETISIM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/iletisim", adminMi, async (req, res) => {
  try {
    res.json(await Iletisim.find().sort({ createdAt: -1 }));
  } catch (err) {
    console.error("ILETISIM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/iletisim/:id", adminMi, async (req, res) => {
  try {
    const silinen = await Iletisim.findByIdAndDelete(req.params.id);
    if (!silinen) return res.status(404).json({ message: "Bulunamadı" });
    res.json({ success: true });
  } catch (err) {
    console.error("ILETISIM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Aynı konuşmadaki son 6 mesaj, "peki fiyatı?" gibi sorular için
const gecmisi = (liste) =>
  (Array.isArray(liste) ? liste.slice(-6) : [])
    .filter((x) => x && typeof x.metin === "string")
    .map((x) => ({ role: x.kim === "asistan" ? "assistant" : "user", content: x.metin.slice(0, 500) }));

router.post("/", sinir, kaydet, async (req, res) => {
  const soru = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const lng = ["tr", "no", "en"].includes(req.body?.lng) ? req.body.lng : "tr";
  if (!soru || soru.length > 500) return res.status(400).json({ message: "Soru boş veya çok uzun" });

  const hazir = kuralCevabi(soru, lng);
  if (hazir) return res.json(hazir);

  try {
    // Sitedeki kuralın aynısı: tr sayfası TR_TO_NO, diğerleri NO_TO_TR
    const yon = lng === "tr" ? "TR_TO_NO" : "NO_TO_TR";
    const turlar = await Tour.find({ tourDirection: yon }).sort({ price: 1 }).lean();
    const m = (alan) => alan?.[lng] || alan?.tr || "";
    const bilgi = turlar
      .map((t) => {
        const program = (t.itinerary || []).map((g) => `${g.dayNumber}) ${m(g.dayTitle)}: ${m(g.dayText)}`).join(" ");
        return `- ${m(t.title)} [${t.tourDirection}] | ${t.durationDays} days | from ${t.price} ${t.currency} | ${(t.destinations || []).join(", ")} | ${m(t.description)} | ${program}`;
      })
      .join("\n");

    // Tur listesi modelden değil, doğrudan veritabanından
    if (listeIstiyorMu(soru)) {
      const satirlar = turlar.map((t) => `• ${m(t.title)}: ${t.durationDays} ${SABIT[lng].gun}, ${t.price} ${t.currency}`);
      return res.json({ answer: `${satirlar.join("\n")}\n\n${SABIT[lng].hangisi}` });
    }

    const talimat = `You are the NordicTur website assistant.
Always reply in the same language as the user's question (Turkish, Norwegian or English).
Answer briefly and only from the FACTS below. Never invent prices, dates, hotels or what is included.
If the question is about travel or NordicTur but the answer is not in the FACTS, reply with exactly one word: NOANSWER
If the question has nothing to do with travel or tours, reply with exactly one word: OFFTOPIC
You cannot make or confirm bookings.
Never add notes, conditions or explanations that are not in the FACTS.

FACTS:
Cheapest tour: ${m(turlar[0]?.title)} (${turlar[0]?.price} ${turlar[0]?.currency})
Tours, sorted from cheapest to most expensive:
${bilgi}`;

    const cevap = await fetch(`${URL_}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(60000),
      body: JSON.stringify({
        model: MODEL,
        stream: false,
        think: false,
        keep_alive: "30m",
        options: { temperature: 0.2, num_ctx: 8192 },
        messages: [
          { role: "system", content: talimat },
          ...gecmisi(req.body.gecmis),
          { role: "user", content: soru },
        ],
      }),
    });
    if (!cevap.ok) throw new Error(`Ollama ${cevap.status}: ${await cevap.text()}`);
    const veri = await cevap.json();
    res.json(modelCevabi(veri.message.content, lng));
  } catch (err) {
    console.error("CHAT ERROR:", err);
    res.status(503).json({ message: "Asistan şu anda cevap veremiyor." });
  }
});

module.exports = router;
