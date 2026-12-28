"use client";

import { API_URL } from "../lib/api";
import { adminFetch } from "../lib/adminFetch";

export default function DeleteReservation({ id, setData }: any) {
  const sil = async () => {
    if (!window.confirm("Bu rezervasyon kalıcı olarak silinsin mi?")) return;

    try {
      const url = `${API_URL}/api/reservations/${id}`;
      const res = await adminFetch(url, { method: "DELETE" });
      if (!res.ok) throw new Error("Silinemedi");
      setData((prev: any[]) => prev.filter((item) => item._id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <button onClick={sil} className="mt-3 text-sm text-red-600 underline">
      Kaydı sil
    </button>
  );
}
