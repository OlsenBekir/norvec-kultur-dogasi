// Yeni talep gelince site sahibine e-posta gönderir. Yalnızca sohbet sorusunda müşteri bilgisi yer alır
// ("Yanıtla" doğrudan müşteriye gitsin diye). Rezervasyon e-postasında yer almaz.
const KONULAR = {
  rezervasyon: { konu: "Yeni rezervasyon talebi", sayfa: "/tr/admin" },
  soru: { konu: "Cevap bekleyen yeni soru", sayfa: "/tr/admin/sorular" },
};
const SAATLIK_SINIR = 10; // gelen kutusu dolmasın

function bildirimOlustur({ gonder, alici, simdi = Date.now }) {
  let gonderilenler = [];

  return async function bildirimGonder(tur, ayrinti) {
    if (!alici) return false; // ayar yapılmamışsa sessizce geç

    gonderilenler = gonderilenler.filter((t) => simdi() - t < 60 * 60 * 1000);
    if (gonderilenler.length >= SAATLIK_SINIR) return false;
    gonderilenler.push(simdi());

    const { konu, sayfa } = KONULAR[tur];
    const site = process.env.SITE_URL || "http://localhost:3000";
    try {
      const mektup = { to: alici, subject: `NordicTur: ${konu}`, text: `${konu}.\nAdmin sayfası: ${site}${sayfa}` };
      // Yanıt yazılınca bu metin müşteriye de alıntılanır; iç bağlantı koyma
      if (tur === "soru" && ayrinti) {
        mektup.subject = "NordicTur: Sorunuz";
        mektup.text = `Ad: ${ayrinti.ad}\nSoru: ${ayrinti.soru}`;
        mektup.replyTo = { name: "", address: ayrinti.email };
      }
      await gonder(mektup);
      return true;
    } catch (err) {
      console.error("BİLDİRİM HATASI:", err.message);
      return false;
    }
  };
}

const { SMTP_USER, SMTP_PASS, BILDIRIM_ALICI } = process.env;
let postaci;

const bildirimGonder = bildirimOlustur({
  alici: SMTP_USER && SMTP_PASS ? BILDIRIM_ALICI : "",
  gonder: (mektup) => {
    postaci ||= require("nodemailer").createTransport({
      service: "gmail",
      auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s/g, "") },
    });
    return postaci.sendMail({ from: SMTP_USER, ...mektup });
  },
});

module.exports = { bildirimOlustur, bildirimGonder };
