"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import PrivacyNotice from "./PrivacyNotice";

type Mesaj = { kim: "siz" | "asistan"; metin: string; teklif?: boolean };

const YAZI: Record<string, { ac: string; baslik: string; uyari: string; ornek: string; gonder: string; bekle: string; hata: string }> = {
  tr: { ac: "💬 Soru sor", baslik: "NordicTur Asistanı", uyari: "Yapay zeka yanıtıdır, hata yapabilir. Lütfen bilgileri teyit edin ve kişisel bilgi yazmayın. Sorular 90 gün saklanır.", ornek: "Sorunuzu yazın", gonder: "Gönder", bekle: "Yazıyor…", hata: "Asistan şu anda cevap veremiyor." },
  no: { ac: "💬 Spør oss", baslik: "NordicTur-assistenten", uyari: "Svarene er laget av kunstig intelligens og kan være feil. Kontroller opplysningene og ikke skriv personopplysninger. Spørsmål lagres i 90 dager.", ornek: "Skriv spørsmålet ditt", gonder: "Send", bekle: "Skriver…", hata: "Assistenten kan ikke svare akkurat nå." },
  en: { ac: "💬 Ask us", baslik: "NordicTur assistant", uyari: "AI-generated answers may be wrong. Please verify them and do not enter personal data. Questions are stored for 90 days.", ornek: "Type your question", gonder: "Send", bekle: "Typing…", hata: "The assistant cannot answer right now." },
};

const FORM: Record<string, { kutu: string; sizin: string; soru: string; ad: string; email: string; onay: string; gonder: string; tamam: string; hata: string; vazgec: string }> = {
  tr: { kutu: "Bu sorunun cevabını ekibimizden alabilirsiniz.", soru: "📩 Cevabı e-posta ile iste", sizin: "Cevabını istediğiniz soru:", ad: "Adınız", email: "E-posta", onay: "Bu konuşma hakkında bana e-posta ile ulaşılmasını kabul ediyorum. Bilgilerim en fazla 90 gün saklanır.", gonder: "Cevap iste", tamam: "Sorunuz bize ulaştı. Cevabı e-posta ile göndereceğiz.", hata: "Gönderilemedi. Bilgileri kontrol edin.", vazgec: "Vazgeç" },
  no: { kutu: "Teamet vårt kan svare på dette spørsmålet.", soru: "📩 Få svaret på e-post", sizin: "Spørsmålet ditt:", ad: "Navnet ditt", email: "E-post", onay: "Jeg samtykker til å bli kontaktet på e-post om denne samtalen. Opplysningene lagres i maks 90 dager.", gonder: "Be om svar", tamam: "Vi har mottatt spørsmålet ditt og svarer på e-post.", hata: "Kunne ikke sende. Kontroller opplysningene.", vazgec: "Avbryt" },
  en: { kutu: "Our team can answer this question.", soru: "📩 Get the answer by email", sizin: "Your question:", ad: "Your name", email: "Email", onay: "I agree to be contacted by email about this conversation. My details are kept for at most 90 days.", gonder: "Request answer", tamam: "We got your question and will reply by email.", hata: "Could not send. Please check your details.", vazgec: "Cancel" },
};

export default function ChatBox({ lng }: { lng: string }) {
  const [acik, setAcik] = useState(false);
  const [soru, setSoru] = useState("");
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([]);
  const [bekliyor, setBekliyor] = useState(false);
  const yol = usePathname();
  const konusma = useRef("");
  const [form, setForm] = useState<"kapali" | "acik" | "tamam">("kapali");
  const [ad, setAd] = useState("");
  const [email, setEmail] = useState("");
  const [onay, setOnay] = useState(false);
  const [formHata, setFormHata] = useState(false);
  const f = FORM[lng] || FORM.tr;
  // Cevaplanamayan son cevap ve ona ait soru
  const teklifSira = mesajlar.map((m) => !!m.teklif).lastIndexOf(true);
  const soruMetni = teklifSira > 0 ? mesajlar[teklifSira - 1].metin : "";
  // Yeni mesaj gelince liste en alta kayar
  const liste = useRef<HTMLDivElement>(null);
  useEffect(() => {
    liste.current?.scrollTo({ top: liste.current.scrollHeight });
  }, [mesajlar, bekliyor, form, acik]);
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
    let teklif = true; // hata olursa da iletişim öner
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: metin, lng, konusma: konusma.current, gecmis: mesajlar.slice(-6) }),
      });
      const data = await res.json();
      if (res.ok) {
        cevap = data.answer.replace(/\*\*/g, "");
        teklif = data.teklif === true;
      }
    } catch {}

    setMesajlar((m) => [...m, { kim: "asistan", metin: cevap, teklif }]);
    if (teklif) setForm((d) => (d === "tamam" ? "kapali" : d));
    setBekliyor(false);
  };

  const iletisimGonder = async (e: any) => {
    e.preventDefault();
    setFormHata(false);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/chat/iletisim`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ad, email, onay, lng, soru: soruMetni, konusma: konusma.current }),
      });
      if (!res.ok) throw new Error();
      setForm("tamam");
    } catch {
      setFormHata(true);
    }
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

          <div ref={liste} className="h-64 overflow-y-auto space-y-2 mb-3 text-sm">
            {mesajlar.map((m, i) => (
              <Fragment key={i}>
                <p className={`p-2 rounded-lg whitespace-pre-wrap ${m.kim === "siz" ? "bg-[#2D4A43] text-white ml-8" : "bg-gray-100 mr-8"}`}>
                  {m.metin}
                </p>
                {i === teklifSira && form === "kapali" && (
                  <div className="mr-8 border-2 border-[#2D4A43] rounded-lg p-2">
                    <p className="mb-2">{f.kutu}</p>
                    <button type="button" onClick={() => setForm("acik")} className="w-full bg-[#2D4A43] text-white p-2 rounded-lg font-semibold">
                      {f.soru}
                    </button>
                  </div>
                )}
              </Fragment>
            ))}
            {bekliyor && <p className="text-gray-400">{t.bekle}</p>}
          </div>

          {form === "tamam" && <p className="text-xs text-green-700 mb-2">{f.tamam}</p>}
          {form === "acik" && (
            <form onSubmit={iletisimGonder} className="space-y-2 mb-3 text-sm border-t pt-2">
              <p className="text-xs text-gray-600">{f.sizin} <b>“{soruMetni}”</b></p>
              <input required value={ad} onChange={(e) => setAd(e.target.value)} placeholder={f.ad} maxLength={100} className="w-full border rounded-lg p-2" />
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={f.email} maxLength={200} className="w-full border rounded-lg p-2" />
              <label className="flex gap-2 text-xs text-gray-600">
                <input required type="checkbox" checked={onay} onChange={(e) => setOnay(e.target.checked)} />
                <span>{f.onay}</span>
              </label>
              <PrivacyNotice lng={lng} />
              {formHata && <p className="text-xs text-red-600">{f.hata}</p>}
              <button className="w-full bg-[#2D4A43] text-white p-2 rounded-lg">{f.gonder}</button>
              <button type="button" onClick={() => setForm("kapali")} className="w-full text-xs text-gray-500 underline">{f.vazgec}</button>
            </form>
          )}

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
