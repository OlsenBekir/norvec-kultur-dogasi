// Sohbetin arka uçla konuştuğu tek yer
import { API_URL } from "../../lib/api";
import type { Mesaj } from "./tipler";

async function gonder(yol: string, govde: object) {
  const res = await fetch(`${API_URL}/api/chat${yol}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(govde),
  });
  if (!res.ok) throw new Error(`İstek başarısız: ${res.status}`);
  return res.json();
}

export const soruSor = (govde: { message: string; lng: string; konusma: string; gecmis: Mesaj[] }) =>
  gonder("", govde) as Promise<{ answer: string; teklif?: boolean }>;

export const iletisimKaydet = (govde: { ad: string; email: string; onay: boolean; lng: string; soru: string; konusma: string }) =>
  gonder("/iletisim", govde);
