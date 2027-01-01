// Gerçek e-posta gönderilmez; sahte gönderici kullanılır
const { test } = require("node:test");
const assert = require("node:assert");
const { bildirimOlustur } = require("../services/bildirim");

test("bildirim doğru adrese gider", async () => {
  const giden = [];
  const bildir = bildirimOlustur({ alici: "a@b.no", gonder: async (m) => giden.push(m) });
  assert.strictEqual(await bildir("rezervasyon"), true);
  assert.strictEqual(giden[0].to, "a@b.no");
  assert.match(giden[0].subject, /rezervasyon/);
});

test("ayar yoksa gönderilmez", async () => {
  const bildir = bildirimOlustur({ alici: "", gonder: async () => assert.fail() });
  assert.strictEqual(await bildir("soru"), false);
});

test("saatte en fazla 10 e-posta gider", async () => {
  let sayi = 0;
  let saat = 0;
  const bildir = bildirimOlustur({ alici: "a@b.no", gonder: async () => sayi++, simdi: () => saat });
  for (let i = 0; i < 15; i++) await bildir("soru");
  assert.strictEqual(sayi, 10);
  saat = 61 * 60 * 1000;
  await bildir("soru");
  assert.strictEqual(sayi, 11);
});

test("gönderim hatası programı düşürmez", async () => {
  const bildir = bildirimOlustur({ alici: "a@b.no", gonder: async () => { throw new Error("deneme hatası"); } });
  assert.strictEqual(await bildir("soru"), false);
});

test("soru e-postasında yanıt adresi müşteridir", async () => {
  const giden = [];
  const bildir = bildirimOlustur({ alici: "a@b.no", gonder: async (m) => giden.push(m) });
  await bildir("soru", { ad: "Ali", email: "ali@ornek.com", soru: "Bisiklet var mı?" });
  assert.strictEqual(giden[0].replyTo.address, "ali@ornek.com");
  assert.match(giden[0].text, /Bisiklet var mı/);
});
