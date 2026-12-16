export interface SmartBoardThemeConfig {
  id: string;
  number: number;
  shortLabel: string;
  title: string;
  subtitle: string;
  matchPairs: { id: string; left: string; right: string }[];
}

interface ThemeSeed {
  shortLabel: string;
  title: string;
  subtitle: string;
  matchPairs: { left: string; right: string }[];
}

function buildThemes(prefix: string, seeds: ThemeSeed[]): SmartBoardThemeConfig[] {
  return seeds.map((s, idx) => ({
    id: `${prefix}-${idx + 1}`,
    number: idx + 1,
    shortLabel: s.shortLabel,
    title: s.title,
    subtitle: s.subtitle,
    matchPairs: s.matchPairs.map((p, pIdx) => ({
      id: `${prefix}-${idx + 1}-p${pIdx + 1}`,
      left: p.left,
      right: p.right,
    })),
  }));
}

/* ---------------- ORTAK İNGİLİZCE MAARİF MODELİ TEMALARI ---------------- */
const EN_PRIMARY_THEMES = buildThemes('en-pri', [
  {
    shortLabel: 'Theme 1',
    title: 'School Life',
    subtitle: 'Okul Hayatı · Okulda selamlaşma, kişiler ve günler',
    matchPairs: [
      { left: 'Teacher', right: 'Öğretmen' },
      { left: 'Friend', right: 'Arkadaş' },
      { left: 'School', right: 'Okul' },
      { left: 'Monday', right: 'Pazartesi' },
      { left: 'Good morning', right: 'Günaydın' },
    ],
  },
  {
    shortLabel: 'Theme 2',
    title: 'Classroom Life',
    subtitle: 'Sınıf Hayatı · Sınıf eşyaları, renkler ve yönergeler',
    matchPairs: [
      { left: 'Pencil', right: 'Kurşun kalem' },
      { left: 'Book', right: 'Kitap' },
      { left: 'Desk', right: 'Sıra' },
      { left: 'Blue', right: 'Mavi' },
      { left: 'Open the door', right: 'Kapıyı aç' },
    ],
  },
  {
    shortLabel: 'Theme 3',
    title: 'Personal Life',
    subtitle: 'Kişisel Hayat · Vücut, kıyafetler, yaş ve hava durumu',
    matchPairs: [
      { left: 'Happy', right: 'Mutlu' },
      { left: 'Jacket', right: 'Ceket' },
      { left: 'Sunny', right: 'Güneşli' },
      { left: 'Eyes', right: 'Gözler' },
      { left: 'Birthday', right: 'Doğum günü' },
    ],
  },
  {
    shortLabel: 'Theme 4',
    title: 'Family Life',
    subtitle: 'Aile Hayatı · Aile bireyleri, yetenekler ve rutinler',
    matchPairs: [
      { left: 'Mother', right: 'Anne' },
      { left: 'Father', right: 'Baba' },
      { left: 'Sister', right: 'Kız kardeş' },
      { left: 'Grandfather', right: 'Büyükbaba' },
      { left: 'Sing a song', right: 'Şarkı söylemek' },
    ],
  },
  {
    shortLabel: 'Theme 5',
    title: 'Homes, Houses & Neighbourhoods',
    subtitle: 'Evler ve Çevre · Odalar, evcil ve çiftlik hayvanları',
    matchPairs: [
      { left: 'Kitchen', right: 'Mutfak' },
      { left: 'Bedroom', right: 'Yatak odası' },
      { left: 'Garden', right: 'Bahçe' },
      { left: 'Cat', right: 'Kedi' },
      { left: 'Farm', right: 'Çiftlik' },
    ],
  },
  {
    shortLabel: 'Theme 6',
    title: 'Life in the City & the World',
    subtitle: 'Şehirde ve Dünyada Yaşam · Yiyecekler, içecekler ve öğünler',
    matchPairs: [
      { left: 'Apple', right: 'Elma' },
      { left: 'Water', right: 'Su' },
      { left: 'Bread', right: 'Ekmek' },
      { left: 'Breakfast', right: 'Kahvaltı' },
      { left: 'Delicious', right: 'Lezzetli' },
    ],
  },
]);

const EN_GRADE4_UNITS = buildThemes('en-4', [
  {
    shortLabel: 'Unit 1',
    title: 'Classroom Rules',
    subtitle: 'Sınıf Kuralları · İzin isteme, rica ve yönergeler',
    matchPairs: [
      { left: 'May I come in?', right: 'İçeri girebilir miyim?' },
      { left: 'Clean the board', right: 'Tahtayı temizle' },
      { left: 'Pencil sharpener', right: 'Kalemtıraş' },
      { left: 'Turn on the light', right: 'Işığı aç' },
      { left: 'Quiet please', right: 'Sessiz olun lütfen' },
    ],
  },
  {
    shortLabel: 'Unit 2',
    title: 'Nationality',
    subtitle: 'Milletler ve Ülkeler · Nereli olduğunu sorma',
    matchPairs: [
      { left: 'Türkiye', right: 'Türkiye' },
      { left: 'Turkish', right: 'Türk' },
      { left: 'Germany', right: 'Almanya' },
      { left: 'North', right: 'Kuzey' },
      { left: 'Where are you from?', right: 'Nerelisin?' },
    ],
  },
  {
    shortLabel: 'Unit 3',
    title: 'Cartoon Characters',
    subtitle: 'Çizgi Film Karakterleri · Yetenekler (can / can’t)',
    matchPairs: [
      { left: 'Jump', right: 'Zıplamak' },
      { left: 'Swim', right: 'Yüzmek' },
      { left: 'Ride a bike', right: 'Bisiklet sürmek' },
      { left: 'Fast', right: 'Hızlı' },
      { left: 'Carry', right: 'Taşımak' },
    ],
  },
  {
    shortLabel: 'Unit 4',
    title: 'Free Time',
    subtitle: 'Boş Zaman · Sevilen etkinlikler ve hobiler',
    matchPairs: [
      { left: 'Drawing', right: 'Resim çizme' },
      { left: 'Playing chess', right: 'Satranç oynama' },
      { left: 'Reading comics', right: 'Çizgi roman okuma' },
      { left: 'Planting trees', right: 'Ağaç dikme' },
      { left: 'I like swimming', right: 'Yüzmeyi severim' },
    ],
  },
  {
    shortLabel: 'Unit 5',
    title: 'My Day',
    subtitle: 'Günlük Rutinler · Saatler ve günün bölümleri',
    matchPairs: [
      { left: 'Wake up', right: 'Uyanmak' },
      { left: 'Have breakfast', right: 'Kahvaltı yapmak' },
      { left: 'Brush teeth', right: 'Diş fırçalamak' },
      { left: 'Go to bed', right: 'Yatağa gitmek' },
      { left: 'At seven o’clock', right: 'Saat yedide' },
    ],
  },
  {
    shortLabel: 'Unit 6',
    title: 'Fun with Science',
    subtitle: 'Bilimle Eğlence · Deneyler ve yer yön edatları',
    matchPairs: [
      { left: 'Experiment', right: 'Deney' },
      { left: 'Cup', right: 'Fincan / Bardak' },
      { left: 'Mix', right: 'Karıştırmak' },
      { left: 'Under', right: 'Altında' },
      { left: 'Behind', right: 'Arkasında' },
    ],
  },
  {
    shortLabel: 'Unit 7',
    title: 'Jobs',
    subtitle: 'Meslekler · Çalışma yerleri ve meslek soruları',
    matchPairs: [
      { left: 'Doctor', right: 'Doktor' },
      { left: 'Firefighter', right: 'İtfaiyeci' },
      { left: 'Chef', right: 'Aşçı' },
      { left: 'Hospital', right: 'Hastane' },
      { left: 'Pilot', right: 'Pilot' },
    ],
  },
  {
    shortLabel: 'Unit 8',
    title: 'My Clothes',
    subtitle: 'Kıyafetler · Mevsimler ve hava durumuna göre giyim',
    matchPairs: [
      { left: 'Umbrella', right: 'Şemsiye' },
      { left: 'Gloves', right: 'Eldivenler' },
      { left: 'Sunglasses', right: 'Güneş gözlüğü' },
      { left: 'Winter', right: 'Kış' },
      { left: 'Wear', right: 'Giymek' },
    ],
  },
  {
    shortLabel: 'Unit 9',
    title: 'My Friends',
    subtitle: 'Arkadaşlarım · Saç, göz ve fiziksel görünüş',
    matchPairs: [
      { left: 'Curly hair', right: 'Kıvırcık saç' },
      { left: 'Tall', right: 'Uzun boylu' },
      { left: 'Moustache', right: 'Bıyık' },
      { left: 'Glasses', right: 'Gözlük' },
      { left: 'Young', right: 'Genç' },
    ],
  },
  {
    shortLabel: 'Unit 10',
    title: 'Food and Drinks',
    subtitle: 'Yiyecek ve İçecekler · İkram ve istek ifadeleri',
    matchPairs: [
      { left: 'Hungry', right: 'Aç' },
      { left: 'Thirsty', right: 'Susamış' },
      { left: 'Cheese', right: 'Peynir' },
      { left: 'Orange juice', right: 'Portakal suyu' },
      { left: 'Would you like...?', right: '... ister misiniz?' },
    ],
  },
]);

const EN_GRADE5_STANDARD = buildThemes('en-5-std', [
  {
    shortLabel: 'Theme 1',
    title: 'School Life',
    subtitle: 'Okul Yaşamı · Okul kulüpleri, kurallar ve ülkeler',
    matchPairs: [
      { left: 'School club', right: 'Okul kulübü' },
      { left: 'Headmaster', right: 'Okul müdürü' },
      { left: 'Timetable', right: 'Ders programı' },
      { left: 'Library', right: 'Kütüphane' },
      { left: 'Nationality', right: 'Milliyet' },
    ],
  },
  {
    shortLabel: 'Theme 2',
    title: 'Classroom Life',
    subtitle: 'Sınıf Yaşamı · Ders araçları, sayılar ve günlük program',
    matchPairs: [
      { left: 'Blackboard', right: 'Yazı tahtası' },
      { left: 'Dictionary', right: 'Sözlük' },
      { left: 'Raise hand', right: 'Parmak kaldırmak' },
      { left: 'Break time', right: 'Teneffüs' },
      { left: 'Notebook', right: 'Defter' },
    ],
  },
  {
    shortLabel: 'Theme 3',
    title: 'Personal Life',
    subtitle: 'Kişisel Yaşam · Dış görünüş, kıyafetler ve hava durumu',
    matchPairs: [
      { left: 'Personality', right: 'Kişilik' },
      { left: 'Kind', right: 'Nazik' },
      { left: 'Height', right: 'Boy' },
      { left: 'Raincoat', right: 'Yağmurluk' },
      { left: 'Friendly', right: 'Arkadaş canlısı' },
    ],
  },
  {
    shortLabel: 'Theme 4',
    title: 'Family Life',
    subtitle: 'Aile Yaşamı · Aile üyeleri, evler ve günlük işler',
    matchPairs: [
      { left: 'Relatives', right: 'Akrabalar' },
      { left: 'Cousin', right: 'Kuzen' },
      { left: 'Living room', right: 'Oturma odası' },
      { left: 'Prepare dinner', right: 'Akşam yemeği hazırlamak' },
      { left: 'Together', right: 'Birlikte' },
    ],
  },
  {
    shortLabel: 'Theme 5',
    title: 'Life in the Neighbourhood & City',
    subtitle: 'Mahallede ve Şehirde Yaşam · Mekânlar ve ulaşım',
    matchPairs: [
      { left: 'Museum', right: 'Müze' },
      { left: 'Pharmacy', right: 'Eczane' },
      { left: 'Turn right', right: 'Sağa dön' },
      { left: 'Crosswalk', right: 'Yaya geçidi' },
      { left: 'Bakery', right: 'Fırın' },
    ],
  },
  {
    shortLabel: 'Theme 6',
    title: 'Life in the World',
    subtitle: 'Dünyada Yaşam · Kültürler, yemekler ve festivaller',
    matchPairs: [
      { left: 'Culture', right: 'Kültür' },
      { left: 'Traditional', right: 'Geleneksel' },
      { left: 'Ingredient', right: 'Malzeme' },
      { left: 'Festival', right: 'Festival / Şenlik' },
      { left: 'Beverage', right: 'İçecek' },
    ],
  },
  {
    shortLabel: 'Theme 7',
    title: 'Life in Nature',
    subtitle: 'Doğada Yaşam · Hayvanlar, doğa koruma ve aktiviteler',
    matchPairs: [
      { left: 'Wildlife', right: 'Yaban hayatı' },
      { left: 'Forest', right: 'Orman' },
      { left: 'Recycle', right: 'Geri dönüştürmek' },
      { left: 'Protect', right: 'Korumak' },
      { left: 'Habitat', right: 'Doğal yaşam alanı' },
    ],
  },
  {
    shortLabel: 'Theme 8',
    title: 'Life in the Universe & Future',
    subtitle: 'Evrende ve Gelecekte Yaşam · Uzay, gezegenler ve teknoloji',
    matchPairs: [
      { left: 'Planet', right: 'Gezegen' },
      { left: 'Spaceship', right: 'Uzay gemisi' },
      { left: 'Galaxy', right: 'Galaksi' },
      { left: 'Future', right: 'Gelecek' },
      { left: 'Robot', right: 'Robot' },
    ],
  },
]);

const EN_GRADE5_CYD = buildThemes('en-5-cyd', [
  ...EN_GRADE5_STANDARD.slice(0, 5).map((t) => ({
    shortLabel: t.shortLabel,
    title: t.title,
    subtitle: `1. Kitap · ${t.subtitle}`,
    matchPairs: t.matchPairs.map((p) => ({ left: p.left, right: p.right })),
  })),
  {
    shortLabel: 'Theme 6',
    title: 'Life in the World',
    subtitle: '1. Kitap · Dünyada Yaşam, yemekler ve kültürler',
    matchPairs: EN_GRADE5_STANDARD[5].matchPairs,
  },
  {
    shortLabel: 'Theme 7',
    title: 'Life in Nature',
    subtitle: '1. Kitap · Doğada Yaşam, canlılar ve doğayı koruma',
    matchPairs: EN_GRADE5_STANDARD[6].matchPairs,
  },
  {
    shortLabel: 'Theme 8',
    title: 'Life in the Universe',
    subtitle: '1. Kitap · Evrende Yaşam ve gezegenler',
    matchPairs: EN_GRADE5_STANDARD[7].matchPairs,
  },
  {
    shortLabel: 'Theme 9',
    title: 'School Life & Education',
    subtitle: '2. Kitap · Okul Yaşamı ve Eğitim, kurallar ve projeler',
    matchPairs: [
      { left: 'Project', right: 'Proje' },
      { left: 'Assembly', right: 'Okul töreni' },
      { left: 'Science lab', right: 'Fen laboratuvarı' },
      { left: 'Assignment', right: 'Ödev / Görev' },
      { left: 'Uniform', right: 'Okul forması' },
    ],
  },
  {
    shortLabel: 'Theme 10',
    title: 'Classroom Life & Learning',
    subtitle: '2. Kitap · Sınıf Yaşamı ve Öğrenme yöntemleri',
    matchPairs: [
      { left: 'Pair work', right: 'İkili çalışma' },
      { left: 'Take notes', right: 'Not almak' },
      { left: 'Pronunciation', right: 'Telaffuz' },
      { left: 'Presentation', right: 'Sunum' },
      { left: 'Vocabulary', right: 'Kelime dağarcığı' },
    ],
  },
  {
    shortLabel: 'Theme 11',
    title: 'Personal Life & Well-Being',
    subtitle: '2. Kitap · Kişisel Yaşam ve İyi Oluş, sağlıklı yaşam',
    matchPairs: [
      { left: 'Healthy habit', right: 'Sağlıklı alışkanlık' },
      { left: 'Confident', right: 'Özgüvenli' },
      { left: 'Balanced diet', right: 'Dengeli beslenme' },
      { left: 'Exercise', right: 'Egzersiz' },
      { left: 'Cheerful', right: 'Neşeli' },
    ],
  },
  {
    shortLabel: 'Theme 12',
    title: 'Family Life & Home',
    subtitle: '2. Kitap · Aile Yaşamı ve Ev, konut tipleri ve roller',
    matchPairs: [
      { left: 'Cottage', right: 'Kır evi' },
      { left: 'Apartment', right: 'Apartman dairesi' },
      { left: 'Share chores', right: 'Ev işlerini paylaşmak' },
      { left: 'Support', right: 'Desteklemek' },
      { left: 'Neighbourhood', right: 'Mahalle' },
    ],
  },
  {
    shortLabel: 'Theme 13',
    title: 'Life in the Neighbourhood, City & Social Life',
    subtitle: '2. Kitap · Şehirde ve Sosyal Yaşamda iletişim',
    matchPairs: [
      { left: 'Public transport', right: 'Toplu taşıma' },
      { left: 'Community', right: 'Topluluk' },
      { left: 'Art gallery', right: 'Sanat galerisi' },
      { left: 'Traffic light', right: 'Trafik ışığı' },
      { left: 'Town square', right: 'Şehir meydanı' },
    ],
  },
  {
    shortLabel: 'Theme 14',
    title: 'Life in the World & Culture',
    subtitle: '2. Kitap · Dünya ve Kültür, kutlamalar ve gelenekler',
    matchPairs: [
      { left: 'Heritage', right: 'Kültürel miras' },
      { left: 'Cuisine', right: 'Mutfak kültürü' },
      { left: 'Landmark', right: 'Simge yapı' },
      { left: 'Hospitality', right: 'Misafirperverlik' },
      { left: 'Folk dance', right: 'Halk oyunu' },
    ],
  },
  {
    shortLabel: 'Theme 15',
    title: 'Life in Nature',
    subtitle: '2. Kitap · Doğada Yaşam, iklim ve çevre bilinci',
    matchPairs: [
      { left: 'Climate', right: 'İklim' },
      { left: 'Renewable energy', right: 'Yenilenebilir enerji' },
      { left: 'Endangered', right: 'Nesli tehlikede' },
      { left: 'Clean water', right: 'Temiz su' },
      { left: 'Ecosystem', right: 'Ekosistem' },
    ],
  },
  {
    shortLabel: 'Theme 16',
    title: 'Life in the Universe & Future',
    subtitle: '2. Kitap · Evren ve Gelecek, uzay keşifleri',
    matchPairs: [
      { left: 'Astronaut', right: 'Astronot' },
      { left: 'Solar system', right: 'Güneş sistemi' },
      { left: 'Satellite', right: 'Uydu' },
      { left: 'Innovation', right: 'Yenilik / İnovasyon' },
      { left: 'Telescope', right: 'Teleskop' },
    ],
  },
]);

const EN_MAARIF_EXTENDED = buildThemes('en-ext', [
  {
    shortLabel: 'Theme 1',
    title: 'School Life & Education',
    subtitle: 'Okul Yaşamı ve Eğitim · Roller, kurallar ve sorumluluklar',
    matchPairs: [
      { left: 'Education', right: 'Eğitim' },
      { left: 'Responsibility', right: 'Sorumluluk' },
      { left: 'Attendance', right: 'Devam durumu' },
      { left: 'Guidance', right: 'Rehberlik' },
      { left: 'Semester', right: 'Dönem' },
    ],
  },
  {
    shortLabel: 'Theme 2',
    title: 'Classroom Life & Learning',
    subtitle: 'Sınıf Yaşamı ve Öğrenme · Çalışma becerileri ve sınıf etkinlikleri',
    matchPairs: [
      { left: 'Workshop', right: 'Atölye' },
      { left: 'Research', right: 'Araştırma' },
      { left: 'Collaboration', right: 'İş birliği' },
      { left: 'Feedback', right: 'Geri bildirim' },
      { left: 'Summary', right: 'Özet' },
    ],
  },
  {
    shortLabel: 'Theme 3',
    title: 'Personal Life & Well-Being',
    subtitle: 'Kişisel Yaşam ve İyi Oluş · Dış görünüş, karakter ve sağlık',
    matchPairs: [
      { left: 'Well-being', right: 'İyi oluş / Esenlik' },
      { left: 'Generous', right: 'Cömert' },
      { left: 'Honest', right: 'Dürüst' },
      { left: 'Mindfulness', right: 'Farkındalık' },
      { left: 'Appearance', right: 'Dış görünüş' },
    ],
  },
  {
    shortLabel: 'Theme 4',
    title: 'Family Life & Home',
    subtitle: 'Aile Yaşamı ve Ev · Meslekler, ev tipleri ve aile bağları',
    matchPairs: [
      { left: 'Architect', right: 'Mimar' },
      { left: 'Household', right: 'Ev halkı' },
      { left: 'Detached house', right: 'Müstakil ev' },
      { left: 'Occupation', right: 'Meslek' },
      { left: 'Generation', right: 'Kuşak / Nesil' },
    ],
  },
  {
    shortLabel: 'Theme 5',
    title: 'Life in the Neighbourhood, City & Social Life',
    subtitle: 'Mahalle, Şehir ve Sosyal Yaşam · Etkinlikler ve ulaşım',
    matchPairs: [
      { left: 'Exhibition', right: 'Sergi' },
      { left: 'Subway', right: 'Metro' },
      { left: 'Municipality', right: 'Belediye' },
      { left: 'Volunteer', right: 'Gönüllü' },
      { left: 'Pedestrian', right: 'Yaya' },
    ],
  },
  {
    shortLabel: 'Theme 6',
    title: 'Life in the World & Culture',
    subtitle: 'Dünyada Yaşam ve Kültür · Ülkeler, diller ve dünya mutfağı',
    matchPairs: [
      { left: 'Diversity', right: 'Çeşitlilik' },
      { left: 'Monument', right: 'Anıt' },
      { left: 'Tradition', right: 'Gelenek' },
      { left: 'Multilingual', right: 'Çok dilli' },
      { left: 'Global citizen', right: 'Dünya vatandaşı' },
    ],
  },
  {
    shortLabel: 'Theme 7',
    title: 'Life in Nature & Global Problems',
    subtitle: 'Doğada Yaşam ve Küresel Sorunlar · Çevre koruma ve çözümler',
    matchPairs: [
      { left: 'Global warming', right: 'Küresel ısınma' },
      { left: 'Deforestation', right: 'Ormansızlaşma' },
      { left: 'Sustainability', right: 'Sürdürülebilirlik' },
      { left: 'Pollution', right: 'Kirlilik' },
      { left: 'Conservation', right: 'Doğayı koruma' },
    ],
  },
  {
    shortLabel: 'Theme 8',
    title: 'Life in the Universe & Future',
    subtitle: 'Evrende ve Gelecekte Yaşam · Gezegenler ve gelecek öngörüleri',
    matchPairs: [
      { left: 'Orbit', right: 'Yörünge' },
      { left: 'Gravity', right: 'Yer çekimi' },
      { left: 'Exploration', right: 'Keşif' },
      { left: 'Artificial intelligence', right: 'Yapay zekâ' },
      { left: 'Spacecraft', right: 'Uzay aracı' },
    ],
  },
]);

const EN_GRADE7_UNITS = buildThemes('en-7', [
  {
    shortLabel: 'Unit 1',
    title: 'Appearance and Personality',
    subtitle: 'Dış Görünüş ve Kişilik · Karşılaştırma sıfatları',
    matchPairs: [
      { left: 'Stubborn', right: 'İnatçı' },
      { left: 'Generous', right: 'Cömert' },
      { left: 'Easygoing', right: 'Uyumlu' },
      { left: 'Well-built', right: 'Yapılı' },
      { left: 'Punctual', right: 'Dakik' },
    ],
  },
  {
    shortLabel: 'Unit 2',
    title: 'Sports',
    subtitle: 'Sporlar ve Aktiviteler · Ekipmanlar ve sıklık zarfları',
    matchPairs: [
      { left: 'Archery', right: 'Okçuluk' },
      { left: 'Equipment', right: 'Ekipman' },
      { left: 'Spectator', right: 'Seyirci' },
      { left: 'Score a goal', right: 'Gol atmak' },
      { left: 'Train hard', right: 'Sıkı antrenman yapmak' },
    ],
  },
  {
    shortLabel: 'Unit 3',
    title: 'Biographies',
    subtitle: 'Biyografiler · Geçmiş zaman ve önemli hayat olayları',
    matchPairs: [
      { left: 'Invent', right: 'İcat etmek' },
      { left: 'Graduate', right: 'Mezun olmak' },
      { left: 'Award', right: 'Ödül' },
      { left: 'Discover', right: 'Keşfetmek' },
      { left: 'Scholarship', right: 'Burs' },
    ],
  },
  {
    shortLabel: 'Unit 4',
    title: 'Wild Animals',
    subtitle: 'Vahşi Hayvanlar · Yaşam alanları ve nesli tükenen türler',
    matchPairs: [
      { left: 'Extinct', right: 'Nesli tükenmiş' },
      { left: 'Carnivore', right: 'Etçil' },
      { left: 'Mammal', right: 'Memeli' },
      { left: 'Hunt', right: 'Avlamak' },
      { left: 'Habitat', right: 'Doğal yaşam alanı' },
    ],
  },
  {
    shortLabel: 'Unit 5',
    title: 'Television',
    subtitle: 'Televizyon · Program türleri ve tercihler',
    matchPairs: [
      { left: 'Documentary', right: 'Belgesel' },
      { left: 'Quiz show', right: 'Bilgi yarışması' },
      { left: 'Commercial', right: 'Reklam' },
      { left: 'Remote control', right: 'Uzaktan kumanda' },
      { left: 'News', right: 'Haberler' },
    ],
  },
  {
    shortLabel: 'Unit 6',
    title: 'Celebrations',
    subtitle: 'Kutlamalar · Partiler, davetiyeler ve hazırlıklar',
    matchPairs: [
      { left: 'Invitation card', right: 'Davetiye kartı' },
      { left: 'Beverage', right: 'İçecek' },
      { left: 'Guest list', right: 'Misafir listesi' },
      { left: 'Decorate', right: 'Süslemek' },
      { left: 'Wrap a gift', right: 'Hediye paketlemek' },
    ],
  },
  {
    shortLabel: 'Unit 7',
    title: 'Dreams',
    subtitle: 'Hayaller · Gelecek tahminleri ve beklentiler',
    matchPairs: [
      { left: 'Predict', right: 'Tahmin etmek' },
      { left: 'Peaceful', right: 'Huzurlu' },
      { left: 'Career', right: 'Kariyer' },
      { left: 'Imagine', right: 'Hayal etmek' },
      { left: 'Believe', right: 'İnanmak' },
    ],
  },
  {
    shortLabel: 'Unit 8',
    title: 'Public Buildings',
    subtitle: 'Kamu Binaları · Şehirdeki kurumlar ve amaçlar',
    matchPairs: [
      { left: 'City hall', right: 'Belediye binası' },
      { left: 'Amusement park', right: 'Lunapark' },
      { left: 'Greengrocer', right: 'Manav' },
      { left: 'Police station', right: 'Polis merkezi' },
      { left: 'Art gallery', right: 'Sanat galerisi' },
    ],
  },
  {
    shortLabel: 'Unit 9',
    title: 'Environment',
    subtitle: 'Çevre · Doğa dostu çözümler ve geri dönüşüm',
    matchPairs: [
      { left: 'Renewable', right: 'Yenilenebilir' },
      { left: 'Air pollution', right: 'Hava kirliliği' },
      { left: 'Pesticide', right: 'Tarım ilacı' },
      { left: 'Solar panel', right: 'Güneş paneli' },
      { left: 'Recycle bin', right: 'Geri dönüşüm kutusu' },
    ],
  },
  {
    shortLabel: 'Unit 10',
    title: 'Planets',
    subtitle: 'Gezegenler · Uzay, yörünge ve gözlem',
    matchPairs: [
      { left: 'Dwarf planet', right: 'Cüce gezegen' },
      { left: 'Moon', right: 'Ay / Uydu' },
      { left: 'Launch', right: 'Fırlatmak' },
      { left: 'Surface', right: 'Yüzey' },
      { left: 'Evidence', right: 'Kanıt' },
    ],
  },
]);

const EN_GRADE8_UNITS = buildThemes('en-8', [
  {
    shortLabel: 'Unit 1',
    title: 'Friendship',
    subtitle: 'Arkadaşlık · Davet, kabul/red ve arkadaşlık değerleri',
    matchPairs: [
      { left: 'Count on', right: 'Güvenmek' },
      { left: 'Back up', right: 'Desteklemek' },
      { left: 'Get on well', right: 'İyi anlaşmak' },
      { left: 'Awesome', right: 'Harika' },
      { left: 'Refuse', right: 'Reddetmek' },
    ],
  },
  {
    shortLabel: 'Unit 2',
    title: 'Teen Life',
    subtitle: 'Gençlik Yaşamı · Tercihler, müzik ve günlük rutinler',
    matchPairs: [
      { left: 'Prefer', right: 'Tercih etmek' },
      { left: 'Teenager', right: 'Genç' },
      { left: 'Trendy', right: 'Modaya uygun' },
      { left: 'Campfire', right: 'Kamp ateşi' },
      { left: 'Unbearable', right: 'Katlanılmaz' },
    ],
  },
  {
    shortLabel: 'Unit 3',
    title: 'In the Kitchen',
    subtitle: 'Mutfakta · Yemek tarifleri ve pişirme yöntemleri',
    matchPairs: [
      { left: 'Ingredient', right: 'Malzeme' },
      { left: 'Preheat', right: 'Önceden ısıtmak' },
      { left: 'Slice', right: 'Dilimlemek' },
      { left: 'Boil', right: 'Kaynatmak' },
      { left: 'Tablespoon', right: 'Yemek kaşığı' },
    ],
  },
  {
    shortLabel: 'Unit 4',
    title: 'On the Phone',
    subtitle: 'Telefonda · Görüşme kalıpları ve mesaj bırakma',
    matchPairs: [
      { left: 'Hold on', right: 'Hatta kalmak' },
      { left: 'Put through', right: 'Telefonu bağlamak' },
      { left: 'Available', right: 'Müsait' },
      { left: 'Appointment', right: 'Randevu' },
      { left: 'Hang up', right: 'Telefonu kapatmak' },
    ],
  },
  {
    shortLabel: 'Unit 5',
    title: 'The Internet',
    subtitle: 'İnternet · Çevrim içi güvenlik ve alışkanlıklar',
    matchPairs: [
      { left: 'Attachment', right: 'E-posta eki' },
      { left: 'Upload', right: 'Yüklemek' },
      { left: 'Password', right: 'Şifre' },
      { left: 'Confirm', right: 'Onaylamak' },
      { left: 'Search engine', right: 'Arama motoru' },
    ],
  },
  {
    shortLabel: 'Unit 6',
    title: 'Adventures',
    subtitle: 'Maceralar · Doğa sporları ve karşılaştırmalar',
    matchPairs: [
      { left: 'Challenging', right: 'Zorlayıcı' },
      { left: 'Paragliding', right: 'Yamaç paraşütü' },
      { left: 'Courage', right: 'Cesaret' },
      { left: 'Safety gear', right: 'Güvenlik ekipmanı' },
      { left: 'Scuba diving', right: 'Tüplü dalış' },
    ],
  },
  {
    shortLabel: 'Unit 7',
    title: 'Tourism',
    subtitle: 'Turizm · Tatil türleri, tarihî yerler ve deneyimler',
    matchPairs: [
      { left: 'Destination', right: 'Varış noktası' },
      { left: 'Accommodation', right: 'Konaklama' },
      { left: 'Ancient', right: 'Antik / Eski' },
      { left: 'All-inclusive', right: 'Her şey dâhil' },
      { left: 'Souvenir', right: 'Hediyelik eşya' },
    ],
  },
  {
    shortLabel: 'Unit 8',
    title: 'Chores',
    subtitle: 'Ev İşleri · Sorumluluklar ve ev kuralları',
    matchPairs: [
      { left: 'Load the dishwasher', right: 'Bulaşık makinesini doldurmak' },
      { left: 'Responsibility', right: 'Sorumluluk' },
      { left: 'Do the laundry', right: 'Çamaşır yıkamak' },
      { left: 'Take out the garbage', right: 'Çöpü çıkarmak' },
      { left: 'Vacuum', right: 'Elektrikli süpürgeyle çekmek' },
    ],
  },
  {
    shortLabel: 'Unit 9',
    title: 'Science',
    subtitle: 'Bilim · İcatlar, bilim insanları ve keşifler',
    matchPairs: [
      { left: 'Vaccination', right: 'Aşılama' },
      { left: 'Microscope', right: 'Mikroskop' },
      { left: 'Breakthrough', right: 'Büyük buluş' },
      { left: 'Test tube', right: 'Deney tüpü' },
      { left: 'Gravity', right: 'Yer çekimi' },
    ],
  },
  {
    shortLabel: 'Unit 10',
    title: 'Natural Forces',
    subtitle: 'Doğal Afetler · Önlemler ve çevre uyarıları',
    matchPairs: [
      { left: 'Earthquake', right: 'Deprem' },
      { left: 'Drought', right: 'Kuraklık' },
      { left: 'Flood', right: 'Sel' },
      { left: 'Avalanche', right: 'Çığ' },
      { left: 'Take precautions', right: 'Önlem almak' },
    ],
  },
]);

const EN_GRADE9_THEMES = buildThemes('en-9', [
  EN_GRADE5_STANDARD[0],
  EN_GRADE5_STANDARD[1],
  {
    shortLabel: 'Theme 3',
    title: 'Personal Life: Physical Appearance & Personality',
    subtitle: 'Kişisel Yaşam · Fiziksel görünüş, kişilik ve duygular',
    matchPairs: [
      { left: 'Appearance', right: 'Dış görünüş' },
      { left: 'Confident', right: 'Özgüvenli' },
      { left: 'Sense of humour', right: 'Mizah anlayışı' },
      { left: 'Reliable', right: 'Güvenilir' },
      { left: 'Curly hair', right: 'Kıvırcık saç' },
    ],
  },
  EN_GRADE5_STANDARD[3],
  {
    shortLabel: 'Theme 5',
    title: 'Life in the House & Neighbourhood',
    subtitle: 'Evde ve Mahallede Yaşam · Ev eşyaları ve konum tarifleri',
    matchPairs: [
      { left: 'Balcony', right: 'Balkon' },
      { left: 'Neighbourhood', right: 'Mahalle' },
      { left: 'Across from', right: 'Karşısında' },
      { left: 'Bookstore', right: 'Kitapçı' },
      { left: 'Furniture', right: 'Mobilya' },
    ],
  },
  {
    shortLabel: 'Theme 6',
    title: 'Life in the City & Country',
    subtitle: 'Şehirde ve Ülkede Yaşam · Seyahat, şehirler ve yemekler',
    matchPairs: [
      { left: 'Capital city', right: 'Başkent' },
      { left: 'Transportation', right: 'Ulaşım' },
      { left: 'Rural area', right: 'Kırsal bölge' },
      { left: 'Local dish', right: 'Yöresel yemek' },
      { left: 'Landmark', right: 'Tarihî simge' },
    ],
  },
  {
    shortLabel: 'Theme 7',
    title: 'Life in the World & Nature',
    subtitle: 'Dünyada ve Doğada Yaşam · Doğa harikaları ve çevre',
    matchPairs: [
      { left: 'Rainforest', right: 'Yağmur ormanı' },
      { left: 'Waterfall', right: 'Şelale' },
      { left: 'Eco-friendly', right: 'Çevre dostu' },
      { left: 'Endangered species', right: 'Nesli tehlikedeki türler' },
      { left: 'Climate change', right: 'İklim değişikliği' },
    ],
  },
  EN_GRADE5_STANDARD[7],
]);

const EN_GRADE12_THEMES = buildThemes('en-12', [
  {
    shortLabel: 'Theme 1',
    title: 'School Life, Classroom Life & Education',
    subtitle: 'Okul, Sınıf ve Eğitim · Yükseköğretim ve kariyer planlama',
    matchPairs: EN_MAARIF_EXTENDED[0].matchPairs,
  },
  {
    shortLabel: 'Theme 2',
    title: 'Personal Life & Well-Being',
    subtitle: 'Kişisel Yaşam ve İyi Oluş · Ruhsal denge ve değerler',
    matchPairs: EN_MAARIF_EXTENDED[2].matchPairs,
  },
  {
    shortLabel: 'Theme 3',
    title: 'Family Life & Home',
    subtitle: 'Aile Yaşamı ve Ev · Aile iletişimi ve bağımsız yaşam',
    matchPairs: EN_MAARIF_EXTENDED[3].matchPairs,
  },
  {
    shortLabel: 'Theme 4',
    title: 'City & Social Life',
    subtitle: 'Şehir ve Sosyal Yaşam · Toplumsal sorumluluk ve şehir kültürü',
    matchPairs: EN_MAARIF_EXTENDED[4].matchPairs,
  },
  {
    shortLabel: 'Theme 5',
    title: 'Life in the Cultural and Natural World',
    subtitle: 'Kültürel ve Doğal Dünyada Yaşam · Küresel sürdürülebilirlik',
    matchPairs: EN_MAARIF_EXTENDED[6].matchPairs,
  },
  {
    shortLabel: 'Theme 6',
    title: 'Life in the Universe & Future',
    subtitle: 'Evren ve Gelecek · Uzay teknolojileri ve yeni meslekler',
    matchPairs: EN_MAARIF_EXTENDED[7].matchPairs,
  },
]);

/* ---------------- ALMANCA MEB DERS KİTABI TEMALARI ---------------- */
const DE_GRADE5_THEMES = buildThemes('de-5', [
  {
    shortLabel: 'Lektion 1',
    title: 'Ich und Du',
    subtitle: 'Ben ve Sen · Selamlaşma, vedalaşma, kendini tanıtma ve alfabe',
    matchPairs: [
      { left: 'Guten Tag', right: 'İyi günler' },
      { left: 'Ich heiße...', right: 'Benim adım...' },
      { left: 'Wie geht’s?', right: 'Nasılsın?' },
      { left: 'Tschüss', right: 'Hoşça kal' },
      { left: 'Danke schön', right: 'Çok teşekkürler' },
    ],
  },
  {
    shortLabel: 'Lektion 2',
    title: 'Das bin ich!',
    subtitle: 'İşte Ben! · 0–20 sayılar, yaş, ülkeler ve diller',
    matchPairs: [
      { left: 'Zwanzig', right: 'Yirmi' },
      { left: 'Ich wohne in...', right: '... şehrinde yaşıyorum' },
      { left: 'Türkei', right: 'Türkiye' },
      { left: 'Deutsch', right: 'Almanca' },
      { left: 'Wie alt bist du?', right: 'Kaç yaşındasın?' },
    ],
  },
  {
    shortLabel: 'Lektion 3',
    title: 'Meine Familie',
    subtitle: 'Ailem · Aile bireyleri, akrabalar ve temel meslekler',
    matchPairs: [
      { left: 'Die Mutter', right: 'Anne' },
      { left: 'Der Vater', right: 'Baba' },
      { left: 'Die Schwester', right: 'Kız kardeş' },
      { left: 'Der Bruder', right: 'Erkek kardeş' },
      { left: 'Die Großeltern', right: 'Büyükanne ve büyükbaba' },
    ],
  },
  {
    shortLabel: 'Lektion 4',
    title: 'Meine Schule',
    subtitle: 'Okulum · Okul eşyaları, renkler ve okulun bölümleri',
    matchPairs: [
      { left: 'Der Bleistift', right: 'Kurşun kalem' },
      { left: 'Das Buch', right: 'Kitap' },
      { left: 'Die Schultasche', right: 'Okul çantası' },
      { left: 'Grün', right: 'Yeşil' },
      { left: 'Die Bibliothek', right: 'Kütüphane' },
    ],
  },
  {
    shortLabel: 'Lektion 5',
    title: 'Der Schulalltag',
    subtitle: 'Okul Günü · Haftanın günleri, ders adları ve saatler',
    matchPairs: [
      { left: 'Montag', right: 'Pazartesi' },
      { left: 'Der Stundenplan', right: 'Ders programı' },
      { left: 'Mathematik', right: 'Matematik' },
      { left: 'Die Pause', right: 'Teneffüs' },
      { left: 'Wie spät ist es?', right: 'Saat kaç?' },
    ],
  },
  {
    shortLabel: 'Lektion 6',
    title: 'Sport',
    subtitle: 'Spor · Spor dalları ve boş zaman etkinlikleri',
    matchPairs: [
      { left: 'Fußball spielen', right: 'Futbol oynamak' },
      { left: 'Schwimmen', right: 'Yüzmek' },
      { left: 'Basketball', right: 'Basketbol' },
      { left: 'Rad fahren', right: 'Bisiklet sürmek' },
      { left: 'Mein Lieblingssport', right: 'En sevdiğim spor' },
    ],
  },
]);

const DE_GENERAL_THEMES = buildThemes('de-gen', [
  {
    shortLabel: 'Lektion 1',
    title: 'Meine Hobbys',
    subtitle: 'Hobilerim · Müzik, kitap, spor ve boş zaman tercihleri',
    matchPairs: [
      { left: 'Musik hören', right: 'Müzik dinlemek' },
      { left: 'Bücher lesen', right: 'Kitap okumak' },
      { left: 'Freunde treffen', right: 'Arkadaşlarla buluşmak' },
      { left: 'Gitarre spielen', right: 'Gitar çalmak' },
      { left: 'Fotografieren', right: 'Fotoğraf çekmek' },
    ],
  },
  {
    shortLabel: 'Lektion 2',
    title: 'Mein Tag',
    subtitle: 'Günüm · Günlük rutinler, saatler ve günün bölümleri',
    matchPairs: [
      { left: 'Aufstehen', right: 'Kalkmak' },
      { left: 'Frühstücken', right: 'Kahvaltı yapmak' },
      { left: 'Am Nachmittag', right: 'Öğleden sonra' },
      { left: 'Hausaufgaben machen', right: 'Ödev yapmak' },
      { left: 'Schlafen gehen', right: 'Uyumaya gitmek' },
    ],
  },
  {
    shortLabel: 'Lektion 3',
    title: 'Die Jahreszeiten',
    subtitle: 'Mevsimler · Aylar, mevsimler ve hava durumu',
    matchPairs: [
      { left: 'Der Frühling', right: 'İlkbahar' },
      { left: 'Der Sommer', right: 'Yaz' },
      { left: 'Der Herbst', right: 'Sonbahar' },
      { left: 'Der Winter', right: 'Kış' },
      { left: 'Die Sonne scheint', right: 'Güneş parlıyor' },
    ],
  },
  {
    shortLabel: 'Lektion 4',
    title: 'Essen und Trinken',
    subtitle: 'Yeme ve İçme · Yiyecekler, içecekler ve sipariş kalıpları',
    matchPairs: [
      { left: 'Das Wasser', right: 'Su' },
      { left: 'Das Brot', right: 'Ekmek' },
      { left: 'Der Apfel', right: 'Elma' },
      { left: 'Guten Appetit!', right: 'Afiyet olsun!' },
      { left: 'Lecker', right: 'Lezzetli' },
    ],
  },
  {
    shortLabel: 'Lektion 5',
    title: 'Meine Stadt',
    subtitle: 'Şehrim · Mekânlar, yön sorma ve ulaşım',
    matchPairs: [
      { left: 'Der Bahnhof', right: 'Tren istasyonu' },
      { left: 'Links', right: 'Sol' },
      { left: 'Rechts', right: 'Sağ' },
      { left: 'Das Museum', right: 'Müze' },
      { left: 'Die Straße', right: 'Cadde / Sokak' },
    ],
  },
  {
    shortLabel: 'Lektion 6',
    title: 'Feste und Reisen',
    subtitle: 'Bayramlar ve Seyahat · Tatil planları ve kültürel günler',
    matchPairs: [
      { left: 'Die Reise', right: 'Yolculuk' },
      { left: 'Der Urlaub', right: 'Tatil' },
      { left: 'Das Fest', right: 'Bayram / Şenlik' },
      { left: 'Der Koffer', right: 'Valiz' },
      { left: 'Gute Reise!', right: 'İyi yolculuklar!' },
    ],
  },
]);

/* ---------------- FRANSIZCA MEB DERS KİTABI TEMALARI ---------------- */
const FR_TEXTBOOK_THEMES = buildThemes('fr-meb', [
  {
    shortLabel: 'Unité 1',
    title: 'Bonjour !',
    subtitle: 'Merhaba! · Tanışma, selamlaşma, isim, yaş ve alfabe',
    matchPairs: [
      { left: 'Bonjour', right: 'Günaydın / İyi günler' },
      { left: 'Je m’appelle...', right: 'Benim adım...' },
      { left: 'Comment ça va ?', right: 'Nasılsın?' },
      { left: 'Merci beaucoup', right: 'Çok teşekkürler' },
      { left: 'Au revoir', right: 'Hoşça kal' },
    ],
  },
  {
    shortLabel: 'Unité 2',
    title: 'Qui suis-je ?',
    subtitle: 'Ben Kimim? · Kişisel bilgiler, aile ve yakın çevre',
    matchPairs: [
      { left: 'La famille', right: 'Aile' },
      { left: 'Mon ami', right: 'Arkadaşım' },
      { left: 'J’ai onze ans', right: 'On bir yaşındayım' },
      { left: 'La mère', right: 'Anne' },
      { left: 'Le frère', right: 'Erkek kardeş' },
    ],
  },
  {
    shortLabel: 'Unité 3',
    title: 'Mon École',
    subtitle: 'Okulum · Sınıf eşyaları, renkler ve okul bölümleri',
    matchPairs: [
      { left: 'Le cahier', right: 'Defter' },
      { left: 'Le stylo', right: 'Tükenmez kalem' },
      { left: 'La salle de classe', right: 'Derslik' },
      { left: 'Vert', right: 'Yeşil' },
      { left: 'La bibliothèque', right: 'Kütüphane' },
    ],
  },
  {
    shortLabel: 'Unité 4',
    title: 'Mon Emploi du Temps',
    subtitle: 'Ders Programım · Günler, saatler ve günlük rutinler',
    matchPairs: [
      { left: 'Lundi', right: 'Pazartesi' },
      { left: 'Quelle heure est-il ?', right: 'Saat kaç?' },
      { left: 'Les mathématiques', right: 'Matematik' },
      { left: 'La récréation', right: 'Teneffüs' },
      { left: 'Le matin', right: 'Sabah' },
    ],
  },
  {
    shortLabel: 'Unité 5',
    title: 'Les Loisirs et les Sports',
    subtitle: 'Hobiler ve Sporlar · Boş zaman etkinlikleri ve tercihler',
    matchPairs: [
      { left: 'J’aime lire', right: 'Okumayı severim' },
      { left: 'La natation', right: 'Yüzme' },
      { left: 'Les échecs', right: 'Satranç' },
      { left: 'La musique', right: 'Müzik' },
      { left: 'Le sport', right: 'Spor' },
    ],
  },
]);

/* ---------------- DİĞER DİLLER İÇİN TEMATİK DERS KİTABI TEMALARI ---------------- */
function getLocalizedStandardThemes(languageId: string): SmartBoardThemeConfig[] {
  if (languageId === 'spanish') {
    return buildThemes('es-meb', [
      {
        shortLabel: 'Tema 1',
        title: '¡Hola! Mi Escuela',
        subtitle: 'Okul Yaşamı ve Tanışma · Selamlaşma ve sınıf dili',
        matchPairs: [
          { left: 'Buenos días', right: 'Günaydın' },
          { left: 'Me llamo...', right: 'Benim adım...' },
          { left: 'Profesor', right: 'Öğretmen' },
          { left: 'Libro', right: 'Kitap' },
          { left: 'Muchas gracias', right: 'Çok teşekkürler' },
        ],
      },
      {
        shortLabel: 'Tema 2',
        title: 'Mi Familia y Yo',
        subtitle: 'Kişisel Yaşam ve Aile · Akrabalar, sayılar ve renkler',
        matchPairs: [
          { left: 'Familia', right: 'Aile' },
          { left: 'Hermano', right: 'Erkek kardeş' },
          { left: 'Amigo', right: 'Arkadaş' },
          { left: 'Azul', right: 'Mavi' },
          { left: 'Veinte', right: 'Yirmi' },
        ],
      },
      {
        shortLabel: 'Tema 3',
        title: 'La Vida Diaria',
        subtitle: 'Günlük Yaşam ve Zaman · Saatler ve rutinler',
        matchPairs: [
          { left: 'Desayuno', right: 'Kahvaltı' },
          { left: 'Mañana', right: 'Sabah / Yarın' },
          { left: 'Estudiar', right: 'Ders çalışmak' },
          { left: 'Reloj', right: 'Saat' },
          { left: 'Todos los días', right: 'Her gün' },
        ],
      },
      {
        shortLabel: 'Tema 4',
        title: 'Comida y Bebidas',
        subtitle: 'Yiyecek, İçecek ve Kafe · Sipariş verme ve lezzetler',
        matchPairs: [
          { left: 'Agua', right: 'Su' },
          { left: 'Pan', right: 'Ekmek' },
          { left: 'Manzana', right: 'Elma' },
          { left: 'Delicioso', right: 'Lezzetli' },
          { left: 'Por favor', right: 'Lütfen' },
        ],
      },
      {
        shortLabel: 'Tema 5',
        title: 'La Ciudad y El Mundo',
        subtitle: 'Şehir, Yönler ve Doğa · Mekânlar ve kültürel yaşam',
        matchPairs: [
          { left: 'Biblioteca', right: 'Kütüphane' },
          { left: 'Museo', right: 'Müze' },
          { left: 'A la derecha', right: 'Sağa doğru' },
          { left: 'Naturaleza', right: 'Doğa' },
          { left: 'Viaje', right: 'Yolculuk' },
        ],
      },
    ]);
  }

  return EN_GRADE5_STANDARD.map((item, idx) => ({
    ...item,
    id: `${languageId}-t-${idx + 1}`,
    shortLabel: `Tema ${idx + 1}`,
  }));
}

export function getTextbookThemesForSelection(
  grade: string | null,
  programMode: 'standard' | 'cyd' | null,
  languageId: string | null
): { catalogLabel: string; themes: SmartBoardThemeConfig[] } {
  const safeGrade = grade ?? '5. Sınıf';
  const isCyd = programMode === 'cyd';
  const lang = languageId ?? 'english';

  if (lang === 'german') {
    if (safeGrade === '5. Sınıf') {
      return {
        catalogLabel: 'MEB 5. Sınıf Almanca Ders Kitabı (A1.1)',
        themes: DE_GRADE5_THEMES,
      };
    }
    return {
      catalogLabel: `MEB ${safeGrade} Almanca Ders Kitabı`,
      themes: DE_GENERAL_THEMES,
    };
  }

  if (lang === 'french') {
    return {
      catalogLabel: `MEB ${safeGrade} Fransızca Ders Kitabı (A1.1)`,
      themes: FR_TEXTBOOK_THEMES,
    };
  }

  if (lang === 'english' || lang === 'cyd-all') {
    if (safeGrade === '1. Sınıf') {
      return {
        catalogLabel: '1. Sınıf İlkokul İngilizce Temaları',
        themes: EN_PRIMARY_THEMES,
      };
    }
    if (safeGrade === '2. Sınıf' || safeGrade === '3. Sınıf') {
      return {
        catalogLabel: `MEB ${safeGrade} İngilizce Ders Kitabı (Türkiye Yüzyılı Maarif Modeli)`,
        themes: EN_PRIMARY_THEMES,
      };
    }
    if (safeGrade === '4. Sınıf') {
      return {
        catalogLabel: 'MEB 4. Sınıf İngilizce Ders Kitabı Üniteleri',
        themes: EN_GRADE4_UNITS,
      };
    }
    if (safeGrade === '5. Sınıf') {
      return isCyd
        ? {
            catalogLabel: 'MEB 5. Sınıf ÇYD (Çoklu Yabancı Dil) İngilizce Kitapları (16 Tema)',
            themes: EN_GRADE5_CYD,
          }
        : {
            catalogLabel: 'MEB 5. Sınıf Standart İngilizce Ders Kitabı (Maarif Modeli)',
            themes: EN_GRADE5_STANDARD,
          };
    }
    if (safeGrade === '6. Sınıf') {
      return {
        catalogLabel: isCyd
          ? 'MEB 6. Sınıf ÇYD (Multi English) Ders Kitabı Temaları'
          : 'MEB 6. Sınıf İngilizce Ders Kitabı (Maarif Modeli)',
        themes: EN_MAARIF_EXTENDED,
      };
    }
    if (safeGrade === '7. Sınıf') {
      return {
        catalogLabel: 'MEB 7. Sınıf İngilizce Ders Kitabı Üniteleri',
        themes: EN_GRADE7_UNITS,
      };
    }
    if (safeGrade === '8. Sınıf') {
      return {
        catalogLabel: 'MEB 8. Sınıf LGS İngilizce Ders Kitabı Üniteleri',
        themes: EN_GRADE8_UNITS,
      };
    }
    if (safeGrade === '9. Sınıf') {
      return {
        catalogLabel: 'MEB 9. Sınıf İngilizce Ders Kitabı (Maarif Modeli B1.1)',
        themes: EN_GRADE9_THEMES,
      };
    }
    if (safeGrade === '10. Sınıf' || safeGrade === '11. Sınıf') {
      return {
        catalogLabel: `MEB ${safeGrade} İngilizce Ders Kitabı (Maarif Modeli)`,
        themes: EN_MAARIF_EXTENDED,
      };
    }
    if (safeGrade === '12. Sınıf') {
      return {
        catalogLabel: 'MEB 12. Sınıf İngilizce Ders Kitabı (Maarif Modeli B1.4)',
        themes: EN_GRADE12_THEMES,
      };
    }
    return {
      catalogLabel: `${safeGrade} Akademik & İleri İngilizce Temaları`,
      themes: EN_MAARIF_EXTENDED,
    };
  }

  return {
    catalogLabel: `${safeGrade} Ders Kitabı Temaları`,
    themes: getLocalizedStandardThemes(lang),
  };
}
