const mongoose = require("mongoose");
const Tour = require("../models/Tour");

const metin = (v) => (typeof v === "string" ? v.trim() : "");

module.exports = async function rezervasyonKontrol(req, res, next) {
  const red = (message) => res.status(400).json({ message });

  try {
    const b = req.body || {};
    const fullName = metin(b.fullName);
    const email = metin(b.email);
    const phone = metin(b.phone);
    const startDate = metin(b.startDate);
    const note = metin(b.note);
    const guests = Number(b.guests ?? 1);
    const userLocale = ["tr", "en", "no"].includes(b.userLocale) ? b.userLocale : "tr";

    if (fullName.length < 2 || fullName.length > 100) return red("Ad geçersiz");
    if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return red("E-posta geçersiz");
    if (!/^\+?[0-9 ()-]{6,20}$/.test(phone)) return red("Telefon geçersiz");

    const tarih = new Date(`${startDate}T00:00:00Z`);
    const bugun = new Date().toISOString().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || isNaN(tarih) ||
        tarih.toISOString().slice(0, 10) !== startDate || startDate < bugun) {
      return red("Tarih geçersiz veya geçmişte");
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 20) return red("Kişi sayısı 1-20 olmalı");
    if (note.length > 1000) return red("Not çok uzun");

    if (!mongoose.isValidObjectId(b.tourId)) return red("Tur geçersiz");
    const tour = await Tour.findById(b.tourId);
    if (!tour) return red("Tur bulunamadı");

    const tourTitle = tour.title[userLocale] || tour.title.tr;
    req.body = { tourId: b.tourId, tourTitle, fullName, email, phone, startDate, guests, userLocale, note };
    next();
  } catch (err) {
    console.error("KONTROL ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
