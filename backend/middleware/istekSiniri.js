// Aynı IP adresinden 10 dakikada en fazla 5 rezervasyon isteği
const PENCERE = 10 * 60 * 1000;
const SINIR = 5;
const kayitlar = new Map();

module.exports = function istekSiniri(req, res, next) {
  const simdi = Date.now();
  const yakin = (kayitlar.get(req.ip) || []).filter((t) => simdi - t < PENCERE);

  if (yakin.length >= SINIR) {
    return res.status(429).json({ message: "Çok fazla istek. Biraz sonra tekrar deneyin." });
  }
  kayitlar.set(req.ip, [...yakin, simdi]);
  next();
};
