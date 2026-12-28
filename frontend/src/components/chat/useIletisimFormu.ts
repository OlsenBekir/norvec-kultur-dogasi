// İletişim formunun durumu; form kapansa da yazılanlar kaybolmaz
import { useState, type FormEvent } from "react";
import { iletisimKaydet } from "./sohbetApi";
import type { FormDurumu } from "./tipler";

export function useIletisimFormu(lng: string) {
  const [durum, setDurum] = useState<FormDurumu>("kapali");
  const [ad, setAd] = useState("");
  const [email, setEmail] = useState("");
  const [onay, setOnay] = useState(false);
  const [hata, setHata] = useState(false);

  const gonder = async (e: FormEvent, soru: string, konusma: string) => {
    e.preventDefault();
    setHata(false);
    try {
      await iletisimKaydet({ ad, email, onay, lng, soru, konusma });
      setDurum("tamam");
    } catch {
      setHata(true);
    }
  };

  // Yeni bir cevapsız soru gelirse kutu yeniden gösterilebilsin
  const yenidenAc = () => setDurum((d) => (d === "tamam" ? "kapali" : d));

  return { durum, setDurum, ad, setAd, email, setEmail, onay, setOnay, hata, gonder, yenidenAc };
}
