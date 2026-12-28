import { SIRKET, EPOSTA } from "../lib/sirket";

export default function Footer({ lng }: { lng: string }) {
  const iletisim = lng === "tr" ? "İletişim" : lng === "no" ? "Kontakt" : "Contact";

  return (
    <footer className="border-t bg-white px-6 py-8 text-center text-sm text-gray-500">
      <p className="font-semibold text-[#2D4A43]">{SIRKET}</p>
      <p>{iletisim}: {EPOSTA}</p>
      <p className="mt-2">© {new Date().getFullYear()} {SIRKET}</p>
    </footer>
  );
}
