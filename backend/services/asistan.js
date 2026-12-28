// Turları okur ve yapay zeka modeline (Ollama) soru sorar
const Tour = require("../models/Tour");
const { SABIT } = require("./chatKurallari");

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";
const MODEL = process.env.OLLAMA_MODEL || "qwen3.5:4b";

const dilde = (alan, lng) => alan?.[lng] || alan?.tr || "";

// Sitedeki kuralın aynısı: tr sayfası TR_TO_NO, diğerleri NO_TO_TR
function turlariGetir(lng) {
  const yon = lng === "tr" ? "TR_TO_NO" : "NO_TO_TR";
  return Tour.find({ tourDirection: yon }).sort({ price: 1 }).lean();
}

// Tur listesi modelden değil, doğrudan veritabanından
function listeCevabi(turlar, lng) {
  const satirlar = turlar.map((t) => `• ${dilde(t.title, lng)}: ${t.durationDays} ${SABIT[lng].gun}, ${t.price} ${t.currency}`);
  return { answer: `${satirlar.join("\n")}\n\n${SABIT[lng].hangisi}` };
}

function talimat(turlar, lng) {
  const bilgi = turlar
    .map((t) => {
      const program = (t.itinerary || [])
        .map((g) => `${g.dayNumber}) ${dilde(g.dayTitle, lng)}: ${dilde(g.dayText, lng)}`)
        .join(" ");
      return `- ${dilde(t.title, lng)} [${t.tourDirection}] | ${t.durationDays} days | from ${t.price} ${t.currency} | ${(t.destinations || []).join(", ")} | ${dilde(t.description, lng)} | ${program}`;
    })
    .join("\n");

  return `You are the NordicTur website assistant.
Always reply in the same language as the user's question (Turkish, Norwegian or English).
Answer briefly and only from the FACTS below. Never invent prices, dates, hotels or what is included.
If the question is about travel or NordicTur but the answer is not in the FACTS, reply with exactly one word: NOANSWER
If the question has nothing to do with travel or tours, reply with exactly one word: OFFTOPIC
You cannot make or confirm bookings.
Never add notes, conditions or explanations that are not in the FACTS.

FACTS:
Cheapest tour: ${dilde(turlar[0]?.title, lng)} (${turlar[0]?.price} ${turlar[0]?.currency})
Tours, sorted from cheapest to most expensive:
${bilgi}`;
}

// Son 6 mesaj, "peki fiyatı?" gibi sorular için
const gecmisi = (liste) =>
  (Array.isArray(liste) ? liste.slice(-6) : [])
    .filter((x) => x && typeof x.metin === "string")
    .map((x) => ({ role: x.kim === "asistan" ? "assistant" : "user", content: x.metin.slice(0, 500) }));

async function modeleSor({ soru, lng, gecmis, turlar }) {
  const cevap = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(60000),
    body: JSON.stringify({
      model: MODEL,
      stream: false,
      think: false,
      keep_alive: "30m",
      options: { temperature: 0.2, num_ctx: 8192 },
      messages: [
        { role: "system", content: talimat(turlar, lng) },
        ...gecmisi(gecmis),
        { role: "user", content: soru },
      ],
    }),
  });
  if (!cevap.ok) throw new Error(`Ollama ${cevap.status}: ${await cevap.text()}`);
  return (await cevap.json()).message.content;
}

module.exports = { turlariGetir, listeCevabi, modeleSor };
