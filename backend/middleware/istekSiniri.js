// Aynı IP adresinden 10 dakikada en fazla "sinir" kadar istek
const PENCERE = 10 * 60 * 1000;

module.exports = function istekSiniri(sinir, mesaj) {
  const kayitlar = new Map();

  return (req, res, next) => {
    const simdi = Date.now();
    const yakin = (kayitlar.get(req.ip) || []).filter((t) => simdi - t < PENCERE);
    if (yakin.length >= sinir) return res.status(429).json({ message: mesaj });
    kayitlar.set(req.ip, [...yakin, simdi]);
    next();
  };
};
