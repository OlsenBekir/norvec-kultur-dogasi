const mongoose = require("mongoose");
require("dotenv").config();
const Tour = require("./models/Tour");

const sampleTours = [
  // ==========================================
  // TURKISH CUSTOMERS TO NORWAY (TR_TO_NO)
  // ==========================================
  {
    tourDirection: "TR_TO_NO",
    title: {
      tr: "Grimstad ve Güney Norveç Yaz Rüyası",
      en: "Grimstad & South Norway Summer Dream",
      no: "Grimstad og Sør-Norge Sommerdrøm",
    },
    description: {
      tr: "Ibsen’in ve güneşin şehri Grimstad'da yerel kültür, İskandinav beyazı evler ve tekne turu.",
      en: "Local culture, Nordic white houses, and boat tours in Grimstad, the town of Ibsen and sun.",
      no: "Lokal kultur, nordiske hvite hus og båttur i Grimstad, byen til Ibsen og sol.",
    },
    durationDays: 4,
    price: 35000,
    currency: "TRY",
    destinations: ["Grimstad", "Kristiansand", "Arendal"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Norveç'e Varış ve Grimstad'a Geçiş",
          en: "Arrival in Norway & Transfer to Grimstad",
          no: "Ankomst i Norge og overføring til Grimstad",
        },
        dayText: {
          tr: "Kristiansand havalimanında karşılama ve Grimstad'daki butik otelimize yerleşme.",
          en: "Welcome at Kristiansand airport and check-in at our boutique hotel in Grimstad.",
          no: "Velkommen på Kristiansand lufthavn og innsjekking på vårt herlige hotell i Grimstad.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Ibsen'in İzinde Grimstad Kültür Turu",
          en: "Grimstad Culture Tour in Ibsen's Footsteps",
          no: "Grimstad kulturtur i Ibsens fotspor",
        },
        dayText: {
          tr: "Grimstad sokaklarında yürüyüş, Ibsen Müzesi ziyareti ve yerel kahveciler.",
          en: "Walking through the streets of Grimstad, visiting the Ibsen Museum and local coffee shops.",
          no: "Vandring i Grimstads gater, besøk på Ibsenhuset og lokale kaffebarer.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Takımadalar (Skjærgård) Tekne Turu",
          en: "Archipelago (Skjærgård) Boat Tour",
          no: "Skjærgård båttur",
        },
        dayText: {
          tr: "Norveçlilerin yazlık rotası olan adalarda harika bir tekne turu ve deniz ürünleri akşam yemeği.",
          en: "A wonderful boat tour around the islands and a seafood dinner.",
          no: "En herlig båttur rundt øyene og sjømatmiddag.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: { tr: "Geri Dönüş", en: "Return Journey", no: "Hjemreise" },
        dayText: {
          tr: "Serbest zaman ve havalimanına transfer.",
          en: "Free time and airport transfer.",
          no: "Fritid og transport til flyplassen.",
        },
      },
    ],
  },
  {
    tourDirection: "TR_TO_NO",
    title: {
      tr: "Ekonomik Fiyort Hızlı Turu",
      en: "Budget Fjord Express Tour",
      no: "Økonomisk Fjord Ekspresstur",
    },
    description: {
      tr: "Vakti kısıtlı olanlar için en popüler fiyortları ve doğayı bütçe dostu keşfetme fırsatı.",
      en: "An affordable opportunity to explore the most popular fjords and nature for those with limited time.",
      no: "En rimelig mulighet til å utforske de mest populære fjordene og naturen for de med begrenset tid.",
    },
    durationDays: 3,
    price: 28000,
    currency: "TRY",
    destinations: ["Oslo", "Flåm"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Oslo Buluşma",
          en: "Meeting in Oslo",
          no: "Møte i Oslo",
        },
        dayText: {
          tr: "Oslo'da merkez otelde toplanma ve kısa şehir turu.",
          en: "Gathering at the central hotel in Oslo and a short city tour.",
          no: "Samling på sentralt hotell i Oslo og en kort bytur.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Efsanevi Flåm Treni ve Fiyort",
          en: "Legendary Flåm Railway & Fjord",
          no: "Den legendariske Flåmsbana og Fjorden",
        },
        dayText: {
          tr: "Dünyanın en güzel tren rotasıyla Flåm'a gidiş ve fiyort gezisi.",
          en: "Journey to Flåm via the world's most beautiful train route and a fjord cruise.",
          no: "Reise til Flåm via verdens vakreste togstrekning og et fjordcruise.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Dönüş Yolculuğu",
          en: "Return Journey",
          no: "Hjemreise",
        },
        dayText: {
          tr: "Oslo'ya dönüş ve Türkiye uçuşu.",
          en: "Return to Oslo and flight to Turkey.",
          no: "Retur til Oslo og fly til Tyrkia.",
        },
      },
    ],
  },
  {
    tourDirection: "TR_TO_NO",
    title: {
      tr: "Büyük Norveç Fiyortları ve Kültür Ekspresi",
      en: "Grand Norwegian Fjords & Culture Express",
      no: "Store Norske Fjorder og Kulturekspress",
    },
    description: {
      tr: "Doğu ile Batı Norveç'i birleştiren, doğaya ve İskandinav tarihine doyacağınız premium paket.",
      en: "A premium package combining Eastern and Western Norway, full of nature and Scandinavian history.",
      no: "En premiumpakke som kombinerer Øst- og Vest-Norge, full av natur og skandinavisk historie.",
    },
    durationDays: 7,
    price: 65000,
    currency: "TRY",
    destinations: ["Oslo", "Bergen", "Flåm", "Grimstad"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Başkent Oslo",
          en: "Capital City Oslo",
          no: "Hovedstaden Oslo",
        },
        dayText: {
          tr: "Viking Gemi Müzesi ve Opera Binası gezisi.",
          en: "Visiting the Viking Ship Museum and Opera House.",
          no: "Besøk til Vikingskipshuset og Operahuset.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Grimstad Kültür Molası",
          en: "Grimstad Culture Break",
          no: "Grimstad Kulturpause",
        },
        dayText: {
          tr: "Güney Norveç'in doğasını ve Grimstad kültürünü yerinde deneyimleme.",
          en: "Experiencing the nature of South Norway and Grimstad culture on site.",
          no: "Opplev naturen på Sørlandet og Grimstad-kulturen på stedet.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Dağlara Yolculuk",
          en: "Journey to the Mountains",
          no: "Reise til Fjellene",
        },
        dayText: {
          tr: "İç bölgelerdeki şelaleler ve dağ evlerinde konaklama.",
          en: "Staying in mountain cabins and exploring inland waterfalls.",
          no: "Overnatting i hytter og utforsking av innlandsfossen.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: {
          tr: "Flåm ve Fiyort Safarisi",
          en: "Flåm & Fjord Safari",
          no: "Flåm og Fjordsafari",
        },
        dayText: {
          tr: "Nærøyfjord üzerinde botlarla safari keyfi.",
          en: "Enjoying a boat safari on the Nærøyfjord.",
          no: "Nyt en båtsafari på Nærøyfjorden.",
        },
      },
      {
        dayNumber: 5,
        dayTitle: {
          tr: "Rengarenk Bergen",
          en: "Colorful Bergen",
          no: "Fargerike Bergen",
        },
        dayText: {
          tr: "Tarihi Bryggen evleri ve balık pazarı gezisi.",
          en: "Visiting the historic Bryggen houses and the fish market.",
          no: "Besøk på de historiske Bryggen-husene og fisketorget.",
        },
      },
      {
        dayNumber: 6,
        dayTitle: {
          tr: "Fløyen Dağı Panorayma",
          en: "Mount Fløyen Panorama",
          no: "Fløyen Panorama",
        },
        dayText: {
          tr: "Füniküler ile tepeye çıkış ve eşsiz Bergen manzarası.",
          en: "Taking the funicular to the top for a unique view of Bergen.",
          no: "Ta fløibanen til toppen for en unik utsikt over Bergen.",
        },
      },
      {
        dayNumber: 7,
        dayTitle: {
          tr: "Bergen'den Uçuş",
          en: "Flight from Bergen",
          no: "Flyreise fra Bergen",
        },
        dayText: {
          tr: "Turun sonu ve Türkiye'ye dönüş.",
          en: "End of the tour and return to Turkey.",
          no: "Slutt på turen og retur til Tyrkia.",
        },
      },
    ],
  },
  {
    tourDirection: "TR_TO_NO",
    title: {
      tr: "Kuzey Işıkları ve Arktik Doğa Macerası",
      en: "Northern Lights & Arctic Nature Adventure",
      no: "Nordlys og Arktisk Natureventyr",
    },
    description: {
      tr: "Kış aylarının vazgeçilmezi. Tromsø'da Kuzey Işıkları avı ve Sami kültürü.",
      en: "A winter essential. Northern Lights hunt and Sami culture in Tromsø.",
      no: "En vinter nødvendighet. Nordlysjakt og samisk kultur i Tromsø.",
    },
    durationDays: 5,
    price: 58000,
    currency: "TRY",
    destinations: ["Tromsø"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Kuzey Kutup Çemberine Giriş",
          en: "Entering the Arctic Circle",
          no: "Inngang til Polarsirkelen",
        },
        dayText: {
          tr: "Tromsø'ya varış ve kışlık ekipmanların dağıtımı.",
          en: "Arrival in Tromsø and distribution of winter gear.",
          no: "Ankomst til Tromsø og utdeling av vinterutstyr.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Sami Köyü ve Ren Geyiği Besleme",
          en: "Sami Village & Reindeer Feeding",
          no: "Samisk Landsby og Reindyrsfôring",
        },
        dayText: {
          tr: "Yerel Sami halkı ile tanışma ve lapland deneyimi.",
          en: "Meeting the local Sami people and Lapland experience.",
          no: "Møt samene og opplev Lappland.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Kuzey Işıkları Avı - 1. Gece",
          en: "Northern Lights Hunt - Night 1",
          no: "Nordlysjakt - Natt 1",
        },
        dayText: {
          tr: "Şehir ışıklarından uzakta profesyonel fotoğrafçılarla ışık avı.",
          en: "Hunting for lights away from city lights with professional photographers.",
          no: "Jakt på lys unna city-lys med profesjonelle fotografer.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: {
          tr: "Fiyortlarda Balina Safarisi",
          en: "Whale Safari in the Fjords",
          no: "Hvalfari i Fjordene",
        },
        dayText: {
          tr: "Kış döneminde fiyortlara gelen kambur balinaları gözlemleme.",
          en: "Observing humpback whales coming to the fjords during winter.",
          no: "Observasjon av knølhvaler som kommer til fjordene om vinteren.",
        },
      },
      {
        dayNumber: 5,
        dayTitle: { tr: "Veda", en: "Farewell", no: "Farvel" },
        dayText: {
          tr: "Tromsø'dan ayrılış.",
          en: "Departure from Tromsø.",
          no: "Avreise fra Tromsø.",
        },
      },
    ],
  },
  {
    tourDirection: "TR_TO_NO",
    title: {
      tr: "Premium İskandinavya: Doğa, Gurme ve Konfor",
      en: "Premium Scandinavia: Nature, Gourmet & Comfort",
      no: "Premium Skandinavia: Natur, Gourmet og Komfort",
    },
    description: {
      tr: "5 yıldızlı oteller, özel rehber ve Norveç'in en iyi gurme restoranlarında akşam yemekleri.",
      en: "5-star hotels, private guide, and dinners at Norway's best gourmet restaurants.",
      no: "5-stjerners hoteller, privat guide og middager på Norges beste gourmetrestauranter.",
    },
    durationDays: 6,
    price: 89000,
    currency: "TRY",
    destinations: ["Oslo", "Geiranger", "Ålesund"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Oslo'da Lüks Karşılama",
          en: "Luxury Welcome in Oslo",
          no: "Luksus Velkomst i Oslo",
        },
        dayText: {
          tr: "Özel araçla otele transfer ve Michelin yıldızlı restoranda akşam yemeği.",
          en: "Transfer to the hotel by private vehicle and dinner at a Michelin-starred restaurant.",
          no: "Transport til hotellet med privat bil og middag på en Michelin-restaurant.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Geiranger Fiyordu Helikopter Turu",
          en: "Geiranger Fjord Helicopter Tour",
          no: "Geirangerfjorden Helikoptertur",
        },
        dayText: {
          tr: "Dünyanın en ünlü fiyordunu havadan izleme lüksü.",
          en: "The luxury of watching the world's most famous fjord from the air.",
          no: "Luksusen ved å se verdens mest berømte fjord fra luften.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Fiyort Kenarında Spa Keyfi",
          en: "Spa Enjoyment by the Fjord",
          no: "Spa-nytelse ved Fjorden",
        },
        dayText: {
          tr: "Doğa ile iç içe termal otelde dinlenme günü.",
          en: "A day of relaxation in a thermal hotel integrated with nature.",
          no: "En dag med avslapning på et termalhotell i ett med naturen.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: {
          tr: "Art Nouveau Şehri Ålesund",
          en: "Art Nouveau City Ålesund",
          no: "Jugendstilbyen Ålesund",
        },
        dayText: {
          tr: "Mimari harikası sokaklar ve Aksla tepesinden manzara.",
          en: "Architectural wonder streets and view from Aksla hill.",
          no: "Arkitektoniske gater og utsikt fra Aksla-heia.",
        },
      },
      {
        dayNumber: 5,
        dayTitle: {
          tr: "Atlanterhavsveien (Atlantik Yolu) Sürüşü",
          en: "Atlanterhavsveien (Atlantic Road) Drive",
          no: "Atlanterhavsveien Kjøring",
        },
        dayText: {
          tr: "Denizin üzerindeki efsanevi köprülerde özel araçla sürüş deneyimi.",
          en: "Private driving experience on the legendary bridges over the sea.",
          no: "Privat kjøreopplevelse på de legendariske broene over havet.",
        },
      },
      {
        dayNumber: 6,
        dayTitle: {
          tr: "Ålesund'dan Dönüş",
          en: "Return from Ålesund",
          no: "Retur fra Ålesund",
        },
        dayText: {
          tr: "VIP transfer ile havalimanına gidiş.",
          en: "Going to the airport with a VIP transfer.",
          no: "Dra til flyplassen med VIP-transport.",
        },
      },
    ],
  },

  // ==========================================
  // NORWEGIAN / GLOBAL CUSTOMERS TO TURKEY (NO_TO_TR)
  // ==========================================
  {
    tourDirection: "NO_TO_TR",
    title: {
      tr: "İstanbul: İki Kıtanın ve İmparatorlukların Başkenti",
      en: "Istanbul: Capital of Two Continents & Empires",
      no: "Istanbul: Hovedstaden mellom to kontinenter",
    },
    description: {
      tr: "Ayasofya, Topkapı Sarayı ve Boğaz tekne turu ile tarihin kalbine lüks bir yolculuk.",
      en: "A luxury journey into the heart of history with Hagia Sophia, Topkapi Palace, and a Bosphorus cruise.",
      no: "En luksuriøs reise til historiens hjerte med Hagia Sofia, Topkapi-palasset og et fantastisk båtcruise på Bosporos.",
    },
    durationDays: 4,
    price: 12500,
    currency: "NOK",
    destinations: ["Istanbul"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Kıtalara Merhaba",
          en: "Welcome to Istanbul",
          no: "Velkommen til Istanbul",
        },
        dayText: {
          tr: "Havalimanında VIP karşılama ve Tarihi Yarımada'daki lüks otelimize transfer.",
          en: "VIP welcome at the airport and transfer to our luxury hotel in the Old City.",
          no: "VIP-velkomst på flyplassen og transport til vårt luksushotell i Gamlebyen.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Bizans ve Osmanlı Hazineleri",
          en: "Byzantine & Ottoman Treasures",
          no: "Bysantinske og osmanske skatter",
        },
        dayText: {
          tr: "Ayasofya, Sultanahmet Camii ve Topkapı Sarayı'nı özel rehber eşliğinde keşif.",
          en: "Explore Hagia Sophia, Blue Mosque, and Topkapi Palace with a private guide.",
          no: "Utforsk Hagia Sofia, Den blå moské og Topkapi-palasset med en privat guide.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Asya ile Avrupa Arasında Özel Tekne Turu",
          en: "Private Bosphorus Cruise",
          no: "Privat cruise på Bosporos",
        },
        dayText: {
          tr: "Size özel yat ile Boğaz turu, Kapalıçarşı gezisi ve gurme akşam yemeği.",
          en: "Private yacht cruise on the Bosphorus, Grand Bazaar visit, and a gourmet dinner.",
          no: "Privat yachtcruise på Bosporos, besøk på Grand Bazaar og en herlig gourmetmiddag.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: {
          tr: "Veda",
          en: "Farewell Istanbul",
          no: "Farvel Istanbul",
        },
        dayText: {
          tr: "Serbest zaman ve havalimanına VIP transfer.",
          en: "Free time for shopping and VIP transfer to the airport.",
          no: "Fritid til shopping og VIP-transport til flyplassen.",
        },
      },
    ],
  },
  {
    tourDirection: "NO_TO_TR",
    title: {
      tr: "Efsanevi Kapadokya: Balonlar ve Yeraltı Şehirleri",
      en: "Legendary Cappadocia: Hot Air Balloons & Cave Hotels",
      no: "Eventyrlige Kappadokia: Varmluftsballonger og hulehotell",
    },
    description: {
      tr: "Peri bacaları üzerinde sıcak hava balonu uçuşu ve bin yıllık kaya otellerinde benzersiz konaklama.",
      en: "Hot air balloon flight over fairy chimneys and a unique stay in thousand-year-old cave hotels.",
      no: "Varmluftsballongferd over magiske landskap og en unik opplevelse på et tusen år gammelt hulehotell.",
    },
    durationDays: 3,
    price: 9800,
    currency: "NOK",
    destinations: ["Kapadokya", "Göreme"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Masal Diyarına Giriş",
          en: "Entering the Fairytale",
          no: "Inn i eventyrlandet",
        },
        dayText: {
          tr: "Kapadokya'ya varış, peri bacaları manzaralı taş odalarımıza yerleşme.",
          en: "Arrival in Cappadocia and check-in to our cave rooms with panoramic views.",
          no: "Ankomst i Kappadokia og innsjekking på hulehotell med fantastisk utsikt.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Balon Uçuşu ve Yeraltı Dünyası",
          en: "Balloon Flight & Underground Cities",
          no: "Ballongferd og underjordiske byer",
        },
        dayText: {
          tr: "Gün doğumunda balon turu, Göreme Açık Hava Müzesi ve Derinkuyu Yeraltı Şehri.",
          en: "Sunrise hot air balloon ride, Goreme Open Air Museum, and Derinkuyu Underground City.",
          no: "Ballongferd i soloppgang, Göreme friluftsmuseum og Derinkuyu underjordiske by.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: { tr: "Dönüş", en: "Departure", no: "Avreise" },
        dayText: {
          tr: "Aşk Vadisi yürüyüşü ve havalimanına transfer.",
          en: "Love Valley walk and transfer back to the airport.",
          no: "Vandring i Love Valley og transport til flyplassen.",
        },
      },
    ],
  },
  {
    tourDirection: "NO_TO_TR",
    title: {
      tr: "Antalya Riviera: Akdeniz Güneşi ve Antik Tarih",
      en: "Antalya Riviera: Mediterranean Sun & Ancient History",
      no: "Antalya Riviera: Middelhavssol og antikk historie",
    },
    description: {
      tr: "Norveçlilerin gözbebeği Antalya'da, 5 yıldızlı her şey dahil lüks ve Aspendos antik tiyatrosu gezisi.",
      en: "5-star all-inclusive luxury in Antalya combined with private tours to the ancient theater of Aspendos.",
      no: "5-stjerners alt-inkludert luksus i Antalya kombinert med private turer til det antikke teateret i Aspendos.",
    },
    durationDays: 7,
    price: 15500,
    currency: "NOK",
    destinations: ["Antalya", "Belek", "Side"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Akdeniz'e Merhaba",
          en: "Welcome to Riviera",
          no: "Velkommen til Rivieraen",
        },
        dayText: {
          tr: "Lüks resort otelimize yerleşme ve Akdeniz'in tadını çıkarma.",
          en: "Check-in to our luxury resort and relaxing by the beach.",
          no: "Innsjekking på luksusresort og avslapning på stranden.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Kaleiçi ve Düden Şelalesi",
          en: "Old Town & Waterfalls",
          no: "Gamlebyen og fosser",
        },
        dayText: {
          tr: "Tarihi Antalya sokaklarında yürüyüş ve denize dökülen Düden şelalesi turu.",
          en: "Walking tour in historic Kaleici and visiting the breathtaking Duden Waterfalls.",
          no: "Byvandring i historiske Kaleici og besøk til de vakre Düden-fossene.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Aspendos ve Antik Çağ",
          en: "Aspendos Ancient Theater",
          no: "Aspendos antikke teater",
        },
        dayText: {
          tr: "Dünyanın en iyi korunmuş antik tiyatrosu Aspendos ve Side Apollon Tapınağı.",
          en: "Visit the world's best-preserved Roman theater in Aspendos and Apollo Temple.",
          no: "Besøk verdens best bevarte romerske teater i Aspendos og Apollon-tempelet i Side.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: {
          tr: "Tekne ile Kekova Batık Şehir",
          en: "Sunken City Kekova Boat Tour",
          no: "Båttur til den sunkne byen Kekova",
        },
        dayText: {
          tr: "Kekova'da denizin altındaki antik şehri cam tabanlı teknelerle izleme.",
          en: "Discover the ancient sunken city from a glass-bottom boat in Kekova.",
          no: "Oppdag den gamle sunkne byen fra en glassbåtbåt i Kekova.",
        },
      },
      {
        dayNumber: 5,
        dayTitle: {
          tr: "Serbest Gün ve Spa",
          en: "Relaxation & Traditional Hammam",
          no: "Avslapning og tradisjonell tyrkisk bad",
        },
        dayText: {
          tr: "Otelde deniz keyfi ve geleneksel Türk Hamamı seansı.",
          en: "Free day at the resort and a premium Turkish Bath & Spa session.",
          no: "Fridag på resorten og en premium tyrkisk bad og spa-opplevelse.",
        },
      },
      {
        dayNumber: 6,
        dayTitle: {
          tr: "Tahtalı Dağı Teleferik",
          en: "Mount Tahtali Cable Car",
          no: "Tahtali-fjellet taubane",
        },
        dayText: {
          tr: "Olympos Teleferik ile 2365 metreye çıkış ve Akdeniz panoraması.",
          en: "Ride the cable car to 2365 meters for a complete view of the coastline.",
          no: "Ta taubanen opp til 2365 meter for en komplett utsikt over Middelhavskysten.",
        },
      },
      {
        dayNumber: 7,
        dayTitle: { tr: "Dönüş", en: "Departure", no: "Hjemreise" },
        dayText: {
          tr: "Havalimanına transfer ve Norveç'e uçuş.",
          en: "VIP transfer to Antalya airport for your flight home.",
          no: "VIP-transport til Antalya flyplass for hjemreise til Norge.",
        },
      },
    ],
  },
  {
    tourDirection: "NO_TO_TR",
    title: {
      tr: "Ege'nin İncileri: Efes Antik Kenti ve Bodrum Lüksü",
      en: "Aegean Pearls: Ancient Ephesus & Luxury Bodrum",
      no: "Egeerhavets perler: Antikkens Efesos og luksus i Bodrum",
    },
    description: {
      tr: "Tarihin en büyük açık hava müzesi Efes, Meryem Ana Evi ve Bodrum'da unutulmaz bir mavi yolculuk.",
      en: "Ephesus, the House of Virgin Mary, and an unforgettable blue cruise in Bodrum's crystal waters.",
      no: "Efesos, Jomfru Marias hus, og et uforglemmelig blått cruise i Bodrums krystallklare vann.",
    },
    durationDays: 6,
    price: 14200,
    currency: "NOK",
    destinations: ["Kusadasi", "Ephesus", "Bodrum"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Ege'ye Giriş",
          en: "Welcome to Aegean",
          no: "Velkommen til Egeerhavet",
        },
        dayText: {
          tr: "İzmir havalimanında karşılama ve Kuşadası'ndaki otelimize yerleşme.",
          en: "Welcome at Izmir airport and transfer to our beach resort in Kusadasi.",
          no: "Velkommen på Izmir flyplass og transport til vårt strandresort i Kusadasi.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Zaman Tüneli: Efes",
          en: "Ephesus & Virgin Mary",
          no: "Efesos og Jomfru Marias hus",
        },
        dayText: {
          tr: "Celsus Kütüphanesi, devasa tiyatro ve Meryem Ana Evi ziyareti.",
          en: "Walk through Celsus Library and visit the holy House of Virgin Mary.",
          no: "Gå gjennom Celsus-biblioteket og besøk det hellige Jomfru Marias hus.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Bodrum'a Geçiş",
          en: "Drive to Bodrum",
          no: "Reise til Bodrum",
        },
        dayText: {
          tr: "Bodrum'a varış, Bodrum Kalesi ve Halikarnas kalıntıları gezisi.",
          en: "Arrival in Bodrum, visiting the Castle of St. Peter and ancient ruins.",
          no: "Ankomst i Bodrum, besøk på St. Peters slott og antikke ruiner.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: {
          tr: "Özel Gulet ile Mavi Yolculuk",
          en: "Traditional Gulet Boat Cruise",
          no: "Tradisjonelt tyrkisk guletcruise",
        },
        dayText: {
          tr: "Geleneksel ahşap gulet ile akvaryum koylarında yüzme keyfi.",
          en: "Sail on a traditional wooden boat around Bodrum's most secluded bays.",
          no: "Seil på en tradisjonell trebåt rundt Bodrums mest isolerte bukter.",
        },
      },
      {
        dayNumber: 5,
        dayTitle: {
          tr: "Zeytinlikler ve Gurme Ege Mutfağı",
          en: "Olive Groves & Wine Tasting",
          no: "Olivenlunder og vinsmaking",
        },
        dayText: {
          tr: "Yerel zeytinyağı tadımı, bağ gezisi ve Ege otları akşam yemeği.",
          en: "Local olive oil tasting, local vineyard visit, and Aegean cuisine dinner.",
          no: "Lokal olivenoljesmaking, besøk på en lokal vingård og herlig middag.",
        },
      },
      {
        dayNumber: 6,
        dayTitle: { tr: "Dönüş", en: "Departure", no: "Farvel" },
        dayText: {
          tr: "Milas-Bodrum havalimanından Norveç'e uçuş.",
          en: "Transfer to Bodrum airport for your flight back to Norway.",
          no: "Transport til Bodrum flyplass for flyreise tilbake til Norge.",
        },
      },
    ],
  },
  {
    tourDirection: "NO_TO_TR",
    title: {
      tr: "Karadeniz ve Samsun: Doğa, Amazon Mitolojisi ve Tarih",
      en: "Black Sea & Samsun: Green Nature, Amazon Myths & History",
      no: "Svartehavet og Samsun: Grønn natur, amazonmyter og historie",
    },
    description: {
      tr: "Türkiye'nin en yeşil bölgesi. Samsun Atatürk anıtı, Şahinkaya Kanyonu ve yayla kültürü.",
      en: "The greenest part of Turkey. Samsun Bandirma Ship, Sahinkaya Canyon, and authentic highland culture.",
      no: "Den grønneste delen av Tyrkia. Samsun Bandirma-skipet, Sahinkaya-kløften og ekte tyrkisk høylandskultur.",
    },
    durationDays: 5,
    price: 11000,
    currency: "NOK",
    destinations: ["Samsun", "Amasya"],
    itinerary: [
      {
        dayNumber: 1,
        dayTitle: {
          tr: "Samsun'a Varış",
          en: "Welcome to Samsun",
          no: "Velkommen til Samsun",
        },
        dayText: {
          tr: "Samsun havalimanında karşılama, sahil yürüyüşü ve otelimize check-in.",
          en: "Meeting at Samsun airport, a peaceful beach walk, and hotel check-in.",
          no: "Møte på Samsun flyplass, en fredelig strandtur og innsjekking på hotellet.",
        },
      },
      {
        dayNumber: 2,
        dayTitle: {
          tr: "Kurtuluş Savaşı ve Amazonlar",
          en: "History & Amazon Village",
          no: "Historie og Amazonlandsbyen",
        },
        dayText: {
          tr: "Bandırma Vapuru müzesi, Atatürk Anıtı ve antik Amazon savaşçıları köyü gezisi.",
          en: "Visit the Bandirma Ship Museum, Honor Monument, and the ancient Amazon Warriors village.",
          no: "Besøk Bandirma-skipsmuseet, Æresmonumentet og den gamle landsbyen for amasonske krigere.",
        },
      },
      {
        dayNumber: 3,
        dayTitle: {
          tr: "Muhteşem Şahinkaya Kanyonu",
          en: "Breathtaking Sahinkaya Canyon",
          no: "Fantastiske Sahinkaya-kløften",
        },
        dayText: {
          tr: "Kızılırmak üzerindeki devasa kanyonda tekne turu ve doğa yürüyüşü.",
          en: "Boat tour through the massive canyon on the Kizilirmak river and nature trekking.",
          no: "Båttur gjennom den massive kløften på Kizilirmak-elven og flott naturtur.",
        },
      },
      {
        dayNumber: 4,
        dayTitle: {
          tr: "Şehzadeler Şehri Amasya",
          en: "Day Trip to Ancient Amasya",
          no: "Dagstur til historiske Amasya",
        },
        dayText: {
          tr: "Samsun'a komşu olan Amasya'da kaya mezarları, tarihi Osmanlı evleri ve nehir boyu yürüyüş.",
          en: "A day trip to neighboring Amasya to see king rock tombs and historical Ottoman houses.",
          no: "En dagstur til historiske Amasya for å se kongelige klippegraver og vakre osmanske hus.",
        },
      },
      {
        dayNumber: 5,
        dayTitle: { tr: "Veda", en: "Departure", no: "Hjemreise" },
        dayText: {
          tr: "Yöresel Karadeniz kahvaltısı ve havalimanına transfer.",
          en: "Authentic Black Sea breakfast and transfer to the airport.",
          no: "Autentisk Svartehavsfrokost og transport til flyplassen.",
        },
      },
    ],
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB'ye başarıyla bağlanıldı.");
    await Tour.deleteMany({});
    console.log("Eski turlar temizlendi.");
    await Tour.insertMany(sampleTours);
    console.log(
      "10 Muazzam Çok Dilli Tur Paketi (Yönleriyle Birlikte) Başarıyla Yüklendi!",
    );
    process.exit();
  })
  .catch((err) => {
    console.error("Veritabanı bağlantı hatası:", err);
    process.exit(1);
  });
