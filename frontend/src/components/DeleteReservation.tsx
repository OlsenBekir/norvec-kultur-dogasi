"use client";

import { API_URL } from "../lib/api";
import type { Dispatch, SetStateAction } from "react";
import type { Rezervasyon } from "../lib/tipler";
import { adminFetch } from "../lib/adminFetch";

type Props = { id: string; setData: Dispatch<SetStateAction<Rezervasyon[]>> };

export default function DeleteReservation({ id, setData }: Props) {
  const sil = async () => {
    if (!window.confirm("Bu rezervasyon kalıcı olarak silinsin mi?")) return;

    try {
      const url = `${API_URL}/api/reservations/${id}`;
      const res = await adminFetch(url, { method: "DELETE" });
      if (!res.ok) throw new Error("Silinemedi");
      setData((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Silinemedi");
    }
  };

  return (
    <button onClick={sil} className="mt-3 text-sm text-red-600 underline">
      Kaydı sil
    </button>
  );
}
