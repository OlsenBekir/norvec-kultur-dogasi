"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "../../../../lib/adminFetch";

export default function SorularPage() {
  const [kayitlar, setKayitlar] = useState<any[]>([]);
  const [durum, setDurum] = useState("Yükleniyor…");

  useEffect(() => {
    adminFetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/chat/kayitlar`)
      .then((res) => {
        if (!res.ok) throw new Error("Sorular alınamadı");
        return res.json();
      })
      .then((veri) => {
        setKayitlar(veri);
        setDurum(veri.length ? "" : "Henüz soru yok.");
      })
      .catch((err) => setDurum(err.message));
  }, []);

  // Liste en yeniden eskiye gelir; konuşma içinde eskiden yeniye gösterilir
  const gruplar = new Map<string, any[]>();
  for (const k of kayitlar) {
    const no = k.konusma || k._id;
    gruplar.set(no, [k, ...(gruplar.get(no) || [])]);
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-10">
      <h1 className="text-3xl font-bold mb-8">💬 Sorular</h1>
      {durum && <p>{durum}</p>}
      <div className="space-y-6">
        {[...gruplar].map(([no, liste]) => (
          <div key={no} className="bg-white p-5 rounded-2xl border border-gray-200">
            <p className="text-xs text-gray-400 mb-3">
              Konuşma {liste[0].konusma?.toUpperCase() || "-"} · {new Date(liste[0].createdAt).toLocaleString()} · {liste[0].lng}
            </p>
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
