// Tek hata noktası: ayrıntı kayda yazılır, müşteriye kısa mesaj gider
module.exports = function hataYakala(err, req, res, next) {
  const hataliGirdi = err.name === "ValidationError" || err.name === "CastError";
  const durum = err.status || (hataliGirdi ? 400 : 500);
  if (durum >= 500) console.error("SUNUCU HATASI:", err);
  res.status(durum).json({ message: durum >= 500 ? "Server error" : "Geçersiz istek" });
};
