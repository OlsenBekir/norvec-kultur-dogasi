// Uç noktaları gerçek HTTP istekleriyle dener; veritabanı yerine sahte fonksiyonlar kullanılır
const { test, before, after } = require("node:test");
const assert = require("node:assert");

process.env.ADMIN_TOKEN = "test-sifresi";

const Tour = require("../models/Tour");
const Reservation = require("../models/Reservation");
const ChatLog = require("../models/ChatLog");
const app = require("../app");

Tour.find = async () => [{ title: { tr: "Deneme Turu" } }];
Reservation.find = () => ({ sort: async () => [] });
ChatLog.create = async () => {};

let sunucu;
let adres;
before(() => new Promise((tamam) => {
  sunucu = app.listen(0, () => {
    adres = `http://127.0.0.1:${sunucu.address().port}`;
    tamam();
  });
}));
after(() => sunucu.close());

const istek = (yol, method = "GET", body, baslik = {}) =>
  fetch(adres + yol, {
    method,
    headers: { "Content-Type": "application/json", ...baslik },
    body: body && JSON.stringify(body),
  });

test("tur listesi herkese açık", async () => {
  const res = await istek("/api/tours");
  assert.strictEqual(res.status, 200);
  assert.strictEqual((await res.json()).length, 1);
});

test("admin işlemleri şifresiz reddedilir", async () => {
  const korumali = [
    ["GET", "/api/reservations"],
    ["PUT", "/api/reservations/1"],
    ["DELETE", "/api/reservations/1"],
    ["GET", "/api/chat/kayitlar"],
    ["GET", "/api/chat/iletisim"],
    ["DELETE", "/api/chat/iletisim/1"],
  ];
  for (const [method, yol] of korumali) {
    assert.strictEqual((await istek(yol, method)).status, 401, `${method} ${yol}`);
  }
});

test("doğru şifre ile rezervasyonlar görünür", async () => {
  const res = await istek("/api/reservations", "GET", undefined, { Authorization: "Bearer test-sifresi" });
  assert.strictEqual(res.status, 200);
});

test("boş rezervasyon ve onaysız iletişim reddedilir", async () => {
  assert.strictEqual((await istek("/api/reservations", "POST", {})).status, 400);
  assert.strictEqual((await istek("/api/chat/iletisim", "POST", { ad: "A", email: "a@b.no" })).status, 400);
});

test("sohbet kural sorusuna model olmadan cevap verir", async () => {
  const res = await istek("/api/chat", "POST", { message: "Vize gerekiyor mu?", lng: "tr" });
  assert.strictEqual(res.status, 200);
  assert.strictEqual((await res.json()).teklif, true);
});

test("bozuk istek sunucuyu düşürmez", async () => {
  const res = await fetch(`${adres}/api/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{bozuk" });
  assert.strictEqual(res.status, 400);
});
