import {
  CHESS_UNIT_LIST,
  ChessPieceData,
  LANGUAGE_UNIT_LIST,
  MATH_UNIT_LIST,
} from './m3LingoData';
import { SMART_BOARD_LANGUAGES } from './smartBoardGrades';

export type WebLessonKind = 'language' | 'math' | 'chess';

export interface LessonPair {
  id: string;
  left: string;
  right: string;
}

export interface WebAppLesson {
  id: string;
  trackId: string;
  trackTitle: string;
  unitIndex: number;
  unitTitle: string;
  kind: WebLessonKind;
  xpReward: number;
  hookTitle: string;
  storyIntro: string;
  visualAnchor: string;
  goldenRule: string;
  speakText?: string;
  speechLang?: string;
  matchPairs: LessonPair[];
  // Language sentence assembly
  wordOrderPrompt?: string;
  wordOrderTokens?: string[];
  wordOrderTarget?: string;
  // Math equation challenge
  mathEquation?: string;
  mathChoices?: string[];
  mathCorrectAnswer?: string;
  mathSteps?: string[];
  // Chess board challenge
  chessBoard?: Record<string, ChessPieceData>;
  chessExpectedFrom?: string;
  chessExpectedTo?: string;
  chessPrompt?: string;
  // Final quiz step
  quizPrompt: string;
  quizOptions: string[];
  quizCorrectIndex: number;
  quizExplanation: string;
  isAiGenerated?: boolean;
}

const LANGUAGE_EXTRA_WORDS_BY_LANG: Record<string, LessonPair[][]> = {
  english: [
    [
      { id: 'u1', left: 'Hello', right: 'Merhaba' },
      { id: 'u2', left: 'Please', right: 'Lütfen' },
      { id: 'u3', left: 'Thank you', right: 'Teşekkürler' },
      { id: 'u4', left: 'Excuse me', right: 'Affedersiniz' },
    ],
    [
      { id: 'u5', left: 'Breakfast', right: 'Kahvaltı' },
      { id: 'u6', left: 'Schedule', right: 'Program' },
      { id: 'u7', left: 'Tomorrow', right: 'Yarın' },
      { id: 'u8', left: 'Station', right: 'İstasyon' },
    ],
    [
      { id: 'u9', left: 'Discover', right: 'Keşfetmek' },
      { id: 'u10', left: 'Library', right: 'Kütüphane' },
      { id: 'u11', left: 'Adventure', right: 'Macera' },
      { id: 'u12', left: 'Thoughtful', right: 'Düşünceli' },
    ],
  ],
  spanish: [
    [
      { id: 's1', left: 'Hola', right: 'Merhaba' },
      { id: 's2', left: 'Gracias', right: 'Teşekkürler' },
      { id: 's3', left: 'Por favor', right: 'Lütfen' },
      { id: 's4', left: 'Buenos días', right: 'Günaydın' },
    ],
    [
      { id: 's5', left: 'Viaje', right: 'Yolculuk' },
      { id: 's6', left: 'Escuela', right: 'Okul' },
      { id: 's7', left: 'Amigo', right: 'Arkadaş' },
      { id: 's8', left: 'Ciudad', right: 'Şehir' },
    ],
  ],
  german: [
    [
      { id: 'g1', left: 'Hallo', right: 'Merhaba' },
      { id: 'g2', left: 'Danke', right: 'Teşekkürler' },
      { id: 'g3', left: 'Bitte', right: 'Lütfen' },
      { id: 'g4', left: 'Guten Tag', right: 'İyi günler' },
    ],
    [
      { id: 'g5', left: 'Freund', right: 'Arkadaş' },
      { id: 'g6', left: 'Wasser', right: 'Su' },
      { id: 'g7', left: 'Buch', right: 'Kitap' },
      { id: 'g8', left: 'Bahnhof', right: 'Tren garı' },
    ],
  ],
  french: [
    [
      { id: 'f1', left: 'Bonjour', right: 'Günaydın / İyi günler' },
      { id: 'f2', left: 'Merci', right: 'Teşekkürler' },
      { id: 'f3', left: "S'il vous plaît", right: 'Lütfen' },
      { id: 'f4', left: 'Au revoir', right: 'Hoşça kal' },
    ],
    [
      { id: 'f5', left: 'Pain', right: 'Ekmek' },
      { id: 'f6', left: 'École', right: 'Okul' },
      { id: 'f7', left: 'Ville', right: 'Şehir' },
      { id: 'f8', left: 'Temps', right: 'Zaman' },
    ],
  ],
  japanese: [
    [
      { id: 'j1', left: 'Konnichiwa', right: 'Merhaba' },
      { id: 'j2', left: 'Arigatou', right: 'Teşekkürler' },
      { id: 'j3', left: 'Sumimasen', right: 'Affedersiniz' },
      { id: 'j4', left: 'Sayounara', right: 'Hoşça kal' },
    ],
    [
      { id: 'j5', left: 'Tomodachi', right: 'Arkadaş' },
      { id: 'j6', left: 'Eki', right: 'İstasyon' },
      { id: 'j7', left: 'Mizu', right: 'Su' },
      { id: 'j8', left: 'Hon', right: 'Kitap' },
    ],
  ],
  korean: [
    [
      { id: 'k1', left: 'Annyeonghaseyo', right: 'Merhaba' },
      { id: 'k2', left: 'Gamsahamnida', right: 'Teşekkür ederim' },
      { id: 'k3', left: 'Chingu', right: 'Arkadaş' },
      { id: 'k4', left: 'Juseyo', right: 'Lütfen veriniz' },
    ],
  ],
  arabic: [
    [
      { id: 'a1', left: 'Marhaba', right: 'Merhaba' },
      { id: 'a2', left: 'Shukran', right: 'Teşekkürler' },
      { id: 'a3', left: 'Min fadlik', right: 'Lütfen' },
      { id: 'a4', left: 'Sabah al-khayr', right: 'Günaydın' },
    ],
  ],
  italian: [
    [
      { id: 'i1', left: 'Ciao', right: 'Merhaba' },
      { id: 'i2', left: 'Grazie', right: 'Teşekkürler' },
      { id: 'i3', left: 'Per favore', right: 'Lütfen' },
      { id: 'i4', left: 'Buongiorno', right: 'Günaydın' },
    ],
  ],
  chinese: [
    [
      { id: 'c1', left: 'Nǐ hǎo', right: 'Merhaba' },
      { id: 'c2', left: 'Xièxie', right: 'Teşekkürler' },
      { id: 'c3', left: 'Qǐng', right: 'Lütfen' },
      { id: 'c4', left: 'Zàijiàn', right: 'Hoşça kal' },
    ],
  ],
  portuguese: [
    [
      { id: 'p1', left: 'Olá', right: 'Merhaba' },
      { id: 'p2', left: 'Obrigado', right: 'Teşekkürler' },
      { id: 'p3', left: 'Por favor', right: 'Lütfen' },
      { id: 'p4', left: 'Bom dia', right: 'Günaydın' },
    ],
  ],
  russian: [
    [
      { id: 'r1', left: 'Privet', right: 'Merhaba' },
      { id: 'r2', left: 'Spasibo', right: 'Teşekkürler' },
      { id: 'r3', left: 'Pozhaluysta', right: 'Lütfen' },
      { id: 'r4', left: 'Dobroye utro', right: 'Günaydın' },
    ],
  ],
  turkish: [
    [
      { id: 't1', left: 'Merhaba', right: 'Hello' },
      { id: 't2', left: 'Teşekkürler', right: 'Thank you' },
      { id: 't3', left: 'Lütfen', right: 'Please' },
      { id: 't4', left: 'Günaydın', right: 'Good morning' },
    ],
  ],
};

const MATH_UNIT_DATA: {
  hookTitle: string;
  storyIntro: string;
  goldenRule: string;
  equation: string;
  choices: string[];
  answer: string;
  steps: string[];
  pairs: LessonPair[];
  quizPrompt: string;
  quizOptions: string[];
  quizCorrectIndex: number;
  quizExplanation: string;
}[] = [
  {
    hookTitle: 'VIP Kapısı Hikayesi (P-Ç-T)',
    storyIntro: 'Parantez ( ) VIP kapısıdır; içeride kim varsa önce onlar sahneye çıkar. Sonra çarpma ve bölme hızlı treni geçer; toplama ve çıkarma en son gelir.',
    goldenRule: 'Önce parantez içi, sonra çarpma/bölme, en son toplama/çıkarma yapılır.',
    equation: '( 8 + 4 ) × 2 − 5 = ?',
    choices: ['19', '11', '24', '21'],
    answer: '19',
    steps: ['8 + 4 = 12', '12 × 2 = 24', '24 − 5 = 19'],
    pairs: [
      { id: 'm1-1', left: 'Parantez ( )', right: '1. Öncelik' },
      { id: 'm1-2', left: 'Çarpma / Bölme', right: '2. Öncelik' },
      { id: 'm1-3', left: 'Toplama / Çıkarma', right: '3. Öncelik' },
      { id: 'm1-4', left: '3 + 2 × 4', right: '11' },
    ],
    quizPrompt: '5 + 3 × 6 işleminin sonucu kaçtır?',
    quizOptions: ['23', '48', '18'],
    quizCorrectIndex: 0,
    quizExplanation: 'Önce çarpma: 3 × 6 = 18, ardından 5 + 18 = 23.',
  },
  {
    hookTitle: 'Eşit Dilimli Pasta Paylaşımı',
    storyIntro: 'Paydalar aynıysa pastanın dilimleri aynı boydadır; sadece üstteki dilim sayılarını toplar veya çıkarırsın!',
    goldenRule: 'Kesir toplamada paydalar eşitlenir, sonra sadece paylar toplanır.',
    equation: '1/2 + 1/4 = ?',
    choices: ['3/4', '2/6', '1/3', '2/4'],
    answer: '3/4',
    steps: ['1/2 = 2/4 olur', '2/4 + 1/4 = 3/4'],
    pairs: [
      { id: 'm2-1', left: '1/2', right: 'Yarım (%50)' },
      { id: 'm2-2', left: '1/4', right: 'Çeyrek (%25)' },
      { id: 'm2-3', left: '3/4', right: 'Üç Çeyrek' },
      { id: 'm2-4', left: '2/2', right: '1 Tam' },
    ],
    quizPrompt: '2/3 + 1/6 işleminin sonucu nedir?',
    quizOptions: ['5/6', '3/9', '1/2'],
    quizCorrectIndex: 0,
    quizExplanation: '2/3 kesrini 2 ile genişletirsek 4/6 olur; 4/6 + 1/6 = 5/6.',
  },
  {
    hookTitle: '10 Katı Ekle, Bir Çıkart Sırrı',
    storyIntro: '9 ile çarpmak zor gelirse sayıyı 10 ile çarp ve kendisinden bir tane çıkar! Örn: 9 × 7 = 70 − 7 = 63.',
    goldenRule: 'Zihinden çarpmada sayıyı 10 ve 5’in katlarına parçalamak hızı ikiye katlar.',
    equation: '12 × 5 + 15 = ?',
    choices: ['75', '65', '85', '60'],
    answer: '75',
    steps: ['12 × 5 = 60', '60 + 15 = 75'],
    pairs: [
      { id: 'm3-1', left: '7 × 8', right: '56' },
      { id: 'm3-2', left: '9 × 6', right: '54' },
      { id: 'm3-3', left: '12 × 4', right: '48' },
      { id: 'm3-4', left: '15 × 2', right: '30' },
    ],
    quizPrompt: '9 × 8 kaç eder?',
    quizOptions: ['72', '64', '81'],
    quizCorrectIndex: 0,
    quizExplanation: '80 − 8 = 72.',
  },
  {
    hookTitle: 'Rakamların Sihirli Toplamı',
    storyIntro: 'Bir sayının 3’e bölünüp bölünmediğini anlamak için sayıyı bölmene gerek yok; rakamlarını topla yeter!',
    goldenRule: 'Rakamlar toplamı 3’ün katıysa 3’e, 9’un katıysa 9’a kalansız bölünür.',
    equation: '144 ÷ 12 = ?',
    choices: ['12', '14', '11', '13'],
    answer: '12',
    steps: ['12 × 10 = 120', '144 − 120 = 24 → 24 ÷ 12 = 2 → Toplam 12'],
    pairs: [
      { id: 'm4-1', left: 'Sonu çift', right: '2 ile bölünür' },
      { id: 'm4-2', left: 'Sonu 0 veya 5', right: '5 ile bölünür' },
      { id: 'm4-3', left: 'Rakam toplamı 9k', right: '9 ile bölünür' },
      { id: 'm4-4', left: 'Sonu 0', right: '10 ile bölünür' },
    ],
    quizPrompt: 'Aşağıdaki sayılardan hangisi hem 3’e hem 5’e tam bölünür?',
    quizOptions: ['45', '25', '33'],
    quizCorrectIndex: 0,
    quizExplanation: '45 sayısının sonu 5 olduğu için 5’e, 4+5=9 olduğu için 3’e tam bölünür.',
  },
  {
    hookTitle: 'Sıcaklık Termometresi',
    storyIntro: 'Sıfırın altındaki sayılar soğuk hava gibidir. -5 dereceden hava 8 derece ısınırsa +3 dereceye çıkar.',
    goldenRule: 'İki negatif sayının çarpımı pozitiftir; zıt işaretlilerin çarpımı negatiftir.',
    equation: '( −6 ) × ( −3 ) − 8 = ?',
    choices: ['10', '−26', '26', '−10'],
    answer: '10',
    steps: ['(−6) × (−3) = +18', '18 − 8 = 10'],
    pairs: [
      { id: 'm5-1', left: '−4 + 9', right: '+5' },
      { id: 'm5-2', left: '−7 − 3', right: '−10' },
      { id: 'm5-3', left: '(−2) × (−5)', right: '+10' },
      { id: 'm5-4', left: '(−12) ÷ 4', right: '−3' },
    ],
    quizPrompt: 'Hava −4°C iken 7°C yükselirse sıcaklık kaç olur?',
    quizOptions: ['+3°C', '−11°C', '+11°C'],
    quizCorrectIndex: 0,
    quizExplanation: '−4 + 7 = +3°C.',
  },
  {
    hookTitle: 'Virgülleri Hizala Kuralı',
    storyIntro: 'Ondalık sayıları toplarken virgülleri tıpkı asker gibi alt alta hizalamalısın.',
    goldenRule: 'Ondalık sayıları 10 ile çarpmak virgülü 1 basamak sağa kaydırır.',
    equation: '2,4 + 3,65 = ?',
    choices: ['6,05', '5,69', '6,50', '5,05'],
    answer: '6,05',
    steps: ['2,40 + 3,65', 'Toplam = 6,05'],
    pairs: [
      { id: 'm6-1', left: '0,5', right: '1/2' },
      { id: 'm6-2', left: '0,25', right: '1/4' },
      { id: 'm6-3', left: '0,1 × 10', right: '1' },
      { id: 'm6-4', left: '1,5 + 2,5', right: '4' },
    ],
    quizPrompt: '0,75 ondalık gösteriminin kesir karşılığı nedir?',
    quizOptions: ['3/4', '1/4', '2/5'],
    quizCorrectIndex: 0,
    quizExplanation: '75/100 kesri 25 ile sadeleşirse 3/4 olur.',
  },
  {
    hookTitle: '100 Parçalı Pasta İndirimi',
    storyIntro: '400 TL’lik üründe %25 indirim görünce doğrudan dörde böl! 400 ÷ 4 = 100 TL indirim olur.',
    goldenRule: '%25 = 1/4, %50 = 1/2, %10 = 1/10 kısayolları alışveriş hesabını saniyelere indirir.',
    equation: '400 − ( 400 × %25 ) = ?',
    choices: ['300', '325', '350', '275'],
    answer: '300',
    steps: ['400 × %25 = 100', '400 − 100 = 300'],
    pairs: [
      { id: 'm7-1', left: '%50', right: 'Yarısı (÷2)' },
      { id: 'm7-2', left: '%25', right: 'Çeyreği (÷4)' },
      { id: 'm7-3', left: '%10', right: 'Onda biri (÷10)' },
      { id: 'm7-4', left: '%20', right: 'Beşte biri (÷5)' },
    ],
    quizPrompt: '200 TL’lik kitabın %10 indirimli fiyatı nedir?',
    quizOptions: ['180 TL', '190 TL', '160 TL'],
    quizCorrectIndex: 0,
    quizExplanation: '200’ün %10’u 20 TL’dir. 200 − 20 = 180 TL.',
  },
  {
    hookTitle: 'Tarif Ölçekleme',
    storyIntro: '2 kişilik kek için 3 yumurta gerekiyorsa, 6 kişilik kek için her malzemeyi 3 katına çıkarırsın.',
    goldenRule: 'Doğru orantıda bir çokluk artarken diğeri de aynı oranda artar.',
    equation: '3 / 5 = x / 20 ise x = ?',
    choices: ['12', '15', '9', '10'],
    answer: '12',
    steps: ['20 ÷ 5 = 4 kat', 'x = 3 × 4 = 12'],
    pairs: [
      { id: 'm8-1', left: '1/2 = ?/10', right: '5' },
      { id: 'm8-2', left: '2/3 = ?/9', right: '6' },
      { id: 'm8-3', left: '3/4 = ?/16', right: '12' },
      { id: 'm8-4', left: '5/2 = ?/6', right: '15' },
    ],
    quizPrompt: '4 saatte 240 km giden araç aynı hızla 7 saatte kaç km gider?',
    quizOptions: ['420 km', '360 km', '480 km'],
    quizCorrectIndex: 0,
    quizExplanation: 'Saatte 60 km hızla 7 × 60 = 420 km.',
  },
  {
    hookTitle: 'Kuvvet Kulesi',
    storyIntro: 'Üslü sayılarda tabanlar aynıyken çarpma yapıyorsan üstteki kuvvetleri toplarsın!',
    goldenRule: 'aⁿ · aᵐ = aⁿ⁺ᵐ ve sıfır hariç her sayının 0. kuvveti 1’dir.',
    equation: '2⁴ × 2³ ÷ 2⁵ = ?',
    choices: ['4', '8', '16', '2'],
    answer: '4',
    steps: ['2^(4+3) = 2⁷', '2^(7−5) = 2² = 4'],
    pairs: [
      { id: 'm9-1', left: '2³', right: '8' },
      { id: 'm9-2', left: '3²', right: '9' },
      { id: 'm9-3', left: '5⁰', right: '1' },
      { id: 'm9-4', left: '10²', right: '100' },
    ],
    quizPrompt: '3³ + 2² işleminin sonucu kaçtır?',
    quizOptions: ['31', '13', '27'],
    quizCorrectIndex: 0,
    quizExplanation: '3³ = 27 ve 2² = 4; toplam 31.',
  },
  {
    hookTitle: 'Kare Alanından Kenar Bulma',
    storyIntro: 'Alanı 49 m² olan kare bir bahçenin bir kenarını bulmak için hangi sayının karesi 49 eder diye sorarsın: 7!',
    goldenRule: 'Tam kare sayılar kök dışına tam sayı olarak çıkar.',
    equation: '√64 + √36 = ?',
    choices: ['14', '10', '100', '12'],
    answer: '14',
    steps: ['√64 = 8', '√36 = 6', '8 + 6 = 14'],
    pairs: [
      { id: 'm10-1', left: '√25', right: '5' },
      { id: 'm10-2', left: '√81', right: '9' },
      { id: 'm10-3', left: '√144', right: '12' },
      { id: 'm10-4', left: '√169', right: '13' },
    ],
    quizPrompt: '√121 + √9 işleminin değeri kaçtır?',
    quizOptions: ['14', '12', '15'],
    quizCorrectIndex: 0,
    quizExplanation: '11 + 3 = 14.',
  },
  {
    hookTitle: 'Terazi Dengesi',
    storyIntro: 'Denklem iki kefeli bir terazidir; bir sayı köprünün karşı tarafına geçerken işaretini değiştirir.',
    goldenRule: 'Bilinmeyeni yalnız bırakmak için karşıya geçen terimin işareti tersine döner.',
    equation: '3x − 7 = 20 ise x = ?',
    choices: ['9', '7', '13', '27'],
    answer: '9',
    steps: ['3x = 20 + 7 = 27', 'x = 27 ÷ 3 = 9'],
    pairs: [
      { id: 'm11-1', left: 'x + 5 = 12', right: 'x = 7' },
      { id: 'm11-2', left: '2x = 18', right: 'x = 9' },
      { id: 'm11-3', left: 'x − 4 = 10', right: 'x = 14' },
      { id: 'm11-4', left: '4x + 1 = 9', right: 'x = 2' },
    ],
    quizPrompt: '5x + 3 = 28 denkleminde x kaçtır?',
    quizOptions: ['5', '6', '4'],
    quizCorrectIndex: 0,
    quizExplanation: '5x = 25 ve x = 5.',
  },
  {
    hookTitle: 'İki Kare Farkı Sihri',
    storyIntro: '15² − 5² işlemini kare almadan çöz: (15 − 5) × (15 + 5) = 10 × 20 = 200!',
    goldenRule: 'a² − b² = (a − b)(a + b) özdeşliği büyük sayıları kolaylaştırır.',
    equation: '15² − 5² = ?',
    choices: ['200', '100', '225', '150'],
    answer: '200',
    steps: ['(15 − 5) = 10', '(15 + 5) = 20', '10 × 20 = 200'],
    pairs: [
      { id: 'm12-1', left: '(a − b)(a + b)', right: 'a² − b²' },
      { id: 'm12-2', left: '(a + b)²', right: 'a² + 2ab + b²' },
      { id: 'm12-3', left: '11² − 9²', right: '40' },
      { id: 'm12-4', left: '2x + 3x', right: '5x' },
    ],
    quizPrompt: '13² − 7² sonucu kaçtır?',
    quizOptions: ['120', '36', '100'],
    quizCorrectIndex: 0,
    quizExplanation: '(13 − 7)(13 + 7) = 6 × 20 = 120.',
  },
  {
    hookTitle: 'Üçgenin 180° Sırrı',
    storyIntro: 'Her üçgenin üç köşesindeki açıyı kesip yan yana getirirsen tam bir yarım daire (180°) oluşturur.',
    goldenRule: 'Üçgende iç açılar toplamı 180°, dörtgende ise 360°’dir.',
    equation: '180° − ( 65° + 45° ) = ?',
    choices: ['70°', '80°', '60°', '75°'],
    answer: '70°',
    steps: ['65 + 45 = 110°', '180 − 110 = 70°'],
    pairs: [
      { id: 'm13-1', left: 'Dik Açı', right: '90°' },
      { id: 'm13-2', left: 'Doğru Açı', right: '180°' },
      { id: 'm13-3', left: 'Tam Açı', right: '360°' },
      { id: 'm13-4', left: 'Eşkenar Üçgen Açısı', right: '60°' },
    ],
    quizPrompt: 'İki iç açısı 50° ve 80° olan üçgenin üçüncü açısı kaç derecedir?',
    quizOptions: ['50°', '60°', '40°'],
    quizCorrectIndex: 0,
    quizExplanation: '180 − (50 + 80) = 50°.',
  },
  {
    hookTitle: '3-4-5 Özel Dik Üçgeni',
    storyIntro: 'Dik kenarları 6 ve 8 birim olan dik üçgen, 3-4-5 üçgeninin tam 2 katıdır; hipotenüs hemen 10 çıkar!',
    goldenRule: 'Dik üçgende a² + b² = c² eşitliği geçerlidir.',
    equation: '√( 6² + 8² ) = ?',
    choices: ['10', '14', '12', '8'],
    answer: '10',
    steps: ['36 + 64 = 100', '√100 = 10'],
    pairs: [
      { id: 'm14-1', left: '3 − 4 − ?', right: '5' },
      { id: 'm14-2', left: '5 − 12 − ?', right: '13' },
      { id: 'm14-3', left: '6 − 8 − ?', right: '10' },
      { id: 'm14-4', left: '8 − 15 − ?', right: '17' },
    ],
    quizPrompt: 'Dik kenarları 5 cm ve 12 cm olan dik üçgenin hipotenüsü kaç cm’dir?',
    quizOptions: ['13 cm', '17 cm', '10 cm'],
    quizCorrectIndex: 0,
    quizExplanation: '5² + 12² = 25 + 144 = 169 → √169 = 13 cm.',
  },
  {
    hookTitle: 'Pi Sayısı ve Tekerlek Turu',
    storyIntro: 'Bisiklet tekerleğinin bir tam turu çevresi kadardır: 2 · π · r!',
    goldenRule: 'Çemberin çevresi 2πr, dairenin alanı πr² formülüyle bulunur.',
    equation: 'π = 3 ve r = 5 ise Çevre = ?',
    choices: ['30', '15', '75', '25'],
    answer: '30',
    steps: ['Çevre = 2 × 3 × 5', '= 30'],
    pairs: [
      { id: 'm15-1', left: 'Çap (R)', right: '2 × r' },
      { id: 'm15-2', left: 'Çember Çevresi', right: '2πr' },
      { id: 'm15-3', left: 'Daire Alanı', right: 'πr²' },
      { id: 'm15-4', left: 'Tam Açı Yay', right: '360°' },
    ],
    quizPrompt: 'Yarıçapı 4 cm ve π=3 alınan dairenin alanı kaç cm²’dir?',
    quizOptions: ['48', '24', '12'],
    quizCorrectIndex: 0,
    quizExplanation: 'Alan = 3 × 4² = 3 × 16 = 48 cm².',
  },
  {
    hookTitle: 'Küp ve Prizma Hacmi',
    storyIntro: 'Bir su deposunun alacağı su miktarını bulmak için en, boy ve yüksekliği çarparsın.',
    goldenRule: 'Dikdörtgenler prizmasının hacmi Taban Alanı × Yükseklik formülüyle bulunur.',
    equation: '4 × 5 × 6 = ?',
    choices: ['120', '60', '90', '100'],
    answer: '120',
    steps: ['Taban alanı: 4 × 5 = 20', 'Hacim: 20 × 6 = 120'],
    pairs: [
      { id: 'm16-1', left: 'Küpün ayrıt sayısı', right: '12' },
      { id: 'm16-2', left: 'Küpün yüz sayısı', right: '6' },
      { id: 'm16-3', left: 'Bir kenarı 3 olan küp hacmi', right: '27' },
      { id: 'm16-4', left: 'Silindir hacmi', right: 'πr²h' },
    ],
    quizPrompt: 'Bir ayrıtı 4 cm olan küpün hacmi kaç cm³’tür?',
    quizOptions: ['64', '16', '48'],
    quizCorrectIndex: 0,
    quizExplanation: '4 × 4 × 4 = 64 cm³.',
  },
  {
    hookTitle: 'Adil Paylaşım Ortalaması',
    storyIntro: 'Aritmetik ortalama tüm notları toplayıp herkes arasında eşit paylaştırmak gibidir.',
    goldenRule: 'Aritmetik ortalama = Verilerin Toplamı ÷ Veri Sayısı.',
    equation: '( 12 + 18 + 24 + 26 ) ÷ 4 = ?',
    choices: ['20', '22', '18', '24'],
    answer: '20',
    steps: ['Toplam = 80', '80 ÷ 4 = 20'],
    pairs: [
      { id: 'm17-1', left: 'Aritmetik Ortalama', right: 'Toplam ÷ Adet' },
      { id: 'm17-2', left: 'Mod (Tepe Değer)', right: 'En çok tekrar eden' },
      { id: 'm17-3', left: 'Medyan', right: 'Ortadaki sayı' },
      { id: 'm17-4', left: 'Açıklık', right: 'En büyük − En küçük' },
    ],
    quizPrompt: '10, 15, 20, 35 sayılarının aritmetik ortalaması kaçtır?',
    quizOptions: ['20', '25', '18'],
    quizCorrectIndex: 0,
    quizExplanation: 'Toplam 80 ÷ 4 = 20.',
  },
  {
    hookTitle: 'Şans Torbası Oranı',
    storyIntro: 'Torbadan istediğin rengin çıkma şansı, o rengin sayısının toplam top sayısına oranıdır.',
    goldenRule: 'Olasılık = İstenen Durum Sayısı ÷ Tüm Olası Durumlar (0 ile 1 arasında).',
    equation: '3 Kırmızı, 7 Mavi → P(Kırmızı) = ?',
    choices: ['3/10', '3/7', '7/10', '1/3'],
    answer: '3/10',
    steps: ['Toplam top = 3 + 7 = 10', 'Kırmızı olasılığı = 3/10'],
    pairs: [
      { id: 'm18-1', left: 'Kesin Olay', right: 'Olasılığı 1' },
      { id: 'm18-2', left: 'İmkansız Olay', right: 'Olasılığı 0' },
      { id: 'm18-3', left: 'Madeni Para Yazı', right: '1/2' },
      { id: 'm18-4', left: 'Zar Çift Gelme', right: '3/6 = 1/2' },
    ],
    quizPrompt: 'Bir zar atıldığında üst yüzeye 4’ten büyük sayı gelme olasılığı kaçtır?',
    quizOptions: ['1/3', '1/2', '2/3'],
    quizCorrectIndex: 0,
    quizExplanation: '4’ten büyük sayılar 5 ve 6 (2 adet): 2/6 = 1/3.',
  },
  {
    hookTitle: 'Yol = Hız × Zaman',
    storyIntro: 'Saatte 90 km hızla giden tren 2 saat 20 dakikada kaç km yol alır? 20 dakika saatin üçte biridir!',
    goldenRule: 'Dakikayı saate çevirirken 60’a böl (20 dk = 1/3 saat).',
    equation: '90 × 2 + 90 × (1/3) = ?',
    choices: ['210', '200', '220', '195'],
    answer: '210',
    steps: ['90 × 2 = 180 km', '90 ÷ 3 = 30 km', 'Toplam = 210 km'],
    pairs: [
      { id: 'm19-1', left: 'Yol', right: 'Hız × Zaman' },
      { id: 'm19-2', left: '30 dk', right: '0,5 saat' },
      { id: 'm19-3', left: '15 dk', right: '1/4 saat' },
      { id: 'm19-4', left: 'Yaş farkı yıllar geçse de', right: 'Değişmez' },
    ],
    quizPrompt: 'Bugün yaşları farkı 6 olan iki kardeşin 10 yıl sonra yaşları farkı kaç olur?',
    quizOptions: ['6', '16', '26'],
    quizCorrectIndex: 0,
    quizExplanation: 'İki kişi arasındaki yaş farkı zaman geçse de sabit kalır.',
  },
  {
    hookTitle: 'Gauss’un Ardışık Toplam Sihri',
    storyIntro: '1’den 10’a kadar sayıları tek tek toplama: baştaki ve sondaki sayıları eşle (1+10=11), 5 çift × 11 = 55!',
    goldenRule: '1’den n’e kadar olan sayıların toplamı = n × (n + 1) ÷ 2.',
    equation: '1 + 2 + ... + 10 = ?',
    choices: ['55', '45', '50', '60'],
    answer: '55',
    steps: ['10 × 11 = 110', '110 ÷ 2 = 55'],
    pairs: [
      { id: 'm20-1', left: '1+2+...+5', right: '15' },
      { id: 'm20-2', left: '1+2+...+10', right: '55' },
      { id: 'm20-3', left: 'C(6, 2)', right: '15' },
      { id: 'm20-4', left: 'Fibonacci 1,1,2,3,5,?', right: '8' },
    ],
    quizPrompt: '1’den 20’ye kadar olan tam sayıların toplamı kaçtır?',
    quizOptions: ['210', '200', '190'],
    quizCorrectIndex: 0,
    quizExplanation: '20 × 21 ÷ 2 = 210.',
  },
];

const CHESS_UNIT_PUZZLES: {
  hookTitle: string;
  storyIntro: string;
  goldenRule: string;
  prompt: string;
  expectedFrom: string;
  expectedTo: string;
  board: Record<string, ChessPieceData>;
  pairs: LessonPair[];
  quizPrompt: string;
  quizOptions: string[];
  quizCorrectIndex: number;
  quizExplanation: string;
}[] = [
  {
    hookTitle: 'Öpücük Matı (Vezir + Fil İş Birliği)',
    storyIntro: 'Vezir şahın dibine gelip mat etmek ister ama korunmaya ihtiyacı vardır. Uzaktaki fil g7 karesini koruyorsa vezir güvenle öpücük matı yapar!',
    goldenRule: 'Veziri destekli bir kareye (g7) yerleştirerek şahın kaçışını kapat.',
    prompt: 'Beyaz oynar · h6 karesindeki veziri filin koruduğu g7 karesine oyna:',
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
    pairs: [
      { id: 'c1-1', left: '♕ Vezir', right: '9 Puan · Yatay, dikey, çapraz' },
      { id: 'c1-2', left: '♖ Kale', right: '5 Puan · Yatay ve dikey' },
      { id: 'c1-3', left: '♗ Fil', right: '3 Puan · Çapraz hareket' },
      { id: 'c1-4', left: '♘ At', right: '3 Puan · L şeklinde atlar' },
    ],
    quizPrompt: 'Öpücük matında siyah şah neden veziri alamaz?',
    quizOptions: ['Başka bir beyaz taş veziri koruduğu için', 'Vezir alınamadığı için', 'Şah vezire yaklaşamadığı için'],
    quizCorrectIndex: 0,
    quizExplanation: 'c3 karesindeki beyaz fil g7 karesini koruduğu için şah veziri alamaz.',
  },
  {
    hookTitle: 'Koridor (Arka Sıra) Matı',
    storyIntro: 'Rok yapmış bir şah kendi piyon duvarının arkasında güvende sanır ama piyonlar aynı zamanda kendi şahının kaçışını tıkar!',
    goldenRule: 'Kale 8. yataya indiğinde piyonlar şahın önünü kapatıyorsa tek hamlede mat olur.',
    prompt: 'Beyaz oynar · a1 karesindeki kaleyi a8 karesine çıkararak mat et:',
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
    pairs: [
      { id: 'c2-1', left: 'Arka Sıra Matı', right: '8. yatay koridorunda sıkıştırma' },
      { id: 'c2-2', left: 'Hava Deliği (Luft)', right: 'h6 veya g6 piyon sürüşü' },
      { id: 'c2-3', left: 'Ka8#', right: 'Kale ile mat notasyonu' },
      { id: 'c2-4', left: '0-0', right: 'Kısa Rok' },
    ],
    quizPrompt: 'Arka sıra matından korunmak için en pratik önlem nedir?',
    quizOptions: ['Piyonlardan birini sürerek şaha kaçış karesi açmak', 'Tüm taşları feda etmek', 'Piyonları geri çekmek'],
    quizCorrectIndex: 0,
    quizExplanation: 'Piyonlardan birini bir kare sürmek şaha hava deliği (luft) açar.',
  },
  {
    hookTitle: 'At Çatalı (Şah ve Vezir Aynı Anda!)',
    storyIntro: 'At L şeklinde sıçrayarak bloklanamayan tek taştır. Aynı anda hem şaha hem vezire saldırırsa rakip şahını kaçmak zorunda kalır!',
    goldenRule: 'At çatalında rakibin iki değerli taşına (özellikle Şah + Vezir) aynı anda saldırılır.',
    prompt: 'Beyaz oynar · c5 karesindeki atı d7 karesine sıçratarak Şah-Vezir çatalı at:',
    expectedFrom: 'c5',
    expectedTo: 'd7',
    board: {
      e8: { type: 'K', color: 'B', symbol: '♚', label: 'Siyah Şah' },
      f8: { type: 'Q', color: 'B', symbol: '♛', label: 'Siyah Vezir' },
      c5: { type: 'N', color: 'W', symbol: '♘', label: 'Beyaz At' },
      e1: { type: 'K', color: 'W', symbol: '♔', label: 'Beyaz Şah' },
    },
    pairs: [
      { id: 'c3-1', left: 'Çatal (Fork)', right: 'Tek taşla iki hedefe saldırı' },
      { id: 'c3-2', left: 'Aile Çatalı', right: 'Şah, Vezir ve Kaleye çatal' },
      { id: 'c3-3', left: 'Atın Özelliği', right: 'Taşların üzerinden atlar' },
      { id: 'c3-4', left: 'Şah Çekme', right: 'Rakibin öncelikli savunma zorunluluğu' },
    ],
    quizPrompt: 'At çatalını diğer taşların saldırısından ayıran en önemli özellik nedir?',
    quizOptions: ['Araya taş kapatarak engellenememesi', 'Yatay hareket etmesi', 'Çapraz gitmesi'],
    quizCorrectIndex: 0,
    quizExplanation: 'At şah çektiğinde araya taş konulamaz; ya şah kaçar ya at alınır.',
  },
];

export function buildLessonForUnit(
  trackId: string,
  trackTitle: string,
  unitIndex: number,
  unitTitle: string
): WebAppLesson {
  if (trackId === 'mathematics') {
    const mathItem = MATH_UNIT_DATA[unitIndex % MATH_UNIT_DATA.length];
    return {
      id: `math-${unitIndex}`,
      trackId,
      trackTitle,
      unitIndex,
      unitTitle,
      kind: 'math',
      xpReward: 30,
      hookTitle: mathItem.hookTitle,
      storyIntro: mathItem.storyIntro,
      visualAnchor: unitTitle,
      goldenRule: mathItem.goldenRule,
      matchPairs: mathItem.pairs,
      mathEquation: mathItem.equation,
      mathChoices: mathItem.choices,
      mathCorrectAnswer: mathItem.answer,
      mathSteps: mathItem.steps,
      quizPrompt: mathItem.quizPrompt,
      quizOptions: mathItem.quizOptions,
      quizCorrectIndex: mathItem.quizCorrectIndex,
      quizExplanation: mathItem.quizExplanation,
    };
  }

  if (trackId === 'chess') {
    const puzzle = CHESS_UNIT_PUZZLES[unitIndex % CHESS_UNIT_PUZZLES.length];
    return {
      id: `chess-${unitIndex}`,
      trackId,
      trackTitle,
      unitIndex,
      unitTitle,
      kind: 'chess',
      xpReward: 35,
      hookTitle: puzzle.hookTitle,
      storyIntro: puzzle.storyIntro,
      visualAnchor: unitTitle,
      goldenRule: puzzle.goldenRule,
      matchPairs: puzzle.pairs,
      chessBoard: puzzle.board,
      chessExpectedFrom: puzzle.expectedFrom,
      chessExpectedTo: puzzle.expectedTo,
      chessPrompt: puzzle.prompt,
      quizPrompt: puzzle.quizPrompt,
      quizOptions: puzzle.quizOptions,
      quizCorrectIndex: puzzle.quizCorrectIndex,
      quizExplanation: puzzle.quizExplanation,
    };
  }

  // Language track (12 built-in languages)
  const langCfg =
    SMART_BOARD_LANGUAGES.find((l) => l.id === trackId) ?? SMART_BOARD_LANGUAGES[0];
  const extraBanks = LANGUAGE_EXTRA_WORDS_BY_LANG[langCfg.id] ?? [];
  const chosenPairs: LessonPair[] =
    unitIndex % 2 === 0 || extraBanks.length === 0
      ? langCfg.matchPairs.slice(0, 4)
      : extraBanks[unitIndex % extraBanks.length];

  const useWheelQuiz = unitIndex % 2 === 1;

  return {
    id: `${langCfg.id}-${unitIndex}`,
    trackId: langCfg.id,
    trackTitle: langCfg.name,
    unitIndex,
    unitTitle,
    kind: 'language',
    xpReward: 25,
    hookTitle: `${langCfg.hookTitle} · ${unitTitle.split(':')[0]}`,
    storyIntro: langCfg.storyIntro,
    visualAnchor: `${langCfg.nativeName} · Sesli telaffuz ve kelime kökü`,
    goldenRule: langCfg.goldenRule,
    speakText: langCfg.speakText,
    speechLang: langCfg.speechLang,
    matchPairs: chosenPairs,
    wordOrderPrompt: langCfg.wordOrderPrompt,
    wordOrderTokens: langCfg.wordOrderWords,
    wordOrderTarget: langCfg.wordOrderWords.join(' '),
    quizPrompt: useWheelQuiz ? langCfg.wheelQuestion : langCfg.prompt,
    quizOptions: useWheelQuiz ? langCfg.wheelOptions : langCfg.options,
    quizCorrectIndex: useWheelQuiz ? langCfg.wheelCorrectIndex : langCfg.correctIndex,
    quizExplanation: `"${langCfg.speakText}" ve kelime kalıpları bu ünitedeki günlük iletişimin temelini oluşturur.`,
  };
}

export function buildCydDualLesson(
  lang1Id: string,
  lang2Id: string,
  unitIndex: number
): WebAppLesson {
  const l1 = SMART_BOARD_LANGUAGES.find((l) => l.id === lang1Id) ?? SMART_BOARD_LANGUAGES[0];
  const l2 = SMART_BOARD_LANGUAGES.find((l) => l.id === lang2Id) ?? SMART_BOARD_LANGUAGES[1];
  const unitTitle = LANGUAGE_UNIT_LIST[unitIndex % LANGUAGE_UNIT_LIST.length];

  const l1Pairs = (LANGUAGE_EXTRA_WORDS_BY_LANG[l1.id]?.[0] ?? l1.matchPairs).slice(0, 2);
  const l2Pairs = (LANGUAGE_EXTRA_WORDS_BY_LANG[l2.id]?.[0] ?? l2.matchPairs).slice(0, 2);

  return {
    id: `cyd-${l1.id}-${l2.id}-${unitIndex}`,
    trackId: `${l1.id}+${l2.id}`,
    trackTitle: `ÇYD · ${l1.name} + ${l2.name}`,
    unitIndex,
    unitTitle,
    kind: 'language',
    xpReward: 40,
    hookTitle: `Çift Dil Köprüsü: ${l1.name} & ${l2.name}`,
    storyIntro: `Bugün ${l1.name} ("${l1.speakText}") ve ${l2.name} ("${l2.speakText}") dillerini yan yana karşılaştırarak kalıcı hafıza bağlantısı kuruyorsun.`,
    visualAnchor: `${l1.nativeName} ↔ ${l2.nativeName} · Çift dilli karşılaştırmalı pratik`,
    goldenRule: `${l1.name}: ${l1.goldenRule} — ${l2.name}: ${l2.goldenRule}`,
    speakText: `${l1.speakText} / ${l2.speakText}`,
    speechLang: l1.speechLang,
    matchPairs: [
      ...l1Pairs.map((p, idx) => ({
        id: `cyd-1-${idx}`,
        left: `${l1.code}: ${p.left}`,
        right: p.right,
      })),
      ...l2Pairs.map((p, idx) => ({
        id: `cyd-2-${idx}`,
        left: `${l2.code}: ${p.left}`,
        right: p.right,
      })),
    ],
    wordOrderPrompt: `${l2.name} cümlesini doğru sırayla oluştur:`,
    wordOrderTokens: l2.wordOrderWords,
    wordOrderTarget: l2.wordOrderWords.join(' '),
    quizPrompt: `ÇYD Karşılaştırma (${l1.name} + ${l2.name}): ${l2.wheelQuestion}`,
    quizOptions: l2.wheelOptions,
    quizCorrectIndex: l2.wheelCorrectIndex,
    quizExplanation: `Harika! Hem ${l1.name} hem ${l2.name} kalıplarını aynı derste başarıyla pekiştirdin (+40 XP).`,
  };
}

export function getUnitListForTrack(trackId: string): string[] {
  if (trackId === 'mathematics') return MATH_UNIT_LIST;
  if (trackId === 'chess') return CHESS_UNIT_LIST;
  return LANGUAGE_UNIT_LIST;
}
