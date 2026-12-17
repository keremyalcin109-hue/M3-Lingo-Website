export type MascotShapeId =
  | 'COOKIE'
  | 'CLOVER'
  | 'SQUIRCLE'
  | 'STARBURST'
  | 'FLOWER'
  | 'SUN'
  | 'HEART'
  | 'CLOUD';

export type MascotMoodId =
  | 'HAPPY'
  | 'CURIOUS'
  | 'CELEBRATING'
  | 'THINKING'
  | 'MATH_WIZARD'
  | 'CHESS_MASTER';

export interface MascotShapeOption {
  id: MascotShapeId;
  label: string;
}

export interface MascotThemeOption {
  id: string;
  label: string;
  topColor: string;
  bottomColor: string;
  bellyColor: string;
  sparkColor: string;
}

export interface MascotMoodOption {
  id: MascotMoodId;
  label: string;
  caption: string;
}

export const MASCOT_SHAPES: MascotShapeOption[] = [
  { id: 'COOKIE', label: 'Kurabiye' },
  { id: 'CLOVER', label: 'Yonca' },
  { id: 'SQUIRCLE', label: 'Yastık' },
  { id: 'STARBURST', label: 'Yıldız' },
  { id: 'FLOWER', label: 'Çiçek' },
  { id: 'SUN', label: 'Güneş' },
  { id: 'HEART', label: 'Kalp' },
  { id: 'CLOUD', label: 'Bulut' },
];

export const MASCOT_THEMES: MascotThemeOption[] = [
  {
    id: 'EMERALD',
    label: 'Nane',
    topColor: '#34E89E',
    bottomColor: '#00A878',
    bellyColor: '#E3FFF2',
    sparkColor: '#FF6B4A',
  },
  {
    id: 'COBALT',
    label: 'Kobalt',
    topColor: '#7B89FF',
    bottomColor: '#3F4DE8',
    bellyColor: '#EDF0FF',
    sparkColor: '#FFB800',
  },
  {
    id: 'TANGERINE',
    label: 'Mandalina',
    topColor: '#FF9F43',
    bottomColor: '#E64827',
    bellyColor: '#FFF0E5',
    sparkColor: '#FFCF56',
  },
  {
    id: 'BERRY',
    label: 'Frambuaz',
    topColor: '#FF6B9D',
    bottomColor: '#C92A6D',
    bellyColor: '#FFEAF2',
    sparkColor: '#FFD166',
  },
  {
    id: 'AMETHYST',
    label: 'Lavanta',
    topColor: '#B784FF',
    bottomColor: '#6C47FF',
    bellyColor: '#F3ECFF',
    sparkColor: '#34E89E',
  },
  {
    id: 'SUNSHINE',
    label: 'Güneş',
    topColor: '#FFD84D',
    bottomColor: '#F59E0B',
    bellyColor: '#FFFBE6',
    sparkColor: '#E9355B',
  },
  {
    id: 'TEAL',
    label: 'Turkuaz',
    topColor: '#3BE8C8',
    bottomColor: '#0A8577',
    bellyColor: '#DCFFF8',
    sparkColor: '#FF6B4A',
  },
];

export const MASCOT_MOODS: MascotMoodOption[] = [
  { id: 'HAPPY', label: 'Mutlu', caption: 'Günlük ders karşılaması' },
  { id: 'CURIOUS', label: 'Meraklı', caption: 'Yeni kelime keşfi' },
  { id: 'CELEBRATING', label: 'Kutlama', caption: 'Seri ve ders tamamlama' },
  { id: 'THINKING', label: 'Düşünen', caption: 'İpucu ve hafıza kancası' },
  { id: 'MATH_WIZARD', label: 'Matematik Büyücüsü', caption: '20 ünitelik Matematik parkuru' },
  { id: 'CHESS_MASTER', label: 'Satranç Ustası', caption: '12 ünitelik Satranç parkuru' },
];

export interface LanguageLessonSample {
  id: string;
  languageName: string;
  nativeTitle: string;
  speechLang: string;
  hookTitle: string;
  storyIntro: string;
  visualAnchor: string;
  goldenRule: string;
  speakText: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LANGUAGE_SAMPLES: LanguageLessonSample[] = [
  {
    id: 'english',
    languageName: 'İngilizce',
    nativeTitle: 'English · 12 Ünite',
    speechLang: 'en-GB',
    hookTitle: 'Londra Kafe Senaryosu',
    storyIntro:
      "Londra'da güneşli bir kafeye girdiğini hayal et! Baristaya gülümseyip 'Hello' dediğin an buzlar erir; kahveni alırken 'Thank you' demek ise günü güzelleştirir.",
    visualAnchor: "Hel-lo melodisi kapıyı açar · 'Th' sesinde dil diş ucuna hafifçe dokunur",
    goldenRule: "'Thank you' derken dilini dişlerinin arasına hafifçe dokundur ve 'th' sesini yumuşak çıkar.",
    speakText: 'Hello, thank you very much!',
    prompt: 'Bir kafede teşekkür etmek için doğru ve doğal ifadeyi seçin:',
    options: ['Thank you very much!', 'Good morning water.', 'One two three please.'],
    correctIndex: 0,
    explanation: "'Thank you very much!' günlük konuşmada içten ve kibar teşekkürün temel kalıbıdır.",
  },
  {
    id: 'spanish',
    languageName: 'İspanyolca',
    nativeTitle: 'Español · 12 Ünite',
    speechLang: 'es-ES',
    hookTitle: 'Görünmez H Kuralı',
    storyIntro:
      "Madrid'de sıcak bir meydana adım attığını düşün! Herkes neşeyle 'Hola!' diye selamlaşıyor; baştaki H harfi ise güneşin altında tamamen sessiz kalıyor.",
    visualAnchor: "Hola → 'O-la!' diye okunur · Gracias → Zarafet (grace) kökü",
    goldenRule: "İspanyolcada kelime başındaki 'H' harfi asla okunmaz; 'Hola' doğrudan 'O-la' olarak telaffuz edilir.",
    speakText: 'Hola, muchas gracias!',
    prompt: 'İspanyolcada "Merhaba, çok teşekkürler!" demek için hangisi doğrudur?',
    options: ['Hola, muchas gracias!', 'Bonjour, merci beaucoup!', 'Uno, dos, tres!'],
    correctIndex: 0,
    explanation: "'Hola' merhaba, 'muchas gracias' ise çok teşekkürler anlamına gelir.",
  },
  {
    id: 'french',
    languageName: 'Fransızca',
    nativeTitle: 'Français · 12 Ünite',
    speechLang: 'fr-FR',
    hookTitle: 'Bon + Jour = İyi Günler',
    storyIntro:
      "Paris'te taze kruvasan kokulu bir fırına giriyorsun! Fırıncıya 'Bonjour' deyip ekmeğini aldığında 'Merci beaucoup' demek bütün kapıları açar.",
    visualAnchor: 'Bon (iyi) + Jour (gün) · Sondaki ünsüzler fısıltı gibi yumuşak',
    goldenRule: "Fransızca kelimelerin sonundaki pek çok ünsüz harf yazılır ama okunmaz; vurgu yumuşakça son hecede toplanır.",
    speakText: 'Bonjour, merci beaucoup.',
    prompt: 'Fransızcada "İyi günler, çok teşekkür ederim" ifadesi hangisidir?',
    options: ['Bonjour, merci beaucoup.', 'Hola, por favor.', 'Hello, my friend.'],
    correctIndex: 0,
    explanation: "'Bonjour' günaydın/iyi günler, 'merci beaucoup' ise çok teşekkür ederim demektir.",
  },
];

export interface MathProblemSample {
  id: string;
  unitTitle: string;
  hookTitle: string;
  storyIntro: string;
  goldenRule: string;
  equationDisplay: string;
  hint: string;
  quickChoices: string[];
  correctAnswer: string;
  explanation: string;
}

export const MATH_SAMPLES: MathProblemSample[] = [
  {
    id: 'math-pct',
    unitTitle: 'Ünite 1: Sayıların Gücü & İşlem Önceliği',
    hookTitle: 'VIP Kapısı Hikayesi (P-Ç-T)',
    storyIntro:
      'İşlemleri bir konser girişi gibi hayal et! Parantez ( ) VIP kapısıdır; içeride kim varsa en önce onlar girer. Ardından Çarpma/Bölme hızlı trenle geçer; Toplama ve Çıkarma ise el ele yürüyerek en son gelir.',
    goldenRule: 'Soldan sağa giderken önce parantez içi, sonra çarpma/bölme, en son toplama/çıkarma yapılır!',
    equationDisplay: '( 8 + 4 ) × 2 − 5 = ?',
    hint: 'Önce parantez içindeki (8 + 4) toplamını bul, sonra 2 ile çarp.',
    quickChoices: ['19', '11', '24', '21'],
    correctAnswer: '19',
    explanation: 'Parantez içi 8 + 4 = 12. Ardından çarpma: 12 × 2 = 24. Son olarak çıkarma: 24 − 5 = 19.',
  },
  {
    id: 'math-percent',
    unitTitle: 'Ünite 7: Yüzdeler, İndirim & Kâr-Zarar',
    hookTitle: '100 Parçalı Pasta Kuralı',
    storyIntro:
      'Mağazada 400 TL’lik bir üründe %25 indirim gördüğünde yüzdeyi dörtte bire çevir! 400’ün çeyreği 100 TL indirim demektir.',
    goldenRule: '%25 = 1/4, %50 = 1/2 ve %10 = 1/10 kısayolları zihinden alışveriş hesabını saniyelere indirir.',
    equationDisplay: '400 − ( 400 × %25 ) = ?',
    hint: '400 sayısının %25’ini (dörtte birini) bul ve 400’den çıkar.',
    quickChoices: ['300', '325', '350', '275'],
    correctAnswer: '300',
    explanation: '400’ün %25’i 100 eder. 400 − 100 = 300 TL indirimli fiyattır.',
  },
  {
    id: 'math-pythagoras',
    unitTitle: 'Ünite 14: Üçgenler & Pisagor Bağıntısı',
    hookTitle: '3-4-5 Özel Dik Üçgeni',
    storyIntro:
      'Dik kenarları 6 ve 8 birim olan bir dik üçgen gördüğünde, bunun 3-4-5 üçgeninin tam 2 katı olduğunu hemen fark edebilirsin!',
    goldenRule: 'Dik üçgende a² + b² = c² eşitliği geçerlidir; 3-4-5 ve 6-8-10 en hızlı özel üçgenlerdir.',
    equationDisplay: '√( 6² + 8² ) = ?',
    hint: '6² = 36 ve 8² = 64 toplamının karekökünü al.',
    quickChoices: ['10', '14', '12', '8'],
    correctAnswer: '10',
    explanation: '36 + 64 = 100 ve √100 = 10 bulunur.',
  },
];

export interface ChessPieceData {
  type: 'K' | 'Q' | 'R' | 'B' | 'N' | 'P';
  color: 'W' | 'B';
  symbol: string;
  label: string;
}

export interface ChessPuzzleSample {
  id: string;
  title: string;
  subtitle: string;
  hint: string;
  explanation: string;
  expectedFrom: string;
  expectedTo: string;
  board: Record<string, ChessPieceData>;
}

export const CHESS_PUZZLES: ChessPuzzleSample[] = [
  {
    id: 'chess-backrank',
    title: 'Ünite 4: Arka Sıra Koridor Matı',
    subtitle: 'Beyaz oynar · Kaleyi 8. yataya çıkararak siyah şahı mat et',
    hint: 'Siyah piyonlar kendi şahının önünü kapatıyor. a1 karesindeki beyaz kaleyi a8 karesine sür!',
    explanation: 'Ka8# hamlesiyle siyah şah arka sırada sıkışır ve kendi piyonları kaçış karelerini tıkadığı için mat olur.',
    expectedFrom: 'a1',
    expectedTo: 'a8',
    board: {
      g8: { type: 'K', color: 'B', symbol: '♚', label: 'Siyah Şah' },
      f7: { type: 'P', color: 'B', symbol: '♟', label: 'Siyah Piyon' },
      g7: { type: 'P', color: 'B', symbol: '♟', label: 'Siyah Piyon' },
      h7: { type: 'P', color: 'B', symbol: '♟', label: 'Siyah Piyon' },
      a1: { type: 'R', color: 'W', symbol: '♖', label: 'Beyaz Kale' },
      g1: { type: 'K', color: 'W', symbol: '♔', label: 'Beyaz Şah' },
    },
  },
  {
    id: 'chess-queenmate',
    title: 'Ünite 1: Öpücük Matı (Sağ Köşe)',
    subtitle: 'Beyaz oynar · Filin koruduğu g7 karesine veziri yerleştir',
    hint: 'c3 karesindeki fil g7 karesini koruyor. h6 karesindeki veziri g7 karesine oyna!',
    explanation: 'Vg7# hamlesi şaha bitişik mat yapar; siyah şah veziri alamaz çünkü c3 karesindeki beyaz fil onu korumaktadır.',
    expectedFrom: 'h6',
    expectedTo: 'g7',
    board: {
      g8: { type: 'K', color: 'B', symbol: '♚', label: 'Siyah Şah' },
      f8: { type: 'R', color: 'B', symbol: '♜', label: 'Siyah Kale' },
      h7: { type: 'P', color: 'B', symbol: '♟', label: 'Siyah Piyon' },
      h6: { type: 'Q', color: 'W', symbol: '♕', label: 'Beyaz Vezir' },
      c3: { type: 'B', color: 'W', symbol: '♗', label: 'Beyaz Fil' },
      g1: { type: 'K', color: 'W', symbol: '♔', label: 'Beyaz Şah' },
    },
  },
  {
    id: 'chess-knightfork',
    title: 'Ünite 5: Altın At Çatalı',
    subtitle: 'Beyaz oynar · Aynı anda şah ve kaleye saldıran kareyi bul',
    hint: 'c5 karesindeki at d7 karesine zıplarsa hem e8 şahını hem f8 kalesini tehdit eder!',
    explanation: 'Ad7+ hamlesi mükemmel bir çataldır; siyah şah kaçmak zorunda kalınca beyaz f8 kalesini kazanır.',
    expectedFrom: 'c5',
    expectedTo: 'd7',
    board: {
      e8: { type: 'K', color: 'B', symbol: '♚', label: 'Siyah Şah' },
      f8: { type: 'R', color: 'B', symbol: '♜', label: 'Siyah Kale' },
      c5: { type: 'N', color: 'W', symbol: '♘', label: 'Beyaz At' },
      g1: { type: 'K', color: 'W', symbol: '♔', label: 'Beyaz Şah' },
    },
  },
  {
    id: 'chess-smothered',
    title: 'Ünite 7: Boğmaca Matı',
    subtitle: 'Beyaz oynar · Rakip taşların sıkıştırdığı şaha atla mat yap',
    hint: 'h8 köşesindeki siyah şahı g8 kalesi ve g7/h7 piyonları hapsediyor. Atı f7 karesine sıçrat!',
    explanation: 'Af7# klasik Boğmaca Matıdır; at tüm taşların üzerinden atlayarak sıkışmış şaha mat verir.',
    expectedFrom: 'g5',
    expectedTo: 'f7',
    board: {
      h8: { type: 'K', color: 'B', symbol: '♚', label: 'Siyah Şah' },
      g8: { type: 'R', color: 'B', symbol: '♜', label: 'Siyah Kale' },
      g7: { type: 'P', color: 'B', symbol: '♟', label: 'Siyah Piyon' },
      h7: { type: 'P', color: 'B', symbol: '♟', label: 'Siyah Piyon' },
      g5: { type: 'N', color: 'W', symbol: '♘', label: 'Beyaz At' },
      g1: { type: 'K', color: 'W', symbol: '♔', label: 'Beyaz Şah' },
    },
  },
];

export const LANGUAGE_UNIT_LIST: string[] = [
  'Ünite 1: Selamlaşma & Temel İfadeler',
  'Ünite 2: Sayılar, Renkler & Aile',
  'Ünite 3: Günlük Yaşam & Zaman',
  'Ünite 4: Yiyecek, İçecek & Kafe',
  'Ünite 5: Seyahat, Şehir & Yönler',
  'Ünite 6: Okul, Bilim & Teknoloji',
  'Ünite 7: Doğa, Hayvanlar & Renkler',
  'Ünite 8: Alışveriş, Giyim & Ev',
  'Ünite 9: Sağlık, Spor & Müzik',
  'Ünite 10: Fiiller & Cümle Ustası',
  'Ünite 11: Kültür, Misafirperverlik & Sohbet',
  'Ünite 12: Ustalık & ÇYD İleri Pratik',
];

export const MATH_UNIT_LIST: string[] = [
  'Ünite 1: Sayıların Gücü & İşlem Önceliği',
  'Ünite 2: Kesirler & Cebir',
  'Ünite 3: Çarpım Tablosu & Zihinden Çarpma',
  'Ünite 4: Bölme & Bölünebilme Kuralları',
  'Ünite 5: Tam Sayılar & Negatif Dünya',
  'Ünite 6: Ondalık Gösterimler',
  'Ünite 7: Yüzdeler, İndirim & Kâr-Zarar',
  'Ünite 8: Oran & Orantı Problemleri',
  'Ünite 9: Üslü Sayılar & Kuvvetler',
  'Ünite 10: Kareköklü İfadeler',
  'Ünite 11: Birinci Dereceden Denklemler',
  'Ünite 12: Cebirsel İfadeler & Özdeşlikler',
  'Ünite 13: Açılar, Doğrular & Çokgenler',
  'Ünite 14: Üçgenler & Pisagor Bağıntısı',
  'Ünite 15: Çember, Daire & Alan Hesapları',
  'Ünite 16: Katı Cisimler & Hacim',
  'Ünite 17: Veri Analizi & Ortalama',
  'Ünite 18: Sayma & Olasılık',
  'Ünite 19: Hız, Zaman & Yaş Problemleri',
  'Ünite 20: Matematik Olimpiyatı & Mantık',
];

export const CHESS_UNIT_LIST: string[] = [
  'Ünite 1: 1 Hamlede Mat',
  'Ünite 2: Açılış & Oyunsonu',
  'Ünite 3: Taş Hareketleri & Koordinatlar',
  'Ünite 4: Koridor & Merdiven Matları',
  'Ünite 5: At Çatalı & Çifte Tehdit',
  'Ünite 6: Açmaz (Pin) & Şiş (Skewer)',
  'Ünite 7: Açarak Şah & Boğmaca',
  'Ünite 8: Vezir & Fil Kuşatması',
  'Ünite 9: Piyon Terfisi & Kare Kuralı',
  'Ünite 10: Kale Oyunsonları',
  'Ünite 11: Klasik Açılışlar',
  'Ünite 12: Büyükusta Taktik Maratonu',
];

export const REPO_ARCHITECTURE_CARDS = [
  {
    index: '01',
    title: 'Genişletilmiş Müfredat & 500+ Ders Kapasitesi',
    subtitle: 'LanguageCurriculumExpansion · MathAndChessExpansion',
    description:
      'Her dünya dili 12 üniteye, Matematik parkuru 20 üniteye ve Satranç parkuru 12 üniteye genişletildi. Firestore ve yerel depo tamamlanan ders sınırı 200’den 500’e çıkarıldı.',
    codeRef: 'M3LingoRepository.kt · LanguageExpansionData.kt · MathAndChessExpansion.kt',
  },
  {
    index: '02',
    title: 'Akıllı Yapay Zeka Öğretmeni',
    subtitle: 'AiTutorRepository · İstenen Her Dilde Ders Üretimi',
    description:
      'Yerleşik 12 dile ek olarak kullanıcılar istediği herhangi bir dili yazarak yapay zeka üzerinden anlık hikaye, hafıza kartları, kelime dizme ve çoktan seçmeli dersler oluşturabilir.',
    codeRef: 'AiTutorRepository.kt · WorldLanguagesCurriculum.kt',
  },
  {
    index: '03',
    title: 'Dinamik Kurs Seçici & Sınıf Modu',
    subtitle: 'CoursePickerSheet · ClassroomSection',
    description:
      'CoursePickerSheet artık tüm dillerde arama ve dinamik ders sayısı gösterir. Eğitmenler sınıf oluşturup duyuru paylaşabilir, öğrenciler katılım koduyla XP tablosuna katılır.',
    codeRef: 'CoursePickerSheet.kt · ClassroomSection.kt',
  },
  {
    index: '04',
    title: 'Material 3 Expressive & Çevrimdışı Misafir Modu',
    subtitle: 'Color.kt · GuestSessionStore · StreakShareScreen',
    description:
      'Fredoka, Plus Jakarta Sans ve JetBrains Mono tipografisiyle Compose Canvas maskotu, açık/koyu tema, Firebase eşitlemesi ve hesap açmadan tam yerel Misafir Oturumu desteklenir.',
    codeRef: 'M3LingoMascot.kt · GuestSessionStore.kt · firestore.rules',
  },
];
