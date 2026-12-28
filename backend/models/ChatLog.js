const mongoose = require("mongoose");

const ChatLogSchema = new mongoose.Schema({
  konusma: String,
  soru: String,
  cevap: String,
  lng: String,
  // 90 gün sonra MongoDB kaydı kendisi siler
  createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 90 },
});

module.exports = mongoose.model("ChatLog", ChatLogSchema);
