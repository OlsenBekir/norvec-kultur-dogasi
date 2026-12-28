const { test } = require("node:test");
const assert = require("node:assert");
const Tour = require("../models/Tour");
const kontrol = require("../middleware/rezervasyonKontrol");

// Gerçek veritabanı yerine sahte tur
Tour.findById = async () => ({ title: { tr: "Deneme Turu" } });

const gecerli = {
  tourId: "a".repeat(24),
  fullName: "Test Kisi",
  email: "test@example.com",
  phone: "+47 900 00 000",
  startDate: "2099-06-01",
  guests: 2,
};

async function calistir(degisiklik) {
  const sonuc = { gecti: false, kod: 200 };
  const req = { body: { ...gecerli, ...degisiklik } };
  const res = { status(k) { sonuc.kod = k; return this; }, json() {} };
  await kontrol(req, res, () => (sonuc.gecti = true));
  return { ...sonuc, body: req.body };
}

test("geçerli rezervasyon kabul edilir ve tur adı eklenir", async () => {
  const s = await calistir({});
  assert.strictEqual(s.gecti, true);
  assert.strictEqual(s.body.tourTitle, "Deneme Turu");
});

test("hatalı bilgiler reddedilir", async () => {
  const hatalilar = [
    { email: "yanlis" },
    { phone: "abc" },
    { startDate: "2000-01-01" },
    { startDate: "2099-02-30" },
    { guests: 0 },
    { guests: 21 },
    { tourId: "123" },
  ];
  for (const h of hatalilar) {
    const s = await calistir(h);
    assert.strictEqual(s.gecti, false, JSON.stringify(h));
    assert.strictEqual(s.kod, 400, JSON.stringify(h));
  }
});

test("müşteri rezervasyonun durumunu kendisi belirleyemez", async () => {
  const s = await calistir({ status: "CONFIRMED" });
  assert.strictEqual(s.body.status, undefined);
});
