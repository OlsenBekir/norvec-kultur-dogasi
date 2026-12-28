// Cevap gönderilirken soruyu (kişisel bilgiler gizlenmiş halde) kaydeder
const ChatLog = require("../models/ChatLog");
const { gizle } = require("../services/chatKurallari");

module.exports = function soruKaydet(req, res, next) {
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
};
