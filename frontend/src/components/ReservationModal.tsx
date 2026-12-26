"use client";

import { useState } from "react";
import PrivacyNotice from "./PrivacyNotice";

export default function ReservationModal({ tour, lng }: any) {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    startDate: "",
    guests: 1,
    note: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e: any) => {
    e.preventDefault();

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001"}/api/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
        tourId: tour._id,
        tourTitle: tour.title[lng] || tour.title.tr,
        userLocale: lng,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Error");
      return;
    }
    alert("Sent!");
    setOpen(false);
  };

  return (
    <>
      {/* ✅ BUTON (ESKİ TASARIM KORUNDU) */}
      <button
        onClick={() => setOpen(true)}
        className="bg-[#2D4A43] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#1A252C] transition shadow-sm w-full sm:w-auto text-center"
      >
        {lng === "tr"
          ? "Rezervasyon Talebi Oluştur"
          : lng === "no"
            ? "Send Bestillingsforespørsel"
            : "Create Reservation Request"}
      </button>

      {/* ✅ MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
            {/* ❌ KAPAT */}
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-black text-xl"
            >
              ✕
            </button>

            {/* ✅ BAŞLIK */}
            <h2 className="text-2xl font-bold mb-6 text-[#1A252C]">
              {lng === "tr"
                ? "Rezervasyon Talebi"
                : lng === "no"
                  ? "Bestilling"
                  : "Reservation"}
            </h2>

            {/* ✅ FORM */}
            <form onSubmit={submit} className="flex flex-col gap-3">
              <input
                name="fullName"
                placeholder={
                  lng === "tr"
                    ? "Ad Soyad"
                    : lng === "no"
                      ? "Fullt navn"
                      : "Full Name"
                }
                onChange={handleChange}
                required
                className="border border-gray-200 p-3 rounded-lg focus:border-[#2D4A43] outline-none"
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                required
                className="border border-gray-200 p-3 rounded-lg focus:border-[#2D4A43] outline-none"
              />

              <input
                name="phone"
                placeholder={
                  lng === "tr" ? "Telefon" : lng === "no" ? "Telefon" : "Phone"
                }
                onChange={handleChange}
                required
                className="border border-gray-200 p-3 rounded-lg focus:border-[#2D4A43] outline-none"
              />

              <input
                name="startDate"
                type="date"
                onChange={handleChange}
                required
                className="border border-gray-200 p-3 rounded-lg focus:border-[#2D4A43] outline-none"
              />

              <input
                name="guests"
                type="number"
                min="1"
                defaultValue={1}
                onChange={handleChange}
                className="border border-gray-200 p-3 rounded-lg focus:border-[#2D4A43] outline-none"
              />

              <textarea
                name="note"
                placeholder={
                  lng === "tr"
                    ? "Not (opsiyonel)"
                    : lng === "no"
                      ? "Notat"
                      : "Note (optional)"
                }
                onChange={handleChange}
                className="border border-gray-200 p-3 rounded-lg focus:border-[#2D4A43] outline-none"
              />

              <button className="mt-4 bg-[#2D4A43] text-white p-3 rounded-lg font-semibold hover:bg-[#1A252C] transition">
                {lng === "tr" ? "Gönder" : lng === "no" ? "Send" : "Submit"}
              </button>
              <PrivacyNotice lng={lng} />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
