const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// ✅ MODELLER
const Tour = require("./models/Tour");
const Reservation = require("./models/Reservation");
const adminMi = require("./middleware/adminMi");
const istekSiniri = require("./middleware/istekSiniri");
const rezervasyonKontrol = require("./middleware/rezervasyonKontrol");

const app = express();
const PORT = process.env.PORT || 5001;

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use("/api/chat", require("./routes/chat"));

// ✅ DATABASE
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB bağlantısı başarılı"))
  .catch((err) => console.error("❌ MongoDB hata:", err));

// ==========================================
// ✅ TOURS
// ==========================================

app.get("/test", (req, res) => {
  res.send("TEST OK ✅");
});

// tüm turlar
app.get("/api/tours", async (req, res) => {
  try {
    const tours = await Tour.find();
    res.json(tours);
  } catch {
    res.status(500).json({ message: "Turlar alınamadı" });
  }
});

// tek tur
app.get("/api/tours/:id", async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);

    if (!tour) {
      return res.status(404).json({ message: "Tur bulunamadı" });
    }

    res.json(tour);
  } catch {
    res.status(500).json({ message: "Tur hatası" });
  }
});

// ==========================================
// ✅ RESERVATIONS
// ==========================================

// ✅ CREATE (form gönderme)
app.post("/api/reservations", istekSiniri, rezervasyonKontrol, async (req, res) => {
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

    if (!tourId || !fullName || !email || !phone || !startDate) {
      return res.status(400).json({
        message: "Gerekli alanları doldurun",
      });
    }

    const reservation = new Reservation({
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

    await reservation.save();

    res.json({ success: true });
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ READ (admin panel için)
app.get("/api/reservations", adminMi, async (req, res) => {
  console.log("✅ GET /api/reservations çalıştı");

  try {
    const data = await Reservation.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ==========================================
// ✅ SERVER START (HER ZAMAN EN SONA)
// ==========================================
app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT} portunda çalışıyor`);
});

// ✅ STATUS UPDATE
app.delete("/api/reservations/:id", adminMi, async (req, res) => {
  try {
    const silinen = await Reservation.findByIdAndDelete(req.params.id);
    if (!silinen) return res.status(404).json({ message: "Bulunamadı" });
    res.json({ success: true });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.put("/api/reservations/:id", adminMi, async (req, res) => {
  try {
    const { status } = req.body;

    const updated = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );

    res.json(updated);
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: "error" });
  }
});
