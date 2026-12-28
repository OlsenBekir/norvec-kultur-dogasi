export type SoruKaydi = {
  _id: string;
  konusma?: string;
  soru: string;
  cevap: string;
  lng: string;
  createdAt: string;
};

export type IletisimKaydi = {
  _id: string;
  konusma: string;
  ad: string;
  email: string;
  soru?: string;
  createdAt: string;
};
