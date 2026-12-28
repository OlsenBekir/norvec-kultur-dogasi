const { test } = require("node:test");
const assert = require("node:assert");
const { SABIT, gizle, kuralCevabi, listeIstiyorMu, modelCevabi } = require("../services/chatKurallari");

test("uçuş, iptal ve vize soruları modele gitmez, iletişim önerilir", () => {
  for (const soru of ["Vize gerekiyor mu?", "ucak bileti var mi", "İptal edebilir miyim", "Is the flight included?"]) {
    assert.strictEqual(kuralCevabi(soru, "tr")?.teklif, true, soru);
  }
});

test("selamlamaya sabit cevap verilir, iletişim kutusu çıkmaz", () => {
  assert.deepStrictEqual(kuralCevabi("merhaba nasilsin", "tr"), { answer: SABIT.tr.selam });
});

test("geri dönüş isteyen müşteriye iletişim önerilir", () => {
  assert.strictEqual(kuralCevabi("bana geri donus yapabilirmiisniz", "tr").answer, SABIT.tr.iletisim);
});

test("selamla başlayan gerçek soru selam sayılmaz", () => {
  assert.strictEqual(kuralCevabi("merhaba, en ucuz tur hangisi", "tr"), null);
});

test("tur listesi isteği tanınır, tek tur sorusu karışmaz", () => {
  assert.strictEqual(listeIstiyorMu("bana turla rhakkinda bilgi ver"), true);
  assert.strictEqual(listeIstiyorMu("Kuzey ışıkları turu hakkında bilgi"), false);
});

test("model uçuş uydurursa cevabı gösterilmez", () => {
  const sonuc = modelCevabi("Evet, Türkiye uçuşu dahildir.", "tr");
  assert.ok(!sonuc.answer.startsWith("Evet"));
  assert.strictEqual(sonuc.teklif, true);
});

test("model işaretleri müşteriye gösterilmez", () => {
  assert.deepStrictEqual(modelCevabi("NOANSWER", "tr"), { answer: SABIT.tr.bilmiyorum, teklif: true });
  assert.deepStrictEqual(modelCevabi("OFFTOPIC", "en"), { answer: SABIT.en.konudisi });
});

test("e-posta ve telefon gizlenir, fiyat gizlenmez", () => {
  assert.strictEqual(gizle("a@b.no +47 900 00 000"), "[e-posta] [telefon]");
  assert.strictEqual(gizle("28000 TRY"), "28000 TRY");
});

test("tarihler telefon sanılmaz", () => {
  assert.strictEqual(gizle("2099-01-15 tarihinde"), "2099-01-15 tarihinde");
  assert.strictEqual(gizle("90000000"), "[telefon]");
});
