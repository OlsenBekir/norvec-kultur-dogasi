const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Modelleri İçeri Alıyoruz
const Tour = require("./models/Tour");
const Reservation = require("./models/Reservation"); // YENİ: Rezervasyon modelimiz

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware Ayarları
app.use(cors());
app.use(express.json());

// Veritabanı Bağlantısı
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB bağlantısı başarılı."))
  .catch((err) => console.error("MongoDB bağlantı hatası:", err));

// ==========================================
// 1. TUR ROTASI: Tüm Turları Listeleme
// ==========================================
app.get("/api/tours", async (req, res) => {
  try {
    const tours = await Tour.find();
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: "Turlar çekilirken hata oluştu." });
  }
});

// ==========================================
// 2. TUR ROTASI: Tek Bir Turun Detayını Getirme
// ==========================================
app.get("/api/tours/:id", async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) return res.status(404).json({ message: "Tur bulunamadı." });
    res.json(tour);
  } catch (error) {
    res.status(500).json({ message: "Tur detayı çekilirken hata oluştu." });
  }
});

// ==========================================
// 3. REZERVASYON ROTASI: Talep Oluşturma (YENİ)
// ==========================================
app.post("/api/reservations", async (req, res) => {
  try {
    const {
      tourId,
      tourTitle,
      fullName,
      email,
      phone,
      startDate,
      guests,
      userLocale,
      note,
    } = req.body;

    // Gerekli alanların kontrolü
    if (!tourId || !fullName || !email || !phone || !startDate || !guests) {
      return res
        .status(400)
        .json({ message: "Lütfen gerekli tüm alanları doldurun." });
    }

    // Yeni rezervasyonu şemaya göre oluşturuyoruz
    const newReservation = new Reservation({
      tourId,
      tourTitle,
      fullName,
      email,
      phone,
      startDate,
      guests,
      userLocale,
      note,
    });

    // Veritabanına kaydediyoruz
    await newReservation.save();

    res.status(201).json({
      success: true,
      message:
        "Rezervasyon talebi başarıyla alındı. Sizinle en kısa sürede iletişime geçeceğiz.",
    });
  } catch (error) {
    console.error("Rezervasyon oluşturma hatası:", error);
    res.status(500).json({ message: "Sunucu hatası, lütfen tekrar deneyin." });
  }
});

// Sunucuyu Ateşleme
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor.`);
});

// ✅ YENİ: TÜM REZERVASYONLARI GETİR
app.get('/api/reservations', async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    console.error("Rezervasyon listeleme hatası:", error);
    res.status(500).json({ message: "Sunucu hatası" });
  }
});