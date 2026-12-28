// Giriş noktası: ayarları yükler, veritabanına bağlanır, sunucuyu başlatır
require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5001;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB bağlantısı başarılı"))
  .catch((err) => console.error("❌ MongoDB hata:", err));

app.listen(PORT, () => console.log(`🚀 Server ${PORT} portunda çalışıyor`));
