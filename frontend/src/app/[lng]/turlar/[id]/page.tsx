import { SUNUCU_API_URL } from "../../../../lib/api";
import Link from "next/link";
import { getDictionary } from "../../../../get-dictionary";
import { Locale } from "../../../../i18n-config";

// ✅ YENİ EKLEDİĞİMİZ IMPORT
import ReservationModal from "../../../../components/ReservationModal";

interface ItineraryItem {
  dayNumber: number;
  dayTitle: { [key: string]: string };
  dayText: { [key: string]: string };
}

interface Tour {
  _id: string;
  tourDirection: string;
  title: { [key: string]: string };
  description: { [key: string]: string };
  durationDays: number;
  price: number;
  currency: string;
  destinations: string[];
  itinerary: ItineraryItem[];
}

async function getTourDetail(id: string): Promise<Tour | null> {
  try {
    const res = await fetch(`${SUNUCU_API_URL}/api/tours/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Detay API hatası:", error);
    return null;
  }
}

interface PageProps {
  params: Promise<{ lng: Locale; id: string }> | { lng: Locale; id: string };
}

export default async function TourDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { lng, id } = resolvedParams;

  const dict = await getDictionary(lng);
  const tour = await getTourDetail(id);

  if (!tour) {
    return (
      <main className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border text-center max-w-md">
          <h2 className="text-2xl font-bold text-red-600 mb-2">
            {lng === "tr"
              ? "Tur Bulunamadı"
              : lng === "no"
                ? "Tur ikke funnet"
                : "Tour Not Found"}
          </h2>

          <p className="text-gray-500 mb-6">
            {lng === "tr"
              ? "Aradığınız tur paketi bulunamadı."
              : lng === "no"
                ? "Turpakken ble ikke funnet."
                : "Tour not found."}
          </p>

          <Link
            href={`/${lng}`}
            className="bg-[#2D4A43] text-white px-5 py-2 rounded-lg"
          >
            ← {dict.nav.home}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F9FA] pb-24">
      {/* NAV */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center bg-white border-b">
        <div className="text-xl font-bold text-[#2D4A43]">{dict.nav.title}</div>

        <div className="flex items-center gap-4 text-sm">
          <Link href={`/${lng}`}>← {dict.nav.home}</Link>
          {["tr", "no", "en"].map((dil) => (
            <Link
              key={dil}
              href={`/${dil}/turlar/${id}`}
              className={dil === lng ? "font-bold underline" : "text-gray-400"}
            >
              {dil.toUpperCase()}
            </Link>
          ))}
        </div>
      </nav>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto px-6 mt-12">
        <div className="bg-white rounded-2xl border p-8 shadow-sm">
          {/* INFO */}
          <span className="text-xs bg-gray-100 px-3 py-1 rounded mb-4 inline-block">
            {lng === "tr"
              ? `${tour.durationDays} Gün / ${tour.durationDays - 1} Gece`
              : lng === "no"
                ? `${tour.durationDays} dager / ${tour.durationDays - 1} netter`
                : `${tour.durationDays} Days / ${tour.durationDays - 1} Nights`}
          </span>

          <h1 className="text-3xl font-bold mb-4">
            {tour.title[lng] || tour.title.tr}
          </h1>

          <p className="mb-6 text-gray-600">
            {tour.description[lng] || tour.description.tr}
          </p>

          {/* DESTINATIONS */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tour.destinations.map((d, i) => (
              <span key={i} className="bg-gray-100 px-3 py-1 rounded">
                {d}
              </span>
            ))}
          </div>

          {/* PRICE + ✅ MODAL */}
          <div className="border-t border-b py-6 my-8 flex justify-between items-center">
            <div>
              <span className="text-xs text-gray-400 block">
                {dict.tours.fromPrice}
              </span>
              <span className="text-2xl font-bold">
                {tour.price.toLocaleString(
                  lng === "tr" ? "tr-TR" : lng === "no" ? "nb-NO" : "en-GB",
                )}{" "}
                {tour.currency}
              </span>
            </div>

            {/* ✅ ESKİ BUTTON GİTTİ → YENİ COMPONENT */}
            <ReservationModal tour={tour} lng={lng} />
          </div>

          {/* ITINERARY */}
          {tour.itinerary?.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-6">
                {lng === "tr"
                  ? "Program"
                  : lng === "no"
                    ? "Program"
                    : "Itinerary"}
              </h2>

              <div className="space-y-6">
                {tour.itinerary.map((item) => (
                  <div key={item.dayNumber}>
                    <h3 className="font-bold">
                      {item.dayNumber}. {item.dayTitle[lng] || item.dayTitle.tr}
                    </h3>
                    <p className="text-gray-600">
                      {item.dayText[lng] || item.dayText.tr}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
