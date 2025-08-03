export interface PackageInfo {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: string;
  program: {
    day: number;
    title: string;
    activities: string[];
  }[];
  images: string[];
}

export const packages: PackageInfo[] = [
  {
    id: 'wellness',
    name: 'Wellness Paketi',
    price: 15000,
    description: 'Beden ve zihin dengesini doğada bulun',
    icon: 'spa',
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
    ],
    program: [
      {
        day: 1,
        title: 'Beden ve Zihin Arası Dengelenme',
        activities: [
          '08:30 – Sessiz Sisli Ilgaz Yürüyüşü + Meditasyon: GPS pilotlu küçük grup, doğada sessiz yürüyüş ve nefes çalışmaları',
          '11:30 – Organik Köy Kahvaltısı: Hazır niş kalkan balığı ve yöresel peynir, köy ekmeği, çay',
          '14:00 – Sessiz Kitap Saati: Otel kış bahçesinde sıcak çikolata ile bireysel okuma',
          '17:00 – Kitap Takası ve Öykü Paylaşımı: Katılımcılar kendi öykülerini paylaşır',
          'Akşam: Hafif bitkisel çay ve starlight sohbet'
        ]
      },
      {
        day: 2,
        title: 'Farkındalıkla Doğada Var Olmak',
        activities: [
          '09:00 – Yoga & Nefes Atölyesi: Sertifikalı yoga eğitmeni eşliğinde ormanda başlangıç seansı',
          '11:00 – Orman Kahvaltısı: Kekik çayı, erişte, peynir',
          '14:00 – Küre Dağları Fotoğraf Yürüyüşü: Rehber eşliğinde flora/fauna tanıtımı, profesyonel fotoğraf koçu',
          '17:00 – Meditasyon & Organik Çay: Doğada mindfulness',
          '20:00 – Kalkan Balığı Sofrası: Balıkçı aile evinde yöresel yemek ve sohbet'
        ]
      },
      {
        day: 3,
        title: 'Doğadan Sofraya – El Emeği',
        activities: [
          '08:30 – Sessiz Yürüyüş: Fotoğrafçı günlük yazımı için yalnız zaman',
          '10:00 – El Yapımı Reçel Atölyesi: Yerel üretici rehberliğinde, kavanozlarla ev tipi ürün',
          '13:00 – Piknik Öğlen Yemeği: Yerel peynir, mevsim salata, mevsim balıkları',
          '16:00 – Rüya Günlüğü Atölyesi: Rehberli günlük yazımı',
          '20:00 – Kitap & Sıcak Çikolata: Film/tartışma grubu'
        ]
      },
      {
        day: 4,
        title: 'Wellness ve Dinlenme',
        activities: [
          '09:00 – Yoga + Mindfulness: Daha derin seviye meditasyon',
          '11:00 – Köy Kahvaltısı: Sıcak mısır unu, kuymak',
          '14:00 – Hamam ve Masaj: Geleneksel sauna ve masaj paketi (1,5 saat)',
          '17:00 – Hafif Organik İkramlar + Meditasyon',
          '20:00 – Sessizlikli Akşam: Grup halinde ama sessizlik kuralı'
        ]
      },
      {
        day: 5,
        title: 'Kültürel Entegrasyon',
        activities: [
          '08:30 – Yavaş Pazar Gezisi: El sanatları, hediyelik eşyalar',
          '10:30 – Yerel Sanatçı ile Çay Saati: Sanatçı atölyesinde sohbet',
          '12:30 – Kilim Dokuma Gösterisi: Usta kadınlarla dokuma',
          '15:00 – Yoga & Teşekkür Seremonisi: Paket bitişinde bitkisel duş ve geri dönüş rehberi'
        ]
      }
    ]
  },
  {
    id: 'family',
    name: 'Aile Paketi',
    price: 15000,
    description: 'Çocuklar ve ebeveynler için özel deneyimler',
    icon: 'users',
    images: [
      'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1516627145497-ae4099d4e6d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
    ],
    program: [
      {
        day: 1,
        title: 'Tanışma & Toprakla Buluşma',
        activities: [
          '09:00 – 11:30 Seramik Atölyesi: Yerel çamurla çocuk + ebeveyn çömlek üretimi',
          '11:30 – 13:00 Organik kahvaltı: Peynir, mısır ekmeği, reçel',
          '14:00 – 17:30 Köy gezisi + lavanta bahçesi + fotoğraf saati',
          '19:00 – 21:00 Kamp ateşi masalları: S\'mores + sıcak çikolata eşliğinde Karadeniz anlatıları'
        ]
      },
      {
        day: 2,
        title: 'Balık ve Doğa Arasında',
        activities: [
          '07:00 – 10:00 Balıkçıyla Sabah Avı: Ağ atma, güvenlik eğitimi, çocuk aktivf',
          '10:00 – 12:00 Balık temizleme ve birlikte pişirme atölyesi',
          '13:00 – 17:00 Orman yürüyüşü + botanik rehberli tanıtım + doğa fotoğraf atölyesi',
          '18:30 – 20:30 Aile yemeği: Kendi tuttukları balık + yöresel pilav, kamp mutfağı'
        ]
      },
      {
        day: 3,
        title: 'Yayla Kültürü ve Hikâyeleme',
        activities: [
          '08:00 – 10:30 Yayla gezisi, yöresel yaşam tanıtımı',
          '10:30 – 12:00 Gözleme ve yayla kahvaltısı',
          '13:00 – 15:00 Taş değirmeni ve tahıl işleme deneyimi',
          '15:00 – 17:00 Hikâye yazımı atölyesi: "Özgürlük ve umut" teması',
          '19:00 – 21:00 Yöresel müzik gecesi + sohbet'
        ]
      },
      {
        day: 4,
        title: 'Sinop Deniz Kültürü & Zanaat',
        activities: [
          '09:00 – 12:00 Denizcilik sunumu + maket tekne boyama (çocuk+ebeveyn)',
          '13:00 – 15:00 Mikro balık yetiştiriciliği + biyolojik mini eğitim',
          '15:00 – 17:00 Bahçede bitki tanıtımı ve doğa oyunları',
          '18:00 – 20:00 Canlı müzik eşliğinde akşam yemeği'
        ]
      },
      {
        day: 5,
        title: 'Üretim ve Kapanış',
        activities: [
          '10:00 – 12:00 Mutfak Atölyesi: Nokul + mantar + sunum çalışması',
          '12:00 – 12:30 Aile sertifika töreni',
          '14:00 – 16:30 Su ürünleri pazarı gezisi + hatıralık sergi (seramik + fotoğraf)',
          '16:30 – 17:30 Kapanış çayı, aile içi değerlendirme ve geribildirim saati'
        ]
      }
    ]
  },
  {
    id: 'gastronomy',
    name: 'Gastronomi Paketi',
    price: 20000,
    description: 'Sinop\'un lezzetlerini keşfedin',
    icon: 'utensils',
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
    ],
    program: [
      {
        day: 1,
        title: 'Av, Pişirme ve Tatlı-Tuzlu Dengesi',
        activities: [
          'Sabah: Balıkçı Teknesiyle Av: Yerel balıkçıyla denize açılma, ağ atma, güvenlik eğitimi',
          'Öğle: Balık temizleme ve gastronomik pişirme (katılımcı etkileşimli)',
          'Akşam: Tatlı-Tuzlu Deneyimi: Avlanan balık + Sinop nokulu + sohbet + yerel içki eşleşimi'
        ]
      },
      {
        day: 2,
        title: 'Tatlının Kökeni ve Gecenin Ruhu',
        activities: [
          'Sabah: Köy Kahvaltısı: Tam tahıllı ekmek, ev yapımı reçel, peynir, bal',
          'Öğle: Nokul Yapım Atölyesi: Katılımcıların hamur yoğurduğu geleneksel tarif, ustayla üretim',
          'Akşam: Sinop Gecesi: Rakı, mevsim balıkları, yöresel mezeler, canlı müzik'
        ]
      },
      {
        day: 3,
        title: 'Doğadan Sofraya – Şelale & Bal',
        activities: [
          'Sabah: Reçel & Bal Atölyesi: Kestane balı, delibal, aroma analizi, kavanozlama',
          'Öğle: Erfelek Şelaleleri turu + kaya tırmanışı + zirvede kumpir molası',
          'Akşam: Sinop Mantısı Gecesi: Etli mantı + cevizli soslu yerel tarif sunumu'
        ]
      },
      {
        day: 4,
        title: 'Fiyort Flora – Deniz Sofrası',
        activities: [
          'Sabah: Hamsilos Fiyortu Jeoturizm Turu: Botanik rehberli flora tanıtımı',
          'Öğle: Akliman\'da piknik + deniz bisiklet ile kıyıdan kıyıya',
          'Akşam: Sinop Gecesi vol.2 – rakı + deniz mahsulleri + gitar + sohbet'
        ]
      },
      {
        day: 5,
        title: 'Gastronomi Finali ve Zanaat',
        activities: [
          'Sabah: Mini Gastronomi Konferansı: Yerel üretici sunumu + tadım paneli',
          'Öğle: Sinop açıklarında tekne gezisi + atıştırmalıklar eşliğinde veda sohbeti',
          'Akşam: Hediyelik sunumu (reçel, kavanoz, el yapımı çömlek) + Gastronomi Takımı Fotoğrafı'
        ]
      }
    ]
  },
  {
    id: 'adventure',
    name: 'Macera Paketi',
    price: 18000,
    description: 'Adrenalin dolu deneyimler sizi bekliyor',
    icon: 'mountain',
    images: [
      'https://images.unsplash.com/photo-1522163182402-834f871fd851?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
    ],
    program: [
      {
        day: 1,
        title: 'Giriş & Derin Orman',
        activities: [
          'Sabah: Derin Orman Trekkingi (10 km): Rehberli kuş ve bitki tanıtımı, "bulut koridoru" fotoğraf noktası',
          'Öğlen: Akgöl kenarında burger+ateş+marshmallow+doğa oyunları ile grup sosyalliği',
          'Akşam: Kamp ateşi + sıcak içecek + "Yıldız Hikâyeleri" anlatımı'
        ]
      },
      {
        day: 2,
        title: 'Adrenalin Günü',
        activities: [
          'Sabah: Kaya Tırmanışı (başlangıç + ileri rota, tam ekipman)',
          'Öğlen: 200 m Zip-Line → orman üstü geçiş → doğa yürüyüşü tamamlaması',
          'Akşam: Akliman gece pikniği (ışıklandırmalı)'
        ]
      },
      {
        day: 3,
        title: 'Su ve Pedal Gücü',
        activities: [
          'Sabah: Kano & Nehir Gezisi: 10 km parkur, güvenlik eğitimi, lifevest + eşlikli rehber',
          'Öğlen: Mikro bisiklet turu (patika yollar, yerel piknik öğle yemeği)',
          'Akşam: Alabalık tesisi akşam yemeği + grup sohbeti'
        ]
      },
      {
        day: 4,
        title: 'Mağaralar ve Şelaleler',
        activities: [
          'Sabah: İnal Mağarası Keşfi: Işık sistemi, rehber eşliğinde doğa içi yürüyüş',
          'Öğlen: Erfelek şelalesi boyunca tırmanış + zirvede foto-mola',
          'Akşam: Serbest kamp alışverişi + çikolata + fener sohbeti'
        ]
      },
      {
        day: 5,
        title: 'Gökyüzü ve Safari',
        activities: [
          'Sabah: Yıldız Gözlemi: Astronom eşliğinde teleskoplu gece gözlemi (önceki gece yapılır)',
          'Öğlen: 4x4 arazi aracı safarisi (orman içi rota – 2 saat)',
          'Akşam: Panorama noktası vedalaşması + kahve + atıştırmalık + kapanış mesajı'
        ]
      }
    ]
  },
  {
    id: 'art',
    name: 'İlham ve Sanat Paketi',
    price: 22000,
    description: 'Yaratıcılığınızı doğada keşfedin',
    icon: 'palette',
    images: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600'
    ],
    program: [
      {
        day: 1,
        title: 'Doğa, Renk ve Ritim',
        activities: [
          'Sabah: Lavanta bahçesi & ormanda foto-safari (ışık ve kompozisyon rehberliği)',
          'Öğle: Açık hava resim atölyesi (tuval, boya, çizim)',
          'Akşam: Müzisyen eşliğinde sanat & doğa temalı çay sohbeti'
        ]
      },
      {
        day: 2,
        title: 'Zaman & Hafıza',
        activities: [
          'Sabah: Antik kalıntılar (Sinop Kalesi) üzerinde mimarlık & tarih yürüyüşü',
          'Öğle: Design roundtable: Sanatçı eşliğinde kavramsal tartışma & bireysel tasarım',
          'Akşam: Şiir dinletisi + müzik eşliği + sessiz yürüyüş'
        ]
      },
      {
        day: 3,
        title: 'Anlat & Anlam',
        activities: [
          'Sabah: Kilim dokuma merkezi ziyareti: Zanaatçı sohbeti + el yapımı denemesi',
          'Öğle: Tarihi Sinop Cezaevi gezisi + Sabahattin Ali\'nin koğuşunda şiir okunması',
          'Akşam: Sinop mutfağı tadım gecesi + yazı temalı akşam oturumu'
        ]
      },
      {
        day: 4,
        title: 'Yaratı & Yansıma',
        activities: [
          'Sabah: Koyda resim + yazı kulübü (özgün üretim + mindfulness)',
          'Öğle: Meditasyon yürüyüşü + serbest çizim oturumu (sessizlik içinde)',
          'Akşam: Yıldız altı şiir gecesi & yaratıcı anlatım'
        ]
      },
      {
        day: 5,
        title: 'Sergi & Serbestlik',
        activities: [
          'Sabah: Performans Sanatı: Katılımcılar hafta boyunca ürettiklerini sunar',
          'Öğle: Sanatçı eşliğinde kapanış sohbeti',
          'Akşam: Mini sergi, değerlendirme, dijital kayıt + sertifika töreni'
        ]
      }
    ]
  }
];

export const roomTypes = [
  {
    id: 'standard',
    name: 'Standart Oda',
    description: 'Çift kişilik yatak, deniz manzarası',
    priceExtra: 0
  },
  {
    id: 'deluxe',
    name: 'Deluxe Oda',
    description: 'Geniş oda, balkon, jakuzi',
    priceExtra: 2000
  },
  {
    id: 'suite',
    name: 'Suit Oda',
    description: 'Ayrı oturma alanı, premium manzara',
    priceExtra: 5000
  }
];
