// Yeni talep gelince site sahibine e-posta gönderir. E-postada müşteri bilgisi yer almaz.
const KONULAR = {
  rezervasyon: { konu: "Yeni rezervasyon talebi", sayfa: "/tr/admin" },
  soru: { konu: "Cevap bekleyen yeni soru", sayfa: "/tr/admin/sorular" },
};
const SAATLIK_SINIR = 10; // gelen kutusu dolmasın

function bildirimOlustur({ gonder, alici, simdi = Date.now }) {
  let gonderilenler = [];

  return async function bildirimGonder(tur) {
    if (!alici) return false; // ayar yapılmamışsa sessizce geç

    gonderilenler = gonderilenler.filter((t) => simdi() - t < 60 * 60 * 1000);
    if (gonderilenler.length >= SAATLIK_SINIR) return false;
    gonderilenler.push(simdi());

    const { konu, sayfa } = KONULAR[tur];
    const site = process.env.SITE_URL || "http://localhost:3000";
    try {
      await gonder({ to: alici, subject: `NordicTur: ${konu}`, text: `${konu}.\nAdmin sayfası: ${site}${sayfa}` });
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
