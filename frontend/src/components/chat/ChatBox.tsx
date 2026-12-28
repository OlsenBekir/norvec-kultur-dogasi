"use client";

// Sohbet penceresi: parçaları bir araya getirir
import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import IletisimFormu from "./IletisimFormu";
import MesajListesi from "./MesajListesi";
import { FORM, YAZI } from "./metinler";
import { useIletisimFormu } from "./useIletisimFormu";
import { useSohbet } from "./useSohbet";

export default function ChatBox({ lng }: { lng: string }) {
  const t = YAZI[lng] || YAZI.tr;
  const f = FORM[lng] || FORM.tr;
  const yol = usePathname();
  const [acik, setAcik] = useState(false);
  const [soru, setSoru] = useState("");
  const form = useIletisimFormu(lng);
  const sohbet = useSohbet(lng, t.hata, form.yenidenAc);

  if (yol.includes("/admin")) return null;

  const gonder = (e: FormEvent) => {
    e.preventDefault();
    const metin = soru.trim();
    if (!metin || sohbet.bekliyor) return;
    setSoru("");
    sohbet.sor(metin);
  };

  if (!acik) {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <button onClick={() => setAcik(true)} className="bg-[#2D4A43] text-white px-5 py-3 rounded-full shadow-lg font-semibold">
          {t.ac}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="w-80 max-w-[90vw] bg-white border rounded-2xl shadow-2xl p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold text-[#2D4A43]">{t.baslik}</span>
          <button onClick={() => setAcik(false)} className="text-gray-400">✕</button>
        </div>
        <p className="text-xs text-gray-500 mb-3">{t.uyari}</p>

        <MesajListesi
          mesajlar={sohbet.mesajlar}
          bekliyor={sohbet.bekliyor}
          bekleMetni={t.bekle}
          teklifSira={sohbet.teklifSira}
          formDurumu={form.durum}
          kutuMetni={f.kutu}
          dugmeMetni={f.soru}
          teklifiKabulEt={() => form.setDurum("acik")}
        />

        {form.durum === "tamam" && <p className="text-xs text-green-700 mb-2">{f.tamam}</p>}
        {form.durum === "acik" && (
          <IletisimFormu lng={lng} soru={sohbet.teklifSorusu} konusmaNo={sohbet.konusmaNo} form={form} />
        )}

        <form onSubmit={gonder} className="flex gap-2">
          <input
            value={soru}
            onChange={(e) => setSoru(e.target.value)}
            placeholder={t.ornek}
            maxLength={500}
            className="flex-1 min-w-0 border rounded-lg p-2 text-sm"
          />
          <button disabled={sohbet.bekliyor} className="bg-[#2D4A43] text-white px-3 rounded-lg text-sm">
            {t.gonder}
          </button>
        </form>
      </div>
    </div>
  );
}
