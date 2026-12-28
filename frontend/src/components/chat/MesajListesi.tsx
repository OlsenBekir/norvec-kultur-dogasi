import { Fragment, useEffect, useRef } from "react";
import type { FormDurumu, Mesaj } from "./tipler";

type Props = {
  mesajlar: Mesaj[];
  bekliyor: boolean;
  bekleMetni: string;
  teklifSira: number;
  formDurumu: FormDurumu;
  kutuMetni: string;
  dugmeMetni: string;
  teklifiKabulEt: () => void;
};

export default function MesajListesi(p: Props) {
  const liste = useRef<HTMLDivElement>(null);

  // Yeni mesaj gelince liste en alta kayar
  useEffect(() => {
    liste.current?.scrollTo({ top: liste.current.scrollHeight });
  }, [p.mesajlar, p.bekliyor, p.formDurumu]);

  return (
    <div ref={liste} className="h-64 overflow-y-auto space-y-2 mb-3 text-sm">
      {p.mesajlar.map((m, i) => (
        <Fragment key={i}>
          <p className={`p-2 rounded-lg whitespace-pre-wrap ${m.kim === "siz" ? "bg-[#2D4A43] text-white ml-8" : "bg-gray-100 mr-8"}`}>
            {m.metin}
          </p>
          {i === p.teklifSira && p.formDurumu === "kapali" && (
            <div className="mr-8 border-2 border-[#2D4A43] rounded-lg p-2">
              <p className="mb-2">{p.kutuMetni}</p>
              <button type="button" onClick={p.teklifiKabulEt} className="w-full bg-[#2D4A43] text-white p-2 rounded-lg font-semibold">
                {p.dugmeMetni}
              </button>
            </div>
          )}
        </Fragment>
      ))}
      {p.bekliyor && <p className="text-gray-400">{p.bekleMetni}</p>}
    </div>
  );
}
