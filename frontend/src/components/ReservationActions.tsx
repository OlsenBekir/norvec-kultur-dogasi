"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { adminFetch } from "../lib/adminFetch";

export default function ReservationActions({ id, setData }: any) {
  const [loading, setLoading] = useState(false);

  const updateStatus = async (status: string) => {
    setLoading(true);

    try {
      const res = await adminFetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/reservations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const updated = await res.json();

      // ✅ UI UPDATE
      setData((prev: any[]) =>
        prev.map((item) =>
          item._id === id ? { ...item, status: updated.status } : item,
        ),
      );

      // ✅ TOAST
      toast.success(
        status === "CONFIRMED"
          ? "Rezervasyon Onaylandı ✅"
          : "Rezervasyon İptal Edildi ❌",
      );
    } catch (err) {
      toast.error("Bir hata oluştu ❌");
    }

    setLoading(false);
  };

  return (
    <div className="mt-4 flex gap-2">
      <button
        disabled={loading}
        onClick={() => updateStatus("CONFIRMED")}
        className="bg-green-600 text-white px-4 py-1 rounded disabled:opacity-50"
      >
        {loading ? "..." : "✅ Onayla"}
      </button>

      <button
        disabled={loading}
        onClick={() => updateStatus("CANCELLED")}
        className="bg-red-500 text-white px-4 py-1 rounded disabled:opacity-50"
      >
        {loading ? "..." : "❌ İptal Et"}
      </button>
    </div>
  );
}
