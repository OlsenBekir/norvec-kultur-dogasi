"use client";

import { API_URL } from "../lib/api";
import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Tur } from "../lib/tipler";
import PrivacyNotice from "./PrivacyNotice";

const HATALAR: Record<string, { en: string; no: string }> = {
  "Ad geçersiz": { en: "Please enter your full name", no: "Skriv inn fullt navn" },
  "E-posta geçersiz": { en: "Invalid email address", no: "Ugyldig e-postadresse" },
  "Telefon geçersiz": { en: "Invalid phone number", no: "Ugyldig telefonnummer" },
  "Tarih geçersiz veya geçmişte": { en: "Please choose a future date", no: "Velg en dato frem i tid" },
  "Kişi sayısı 1-20 olmalı": { en: "Number of guests must be 1-20", no: "Antall personer må være 1-20" },
  "Not çok uzun": { en: "The note is too long", no: "Notatet er for langt" },
  "Çok fazla istek. Biraz sonra tekrar deneyin.": {
    en: "Too many requests. Please try again later.",
    no: "For mange forespørsler. Prøv igjen senere.",
  },
};

export default function ReservationModal({ tour, lng }: { tour: Tur; lng: string }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const t = (tr: string, no: string, en: string) =>
    lng === "tr" ? tr : lng === "no" ? no : en;

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    startDate: "",
    guests: 1,
    note: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const close = () => {
    setOpen(false);
    setSent(false);
    setForm({ fullName: "", email: "", phone: "", startDate: "", guests: 1, note: "" });
  };

  const hata = (mesaj?: string) => {
    if (lng === "tr" && mesaj) return mesaj;
    const ceviri = mesaj ? HATALAR[mesaj] : undefined;
    if (ceviri) return lng === "no" ? ceviri.no : ceviri.en;
    return t("Bir hata oluştu", "Noe gikk galt", "Something went wrong");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/reservations`, {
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
        alert(hata(data.message));
        return;
      }
      setSent(true);
    } catch {
      alert(hata());
    }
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
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 relative">
            {/* ❌ KAPAT */}
            <button
              onClick={close}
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
            {sent ? (
              <div className="text-center py-6">
                <p className="text-lg font-semibold mb-2">
                  {t("Talebiniz alındı ✅", "Forespørselen er mottatt ✅", "Request received ✅")}
                </p>
                <p className="text-gray-600 mb-6">
                  {t(
                    "En kısa sürede sizinle iletişime geçeceğiz. Bu henüz kesin rezervasyon değildir.",
                    "Vi kontakter deg så snart som mulig. Dette er ikke en bekreftet bestilling ennå.",
                    "We will contact you as soon as possible. This is not a confirmed booking yet.",
                  )}
                </p>
                <button onClick={close} className="bg-[#2D4A43] text-white px-6 py-3 rounded-lg font-semibold">
                  {t("Kapat", "Lukk", "Close")}
                </button>
              </div>
            ) : (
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
                placeholder={t("E-posta", "E-post", "Email")}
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

              <label htmlFor="startDate" className="text-sm text-gray-600 -mb-2">
                {t("Tura başlamak istediğiniz tarih", "Ønsket startdato", "Preferred start date")}
              </label>
              <input
                id="startDate"
                name="startDate"
                type="date"
                min={new Date().toLocaleDateString("sv-SE")}
                onChange={handleChange}
                required
                className="border border-gray-200 p-3 rounded-lg focus:border-[#2D4A43] outline-none"
              />

              <label htmlFor="guests" className="text-sm text-gray-600 -mb-2">
                {t("Kişi sayısı", "Antall personer", "Number of guests")}
              </label>
              <input
                id="guests"
                name="guests"
                type="number"
                min="1"
                max="20"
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
            )}
          </div>
        </div>
      )}
    </>
  );
}
