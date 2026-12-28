"use client";

import { API_URL } from "../../../lib/api";
import type { Rezervasyon } from "../../../lib/tipler";
import { useEffect, useState } from "react";
import ReservationActions from "../../../components/ReservationActions";
import { adminFetch } from "../../../lib/adminFetch";
import DeleteReservation from "../../../components/DeleteReservation";

export default function AdminPage() {
  const [data, setData] = useState<Rezervasyon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetch(`${API_URL}/api/reservations`)
      .then((res) => {
        if (!res.ok) throw new Error("Rezervasyonlar alınamadı");
        return res.json();
      })
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        alert(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-10 text-lg">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-10">
      <h1 className="text-3xl font-bold mb-8">📊 Reservations</h1>

      <div className="space-y-5">
        {data.map((r) => (
          <div
            key={r._id}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200"
          >
            {/* TUR */}
            <h2 className="text-lg font-bold text-[#1A252C]">{r.tourTitle}</h2>
            {/* TARİH */}
            <p className="text-xs text-gray-400 mt-1">
              {new Date(r.createdAt).toLocaleString()}
            </p>
            {/* DETAY */}
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <p>👤 {r.fullName}</p>
              <p>📧 {r.email}</p>
              <p>📞 {r.phone}</p>
              <p>📅 {r.startDate?.slice(0, 10)}</p>
              <p>👥 {r.guests} kişi</p>
              <p>🌍 {r.userLocale}</p>
            </div>
            {/* NOT */}
            {r.note && (
              <p className="mt-3 text-sm text-gray-600">📝 {r.note}</p>
            )}
            {/* STATUS */}
            <div className="mt-4">
              <span
                className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  r.status === "CONFIRMED"
                    ? "bg-green-100 text-green-700"
                    : r.status === "CANCELLED"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {r.status || "PENDING"}
              </span>
            </div>
            {/* ✅ ✅ BUTONLAR BURADA */}
            <DeleteReservation id={r._id} setData={setData} />
            <ReservationActions id={r._id} setData={setData} />
          </div>
        ))}
      </div>
    </div>
  );
}
