import { SIRKET, EPOSTA } from "../lib/sirket";

const METIN: Record<string, { baslik: string; metin: string }> = {
  tr: {
    baslik: "Kişisel verilerinizi nasıl kullanıyoruz?",
    metin: `Sorumlu: ${SIRKET}. Adınızı, e-postanızı, telefonunuzu ve rezervasyon bilgilerinizi yalnızca talebinizi yanıtlamak ve turu düzenlemek için kullanırız (dayanak: sözleşme öncesi adımlar ve sözleşmenin yerine getirilmesi). Tur tarihinden 12 ay sonra sileriz. Verilerinizi görme, düzeltme ve sildirme hakkınız vardır: ${EPOSTA}. Datatilsynet'e şikâyet edebilirsiniz. Lütfen not alanına sağlık bilgisi yazmayın. Sohbetteki iletişim formu: onayınızla adınızı ve e-postanızı size dönmek için en fazla 90 gün saklarız. Sorunuz, adınız ve e-postanız bize Gmail (Google) üzerinden de iletilir. Onayınızı istediğiniz zaman geri çekebilirsiniz.`,
  },
  en: {
    baslik: "How do we use your personal data?",
    metin: `Controller: ${SIRKET}. We use your name, email, phone number and booking details only to answer your request and arrange the tour (legal basis: steps before and performance of a contract). We delete them 12 months after the tour date. You may access, correct or delete your data: ${EPOSTA}. You may complain to Datatilsynet. Please do not write health information in the note field. Chat contact form: with your consent we keep your name and email for at most 90 days to get back to you. Your question, name and email are also sent to us via Gmail (Google). You can withdraw your consent at any time.`,
  },
  no: {
    baslik: "Hvordan bruker vi personopplysningene dine?",
    metin: `Behandlingsansvarlig: ${SIRKET}. Vi bruker navn, e-post, telefon og bestillingsopplysninger kun for å svare på forespørselen og arrangere turen (grunnlag: tiltak før og oppfyllelse av en avtale). Vi sletter dem 12 måneder etter turdatoen. Du har rett til innsyn, retting og sletting: ${EPOSTA}. Du kan klage til Datatilsynet. Ikke skriv helseopplysninger i merknadsfeltet. Kontaktskjemaet i chatten: med ditt samtykke lagrer vi navn og e-post i maks 90 dager for å svare deg. Spørsmålet, navnet og e-posten din sendes også til oss via Gmail (Google). Du kan når som helst trekke samtykket tilbake.`,
  },
};

export default function PrivacyNotice({ lng }: { lng: string }) {
  const t = METIN[lng] || METIN.tr;
  return (
    <details className="text-xs text-gray-500">
      <summary className="cursor-pointer underline">{t.baslik}</summary>
      <p className="mt-2 max-h-32 overflow-y-auto">{t.metin}</p>
    </details>
  );
}
