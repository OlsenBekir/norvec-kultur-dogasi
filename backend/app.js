// Uygulamanın kurulumu (sunucuyu başlatmaz, testler de bunu kullanır)
const express = require("express");
const cors = require("cors");
const hataYakala = require("./middleware/hataYakala");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/test", (req, res) => res.send("TEST OK ✅"));

app.use("/api/tours", require("./routes/tours"));
app.use("/api/reservations", require("./routes/reservations"));
app.use("/api/chat", require("./routes/chat"));

// En sonda olmalı: yakalanmayan tüm hatalar buraya gelir
app.use(hataYakala);

module.exports = app;
