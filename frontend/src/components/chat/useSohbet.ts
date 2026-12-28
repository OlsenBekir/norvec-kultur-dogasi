// Mesajların durumu ve soru gönderme
import { useRef, useState } from "react";
import { soruSor } from "./sohbetApi";
import type { Mesaj } from "./tipler";

export function useSohbet(lng: string, hataMetni: string, teklifGelince: () => void) {
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([]);
  const [bekliyor, setBekliyor] = useState(false);
  const konusma = useRef("");

  // Cevaplanamayan son cevap ve ona ait soru
  const teklifSira = mesajlar.map((m) => !!m.teklif).lastIndexOf(true);
  const teklifSorusu = teklifSira > 0 ? mesajlar[teklifSira - 1].metin : "";

  const sor = async (metin: string) => {
    // İsimsiz, rastgele konuşma numarası
    if (!konusma.current) konusma.current = Math.random().toString(36).slice(2, 8);

    setMesajlar((m) => [...m, { kim: "siz", metin }]);
    setBekliyor(true);

    let cevap = hataMetni;
    let teklif = true; // hata olursa da iletişim öner
    try {
      const veri = await soruSor({ message: metin, lng, konusma: konusma.current, gecmis: mesajlar.slice(-6) });
      cevap = veri.answer.replace(/\*\*/g, "");
      teklif = veri.teklif === true;
    } catch {}

    setMesajlar((m) => [...m, { kim: "asistan", metin: cevap, teklif }]);
    if (teklif) teklifGelince();
    setBekliyor(false);
  };

  return { mesajlar, bekliyor, sor, teklifSira, teklifSorusu, konusmaNo: () => konusma.current };
}
