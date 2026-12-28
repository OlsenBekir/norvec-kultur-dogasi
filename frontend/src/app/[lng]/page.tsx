import { SUNUCU_API_URL } from "../../lib/api";
import Link from "next/link";
import { getDictionary } from "../../get-dictionary";
import { Locale } from "../../i18n-config";

interface Tour {
  _id: string;
  tourDirection: string;
  title: { [key: string]: string };
  description: { [key: string]: string };
  durationDays: number;
  price: number;
  currency: string;
  destinations: string[];
}

// Backend'den turları çeken fonksiyon
async function getTours(): Promise<Tour[]> {
  try {
    const res = await fetch(`${SUNUCU_API_URL}/api/tours`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Veriler alınamadı");
    return res.json();
  } catch (error) {
    console.error("API hatası:", error);
    return [];
  }
}

interface PageProps {
  params: Promise<{ lng: Locale }> | { lng: Locale };
}

export default async function Home({ params }: PageProps) {
  const resolvedParams = await params;
  const lng = resolvedParams.lng;

  // Sözlüğü ve turları çekiyoruz
  const dict = await getDictionary(lng);
  const allTours = await getTours();

  // Kesin ve Garantili Filtreleme Mantığı
  const filteredTours = allTours.filter((tour) => {
    const direction = tour.tourDirection
      ? String(tour.tourDirection).toUpperCase()
      : "";

    if (lng === "tr") {
      // Türkçe sayfada sadece Türkiye'den Norveç'e giden turlar
      return direction === "TR_TO_NO";
    } else {
      // Norveççe veya İngilizce sayfalarda Norveçlilerin Türkiye'ye geleceği turlar
      return direction === "NO_TO_TR";
    }
  });

  return (
    <main className="min-h-screen bg-[#F8F9FA]">
      {/* NAVİGASYON BAR (SAĞ ÜST KÖŞEDE DİLLER DAHİL) */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center bg-white border-b border-gray-100 shadow-sm rounded-b-xl">
        <div className="text-xl font-bold tracking-wider text-[#2D4A43]">
          {dict.nav.title}
        </div>

        <div className="flex items-center space-x-8">
          {/* Sayfa Menü Linkleri */}
          <div className="space-x-6 text-sm font-medium text-[#1A252C]">
            <Link href={`/${lng}`} className="hover:text-[#2D4A43] transition">
              {dict.nav.home}
            </Link>
            <Link href="#turlar" className="hover:text-[#2D4A43] transition">
              {dict.nav.packages}
            </Link>
          </div>

          {/* DİL SEÇENEKLERİ BUTONLARI */}
          <div className="border-l border-gray-200 pl-6 flex items-center space-x-2 text-xs font-bold tracking-wider">
            <Link
              href="/tr"
              className={`px-2.5 py-1 rounded-md transition ${lng === "tr" ? "bg-[#2D4A43] text-white" : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"}`}
            >
              TR
            </Link>
            <Link
              href="/no"
              className={`px-2.5 py-1 rounded-md transition ${lng === "no" ? "bg-[#2D4A43] text-white" : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"}`}
            >
              NO
            </Link>
            <Link
              href="/en"
              className={`px-2.5 py-1 rounded-md transition ${lng === "en" ? "bg-[#2D4A43] text-white" : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"}`}
            >
              EN
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <span className="text-xs font-bold tracking-widest text-[#2D4A43] uppercase bg-emerald-100 px-3 py-1 rounded-full mb-4 inline-block">
          {dict.hero.badge}
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-[#1A252C] max-w-4xl tracking-tight mx-auto mb-6">
          {dict.hero.title}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          {dict.hero.desc}
        </p>
      </section>

      {/* TUR LİSTESİ */}
      <section
        id="turlar"
        className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-200"
      >
        <h2 className="text-3xl font-bold text-[#1A252C] mb-2 text-center md:text-left">
          {dict.tours.title}
        </h2>
        <p className="text-gray-500 mb-10 text-center md:text-left">
          {dict.tours.desc}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => (
            <div
              key={tour._id}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition duration-300"
            >
              <div>
                <span className="text-xs font-semibold tracking-wider text-gray-500 bg-gray-100 px-2.5 py-1 rounded">
                  {tour.durationDays}{" "}
                  {lng === "tr" ? "Gün" : lng === "no" ? "Dager" : "Days"}
                </span>

                {/* Kullanıcının diline göre dinamik başlık */}
                <h3 className="text-xl font-bold text-[#1A252C] mt-4 mb-2">
                  {tour.title[lng] || tour.title["tr"]}
                </h3>

                {/* Kullanıcının diline göre dinamik açıklama */}
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {tour.description[lng] || tour.description["tr"]}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {tour.destinations.map((dest, i) => (
                    <span
                      key={i}
                      className="text-xs bg-emerald-50 text-[#2D4A43] px-2 py-0.5 rounded-md font-medium"
                    >
                      📍 {dest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mt-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400 block font-medium">
                    {dict.tours.fromPrice}
                  </span>
                  <span className="text-xl font-extrabold text-[#1A252C]">
                    {tour.price.toLocaleString("tr-TR")} {tour.currency}
                  </span>
                </div>

                <Link
                  href={`/${lng}/turlar/${tour._id}`}
                  className="bg-[#2D4A43] text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:bg-[#1A252C] transition block text-center"
                >
                  {dict.tours.viewDetails}
                </Link>
              </div>
            </div>
          ))}

          {filteredTours.length === 0 && (
            <div className="text-center col-span-full text-gray-500 py-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-lg font-medium mb-1">
                📭 {dict.tours.noTours}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
