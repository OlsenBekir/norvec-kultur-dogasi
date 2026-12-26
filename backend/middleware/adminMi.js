const crypto = require("crypto");

module.exports = function adminMi(req, res, next) {
  const sifre = process.env.ADMIN_TOKEN;
  const beklenen = Buffer.from(`Bearer ${sifre}`);
  const gelen = Buffer.from(req.headers.authorization || "");

  if (sifre && gelen.length === beklenen.length && crypto.timingSafeEqual(gelen, beklenen)) {
    return next();
  }
  res.status(401).json({ message: "Yetkisiz" });
};
