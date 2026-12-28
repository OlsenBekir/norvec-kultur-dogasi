const mongoose = require("mongoose");

const IletisimSchema = new mongoose.Schema({
  konusma: String,
  ad: String,
  email: String,
  soru: String,
  lng: String,
  // Onay zamanı = kayıt zamanı; 90 gün sonra kendiliğinden silinir
  createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 90 },
});

module.exports = mongoose.model("Iletisim", IletisimSchema);
