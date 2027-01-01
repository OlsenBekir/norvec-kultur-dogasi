const mongoose = require("mongoose");

const TourSchema = new mongoose.Schema(
  {
    // Yön bilgisi: TR_TO_NO (Türklere Norveç) veya NO_TO_TR (Norveçlilere Türkiye)
    tourDirection: {
      type: String,
      required: true,
      enum: ["TR_TO_NO", "NO_TO_TR"],
    },

    // 3 Dilde Başlık
    title: {
      tr: { type: String, required: true },
      en: { type: String, required: true },
      no: { type: String, required: true },
    },

    // 3 Dilde Açıklama
    description: {
      tr: { type: String, required: true },
      en: { type: String, required: true },
      no: { type: String, required: true },
    },

    durationDays: { type: Number, required: true },
    nights: Number, // boşsa gün sayısı - 1
    price: { type: Number, required: true },
    currency: { type: String, required: true, default: "TRY" },
    destinations: [{ type: String }], // Şehir isimleri (Örn: Oslo, Bergen) sabit kalabilir

    // 3 Dilde Gün Gün Program (Itinerary) Yapısı
    itinerary: [
      {
        dayNumber: { type: Number, required: true },
        dayTitle: {
          tr: { type: String, required: true },
          en: { type: String, required: true },
          no: { type: String, required: true },
        },
        dayText: {
          tr: { type: String, required: true },
          en: { type: String, required: true },
          no: { type: String, required: true },
        },
      },
    ],

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Tour", TourSchema);
