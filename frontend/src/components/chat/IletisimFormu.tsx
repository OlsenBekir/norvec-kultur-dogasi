import PrivacyNotice from "../PrivacyNotice";
import { FORM } from "./metinler";
import type { useIletisimFormu } from "./useIletisimFormu";

type Props = {
  lng: string;
  soru: string;
  konusmaNo: () => string;
  form: ReturnType<typeof useIletisimFormu>;
};

export default function IletisimFormu({ lng, soru, konusmaNo, form }: Props) {
  const f = FORM[lng] || FORM.tr;

  return (
    <form onSubmit={(e) => form.gonder(e, soru, konusmaNo())} className="space-y-2 mb-3 text-sm border-t pt-2">
      <p className="text-xs text-gray-600">{f.sizin} <b>“{soru}”</b></p>
      <input required value={form.ad} onChange={(e) => form.setAd(e.target.value)} placeholder={f.ad} maxLength={100} className="w-full border rounded-lg p-2" />
      <input required type="email" value={form.email} onChange={(e) => form.setEmail(e.target.value)} placeholder={f.email} maxLength={200} className="w-full border rounded-lg p-2" />
      <label className="flex gap-2 text-xs text-gray-600">
        <input required type="checkbox" checked={form.onay} onChange={(e) => form.setOnay(e.target.checked)} />
        <span>{f.onay}</span>
      </label>
      <PrivacyNotice lng={lng} />
      {form.hata && <p className="text-xs text-red-600">{f.hata}</p>}
      <button className="w-full bg-[#2D4A43] text-white p-2 rounded-lg">{f.gonder}</button>
      <button type="button" onClick={() => form.setDurum("kapali")} className="w-full text-xs text-gray-500 underline">{f.vazgec}</button>
    </form>
  );
}
