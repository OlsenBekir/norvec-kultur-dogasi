"use client";

import type { IletisimKaydi, SoruKaydi } from "../../../../lib/tipler";
import { API_URL } from "../../../../lib/api";
import { useEffect, useState } from "react";
import { adminFetch } from "../../../../lib/adminFetch";

const API = `${API_URL}/api/chat`;

async function al(yol: string) {
  const res = await adminFetch(`${API}/${yol}`);
  if (!res.ok) throw new Error("Veriler alınamadı");
  return res.json();
}

export default function SorularPage() {
  const [kayitlar, setKayitlar] = useState<SoruKaydi[]>([]);
  const [iletisimler, setIletisimler] = useState<IletisimKaydi[]>([]);
  const [durum, setDurum] = useState("Yükleniyor…");

  useEffect(() => {
    (async () => {
      try {
        const sorular = await al("kayitlar");
        const kisiler = await al("iletisim");
        setKayitlar(sorular);
        setIletisimler(kisiler);
        setDurum(sorular.length || kisiler.length ? "" : "Henüz soru yok.");
      } catch (err) {
        setDurum(err instanceof Error ? err.message : "Bir hata oluştu");
      }
    })();
  }, []);

  const sil = async (id: string) => {
    if (!window.confirm("İletişim bilgisi kalıcı olarak silinsin mi?")) return;
    const res = await adminFetch(`${API}/iletisim/${id}`, { method: "DELETE" });
    if (res.ok) setIletisimler((l) => l.filter((x) => x._id !== id));
    else window.alert("Silinemedi");
  };

  // Liste en yeniden eskiye gelir; konuşma içinde eskiden yeniye gösterilir
  const gruplar = new Map<string, SoruKaydi[]>();
  for (const k of kayitlar) {
    const no = k.konusma || k._id;
    gruplar.set(no, [k, ...(gruplar.get(no) || [])]);
  }
  // Sorusu listede olmayan iletişim kayıtları da görünsün
  for (const i of iletisimler) if (!gruplar.has(i.konusma)) gruplar.set(i.konusma, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-10">
      <h1 className="text-3xl font-bold mb-8">💬 Sorular</h1>
      {durum && <p>{durum}</p>}
      <div className="space-y-6">
        {[...gruplar].map(([no, liste]) => (
          <div key={no} className="bg-white p-5 rounded-2xl border border-gray-200">
            <p className="text-xs text-gray-400 mb-3">
              Konuşma {no.length <= 12 ? no.toUpperCase() : "-"}
              {liste[0] && ` · ${new Date(liste[0].createdAt).toLocaleString()} · ${liste[0].lng}`}
            </p>
            {iletisimler
              .filter((i) => i.konusma === no)
              .map((i) => (
                <div key={i._id} className="flex flex-wrap items-center gap-3 bg-green-50 rounded-lg p-3 mb-3 text-sm">
                  <span className="font-semibold">{i.ad}</span>
                  <a href={`mailto:${i.email}`} className="underline">{i.email}</a>
                  <span className="text-gray-400">onay: {new Date(i.createdAt).toLocaleDateString()}</span>
                  <button onClick={() => sil(i._id)} className="ml-auto text-red-600">Sil</button>
                  {i.soru && <p className="w-full">Cevap bekleyen soru: <b>{i.soru}</b></p>}
                </div>
              ))}
            {liste.map((k) => (
              <div key={k._id} className="mb-4">
                <p className="font-semibold">{k.soru}</p>
                <p className="text-gray-600 whitespace-pre-wrap">{k.cevap}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
