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

type CokDilli = { [dil: string]: string };

export type Tur = {
  _id: string;
  tourDirection: string;
  title: CokDilli;
  description: CokDilli;
  durationDays: number;
  nights?: number;
  price: number;
  currency: string;
  destinations: string[];
  itinerary: { dayNumber: number; dayTitle: CokDilli; dayText: CokDilli }[];
};

export type Rezervasyon = {
  _id: string;
  tourTitle: string;
  fullName: string;
  email: string;
  phone: string;
  startDate?: string;
  guests: number;
  userLocale: string;
  note?: string;
  status?: "PENDING" | "CONFIRMED" | "CANCELLED";
  createdAt: string;
};
