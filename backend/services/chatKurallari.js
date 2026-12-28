// Asistanın kuralları: veritabanı ve sunucu gerektirmez, bu yüzden test edilebilir

// Para ve sözleşme konularına model değil, bu sabit cevap verilir
const HASSAS = /u[çc]ak|u[çc]u[şs]|dahil|iptal|iade|vize|sigorta|flight|includ|cancel|refund|visa|insurance|\bfly|inkluder|avbestill|refusjon|visum|forsikring/;
const KESIN_CEVAP = {
  tr: "Uçuş, fiyata dahil olanlar, iptal, iade, vize ve sigorta konularında kesin bilgi veremiyorum. Lütfen tur sayfasındaki rezervasyon formundan sorun.",
  no: "Jeg kan ikke gi sikker informasjon om fly, hva som er inkludert, avbestilling, refusjon, visum eller forsikring. Spør oss via bestillingsskjemaet på tursiden.",
  en: "I cannot give reliable information about flights, what is included, cancellation, refunds, visas or insurance. Please ask us using the reservation form on the tour page.",
};

// Modele bırakılmayan diğer durumlar
const ILETISIM = /geri d[öo]n[üu][şs] (yap|al)|beni aray|bana ula[şs]|size (nas[ıi]l )?ula[şs]|ileti[şs]im|yetkili|kontakt|ring meg|contact|call me|get back to me|snakke med/;
const SELAM = /^(merhaba|selam|hei|hallo|hello|hi)[\s,!.]*(nas[ıi]ls[ıi]n([ıi]z)?|hvordan går det|how are you)?[\s?!.]*$/;
const LISTE = /tur(lar|la r)? ?hakk|hangi turlar|turlar[ıi]n[ıi]z neler|which tours|what tours|about (the|your) tours|hvilke turer/;
// Modelin cevabında bunlar geçerse cevap gösterilmez
const RISKLI = /u[çc]u[şs]|u[çc]ak|dahil|flight|includ|inkluder|\bfly(et|reise)?\b/i;

const SABIT = {
  tr: { selam: "Merhaba! Turlar, süreler ve fiyatlar hakkında sorularınızı yanıtlayabilirim.", iletisim: "Elbette. Aşağıdaki kutudan e-postanızı bırakabilirsiniz.", bilmiyorum: "Bu konuda kesin bilgim yok.", konudisi: "Yalnızca turlarımızla ilgili sorularda yardımcı olabilirim.", gun: "gün", hangisi: "Hangisini merak ediyorsunuz?" },
  no: { selam: "Hei! Jeg kan svare på spørsmål om turene, varighet og priser.", iletisim: "Selvfølgelig. Legg igjen e-posten din i boksen nedenfor.", bilmiyorum: "Jeg har ikke sikker informasjon om dette.", konudisi: "Jeg kan bare hjelpe med spørsmål om turene våre.", gun: "dager", hangisi: "Hvilken vil du vite mer om?" },
  en: { selam: "Hello! I can answer questions about our tours, durations and prices.", iletisim: "Of course. You can leave your email in the box below.", bilmiyorum: "I do not have reliable information about that.", konudisi: "I can only help with questions about our tours.", gun: "days", hangisi: "Which one would you like to know about?" },
};

// E-posta ve telefon numaralarını kayıttan önce gizler
const TARIH = /^(\d{4}-\d{2}-\d{2}|\d{2}-\d{2}-\d{4})$/;
const gizle = (m) =>
  m.replace(/\S+@\S+/g, "[e-posta]").replace(/\+?\d[\d ()-]{6,}\d/g, (x) => (TARIH.test(x) ? x : "[telefon]"));

// Türkçe ve İngilizce küçük harf kuralları farklı olduğu için ikisi de denenir
const uyar = (soru, kural) => [soru.toLocaleLowerCase("tr"), soru.toLowerCase()].some((b) => kural.test(b));

// Modele sormadan verilecek cevap; yoksa null
function kuralCevabi(soru, lng) {
  if (uyar(soru, HASSAS)) return { answer: KESIN_CEVAP[lng], teklif: true };
  if (uyar(soru, SELAM)) return { answer: SABIT[lng].selam };
  if (uyar(soru, ILETISIM)) return { answer: SABIT[lng].iletisim, teklif: true };
  return null;
}

const listeIstiyorMu = (soru) => uyar(soru, LISTE);

// Modelin cevabını müşteriye gösterilecek hale getirir
function modelCevabi(metin, lng) {
  const ham = metin.trim();
  if (/NOANSWER|\[\s*HELP\s*\]/i.test(ham)) return { answer: SABIT[lng].bilmiyorum, teklif: true };
  if (/OFFTOPIC/i.test(ham)) return { answer: SABIT[lng].konudisi };
  if (RISKLI.test(ham)) return { answer: KESIN_CEVAP[lng], teklif: true };
  return { answer: ham };
}

// İletişim formu: onay ve geçerli bilgiler yoksa null döner
function iletisimBilgisi(govde) {
  const { konusma, lng, onay, soru } = govde || {};
  const ad = typeof govde?.ad === "string" ? govde.ad.trim() : "";
  const email = typeof govde?.email === "string" ? govde.email.trim() : "";
  if (onay !== true || !ad || ad.length > 100) return null;
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (!/^[a-z0-9]{4,12}$/.test(konusma)) return null;
  return { konusma, ad, email, lng, soru: typeof soru === "string" ? gizle(soru.trim().slice(0, 500)) : "" };
}

module.exports = { iletisimBilgisi, SABIT, gizle, kuralCevabi, listeIstiyorMu, modelCevabi };
