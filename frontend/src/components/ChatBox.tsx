"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Mesaj = { kim: "siz" | "asistan"; metin: string };

const YAZI: Record<string, { ac: string; baslik: string; uyari: string; ornek: string; gonder: string; bekle: string; hata: string }> = {
  tr: { ac: "💬 Soru sor", baslik: "NordicTur Asistanı", uyari: "Yapay zeka yanıtıdır, hata yapabilir. Lütfen bilgileri teyit edin ve kişisel bilgi yazmayın. Sorular 90 gün saklanır.", ornek: "Sorunuzu yazın", gonder: "Gönder", bekle: "Yazıyor…", hata: "Asistan şu anda cevap veremiyor." },
  no: { ac: "💬 Spør oss", baslik: "NordicTur-assistenten", uyari: "Svarene er laget av kunstig intelligens og kan være feil. Kontroller opplysningene og ikke skriv personopplysninger. Spørsmål lagres i 90 dager.", ornek: "Skriv spørsmålet ditt", gonder: "Send", bekle: "Skriver…", hata: "Assistenten kan ikke svare akkurat nå." },
  en: { ac: "💬 Ask us", baslik: "NordicTur assistant", uyari: "AI-generated answers may be wrong. Please verify them and do not enter personal data. Questions are stored for 90 days.", ornek: "Type your question", gonder: "Send", bekle: "Typing…", hata: "The assistant cannot answer right now." },
};

export default function ChatBox({ lng }: { lng: string }) {
  const [acik, setAcik] = useState(false);
  const [soru, setSoru] = useState("");
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([]);
  const [bekliyor, setBekliyor] = useState(false);
  const yol = usePathname();
  const konusma = useRef("");
  const t = YAZI[lng] || YAZI.tr;

  if (yol.includes("/admin")) return null;

  const gonder = async (e: any) => {
    e.preventDefault();
    const metin = soru.trim();
    if (!metin || bekliyor) return;

    // İsimsiz, rastgele konuşma numarası
    if (!konusma.current) konusma.current = Math.random().toString(36).slice(2, 8);

    setMesajlar((m) => [...m, { kim: "siz", metin }]);
    setSoru("");
    setBekliyor(true);

    let cevap = t.hata;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: metin, lng, konusma: konusma.current, gecmis: mesajlar.slice(-6) }),
      });
      const data = await res.json();
      if (res.ok) cevap = data.answer.replace(/\*\*/g, "");
    } catch {}

    setMesajlar((m) => [...m, { kim: "asistan", metin: cevap }]);
    setBekliyor(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {acik ? (
        <div className="w-80 max-w-[90vw] bg-white border rounded-2xl shadow-2xl p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-[#2D4A43]">{t.baslik}</span>
            <button onClick={() => setAcik(false)} className="text-gray-400">✕</button>
          </div>
          <p className="text-xs text-gray-500 mb-3">{t.uyari}</p>

          <div className="h-64 overflow-y-auto space-y-2 mb-3 text-sm">
            {mesajlar.map((m, i) => (
              <p
                key={i}
                className={`p-2 rounded-lg whitespace-pre-wrap ${m.kim === "siz" ? "bg-[#2D4A43] text-white ml-8" : "bg-gray-100 mr-8"}`}
              >
                {m.metin}
              </p>
            ))}
            {bekliyor && <p className="text-gray-400">{t.bekle}</p>}
          </div>

          <form onSubmit={gonder} className="flex gap-2">
            <input
              value={soru}
              onChange={(e) => setSoru(e.target.value)}
              placeholder={t.ornek}
              maxLength={500}
              className="flex-1 min-w-0 border rounded-lg p-2 text-sm"
            />
            <button disabled={bekliyor} className="bg-[#2D4A43] text-white px-3 rounded-lg text-sm">
              {t.gonder}
            </button>
          </form>
        </div>
      ) : (
        <button onClick={() => setAcik(true)} className="bg-[#2D4A43] text-white px-5 py-3 rounded-full shadow-lg font-semibold">
          {t.ac}
        </button>
      )}
    </div>
  );
}
