export type GradeTier = 'ilkokul' | 'ortaokul' | 'lise' | 'yetiskin';

export interface GradeGroup {
  tier: GradeTier;
  title: string;
  subtitle: string;
  grades: string[];
}

export const GRADE_GROUPS: GradeGroup[] = [
  {
    tier: 'ilkokul',
    title: 'İlkokul',
    subtitle: 'Temel kelimeler, dört işlem ve eğlenceli hafıza oyunları',
    grades: ['1. Sınıf', '2. Sınıf', '3. Sınıf', '4. Sınıf'],
  },
  {
    tier: 'ortaokul',
    title: 'Ortaokul',
    subtitle: 'İşlem önceliği, yüzdeler, günlük diyaloglar ve satranç matları',
    grades: ['5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf'],
  },
  {
    tier: 'lise',
    title: 'Lise',
    subtitle: 'Denklemler, özdeşlikler, cümle kurma ve ileri taktikler',
    grades: ['9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf'],
  },
  {
    tier: 'yetiskin',
    title: 'Üniversite & Yetişkin',
    subtitle: 'Akademik ve iş iletişimi, olasılık ve büyükusta bulmacaları',
    grades: ['Üniversite', 'Mezun / Yetişkin'],
  },
];

export function getTierForGrade(grade: string): GradeTier {
  if (['1. Sınıf', '2. Sınıf', '3. Sınıf', '4. Sınıf'].includes(grade)) {
    return 'ilkokul';
  }
  if (['5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf'].includes(grade)) {
    return 'ortaokul';
  }
  if (['9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf'].includes(grade)) {
    return 'lise';
  }
  return 'yetiskin';
}

export interface SmartBoardMathItem {
  id: string;
  title: string;
  equation: string;
  steps: string[];
  answer: string;
  choices: string[];
}

export const SMART_BOARD_MATH_BY_TIER: Record<GradeTier, SmartBoardMathItem[]> = {
  ilkokul: [
    {
      id: 'ilk-1',
      title: 'Çarpma ve Toplama Dengesi',
      equation: '6 × 4 + 8 = ?',
      steps: [
        '1. Adım (Çarpma): 6 × 4 = 24',
        '2. Adım (Toplama): 24 + 8 = 32',
      ],
      answer: '32',
      choices: ['32', '72', '28', '36'],
    },
    {
      id: 'ilk-2',
      title: 'Parantez VIP Kapısı',
      equation: '( 15 + 5 ) − 7 = ?',
      steps: [
        '1. Adım (Parantez): 15 + 5 = 20',
        '2. Adım (Çıkarma): 20 − 7 = 13',
      ],
      answer: '13',
      choices: ['13', '17', '27', '15'],
    },
    {
      id: 'ilk-3',
      title: 'Eşit Paylaşım Bölmesi',
      equation: '36 ÷ 4 + 5 = ?',
      steps: [
        '1. Adım (Bölme): 36 ÷ 4 = 9',
        '2. Adım (Toplama): 9 + 5 = 14',
      ],
      answer: '14',
      choices: ['14', '9', '4', '16'],
    },
  ],
  ortaokul: [
    {
      id: 'ort-1',
      title: 'İşlem Önceliği (P-Ç-T)',
      equation: '( 8 + 4 ) × 2 − 5 = ?',
      steps: [
        '1. Adım (Parantez): 8 + 4 = 12',
        '2. Adım (Çarpma): 12 × 2 = 24',
        '3. Adım (Çıkarma): 24 − 5 = 19',
      ],
      answer: '19',
      choices: ['19', '11', '24', '21'],
    },
    {
      id: 'ort-2',
      title: 'Yüzde İndirim Hesabı',
      equation: '400 − ( 400 × %25 ) = ?',
      steps: [
        '1. Adım (%25 = çeyrek): 400 ÷ 4 = 100',
        '2. Adım (İndirimli Fiyat): 400 − 100 = 300',
      ],
      answer: '300',
      choices: ['300', '325', '350', '275'],
    },
    {
      id: 'ort-3',
      title: 'Pisagor Özel Üçgeni',
      equation: '√( 6² + 8² ) = ?',
      steps: [
        '1. Adım (Kareler): 36 + 64 = 100',
        '2. Adım (Karekök): √100 = 10',
      ],
      answer: '10',
      choices: ['10', '14', '12', '8'],
    },
  ],
  lise: [
    {
      id: 'lis-1',
      title: 'Birinci Dereceden Denklem',
      equation: '3x − 7 = 20 ise x = ?',
      steps: [
        '1. Adım: -7 karşıya +7 geçer → 3x = 27',
        '2. Adım: Her iki tarafı 3’e böl → x = 9',
      ],
      answer: '9',
      choices: ['9', '7', '13', '27'],
    },
    {
      id: 'lis-2',
      title: 'İki Kare Farkı Özdeşliği',
      equation: '15² − 5² = ?',
      steps: [
        '1. Adım: a² − b² = (a − b)(a + b)',
        '2. Adım: (15 − 5) × (15 + 5) = 10 × 20 = 200',
      ],
      answer: '200',
      choices: ['200', '100', '225', '150'],
    },
    {
      id: 'lis-3',
      title: 'Üslü Sayı Kuvveti',
      equation: '2⁴ × 2³ ÷ 2⁵ = ?',
      steps: [
        '1. Adım (Çarpma): 2^(4+3) = 2⁷',
        '2. Adım (Bölme): 2^(7−5) = 2² = 4',
      ],
      answer: '4',
      choices: ['4', '8', '16', '2'],
    },
  ],
  yetiskin: [
    {
      id: 'yet-1',
      title: 'Oran & Hız Problemi',
      equation: '90 km/sa hızla 2 sa 20 dk = ? km',
      steps: [
        '1. Adım: 20 dk = 1/3 saat',
        '2. Adım: 90 × 2 = 180 km ve 90 × (1/3) = 30 km',
        '3. Adım: Toplam Yol = 210 km',
      ],
      answer: '210',
      choices: ['210', '200', '220', '195'],
    },
    {
      id: 'yet-2',
      title: 'Kombinasyon Hesabı',
      equation: 'C(6, 2) = ?',
      steps: [
        '1. Adım: (6 × 5) ÷ (2 × 1)',
        '2. Adım: 30 ÷ 2 = 15',
      ],
      answer: '15',
      choices: ['15', '30', '12', '20'],
    },
    {
      id: 'yet-3',
      title: 'Ardışık Artış Yüzdesi',
      equation: '100 → +%20 → +%10 = ?',
      steps: [
        '1. Adım: 100 + %20 = 120',
        '2. Adım: 120’nin %10’u = 12 → 120 + 12 = 132',
      ],
      answer: '132',
      choices: ['132', '130', '128', '140'],
    },
  ],
};

export interface SmartBoardLanguageConfig {
  id: string;
  name: string;
  nativeName: string;
  code: string;
  speechLang: string;
  hookTitle: string;
  storyIntro: string;
  goldenRule: string;
  speakText: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  matchPairs: { id: string; left: string; right: string }[];
  wheelQuestion: string;
  wheelOptions: string[];
  wheelCorrectIndex: number;
  wordOrderPrompt: string;
  wordOrderWords: string[];
}

export const SMART_BOARD_LANGUAGES: SmartBoardLanguageConfig[] = [
  {
    id: 'english',
    name: 'İngilizce',
    nativeName: 'English',
    code: 'EN',
    speechLang: 'en-GB',
    hookTitle: 'Londra Kafe Senaryosu',
    storyIntro:
      "Londra'da güneşli bir kafeye girdiğini hayal et! Baristaya gülümseyip 'Hello' dediğin an buzlar erir; kahveni alırken 'Thank you' demek ise günü güzelleştirir.",
    goldenRule:
      "'Thank you' derken dilini dişlerinin arasına hafifçe dokundur ve 'th' sesini yumuşak çıkar.",
    speakText: 'Hello, thank you very much!',
    prompt: 'Bir kafede teşekkür etmek için doğru ve doğal ifadeyi seçin:',
    options: ['Thank you very much!', 'Good morning water.', 'One two three please.'],
    correctIndex: 0,
    matchPairs: [
      { id: 'en-1', left: 'Knowledge', right: 'Bilgi' },
      { id: 'en-2', left: 'Library', right: 'Kütüphane' },
      { id: 'en-3', left: 'Journey', right: 'Yolculuk' },
      { id: 'en-4', left: 'Thoughtful', right: 'Düşünceli' },
      { id: 'en-5', left: 'Challenge', right: 'Meydan Okuma' },
    ],
    wheelQuestion: '"Could we reschedule our meeting?" ne anlama gelir?',
    wheelOptions: [
      'Toplantımızı yeniden planlayabilir miyiz?',
      'Toplantı odası nerede?',
      'Raporu hemen imzalayın.',
    ],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Kütüphaneye nasıl gidebilirim?',
    wordOrderWords: ['How', 'can', 'I', 'get', 'to', 'the', 'library?'],
  },
  {
    id: 'german',
    name: 'Almanca',
    nativeName: 'Deutsch',
    code: 'DE',
    speechLang: 'de-DE',
    hookTitle: 'Berlin Tren İstasyonu',
    storyIntro:
      "Berlin'de modern bir tren istasyonundasın! 'Guten Morgen' ile güne başlar, biletini alırken 'Danke schön' diyerek nazikçe teşekkür edersin.",
    goldenRule:
      'Almancada tüm isimlerin baş harfi büyük yazılır; fiil ise düz cümlelerde her zaman ikinci sıradadır.',
    speakText: 'Guten Morgen, danke schön!',
    prompt: 'Almancada "Günaydın, çok teşekkürler!" ifadesi hangisidir?',
    options: ['Guten Morgen, danke schön!', 'Gute Nacht, hallo!', 'Ich heiße Wasser.'],
    correctIndex: 0,
    matchPairs: [
      { id: 'de-1', left: 'Guten Morgen', right: 'Günaydın' },
      { id: 'de-2', left: 'Freund', right: 'Arkadaş' },
      { id: 'de-3', left: 'Schule', right: 'Okul' },
      { id: 'de-4', left: 'Buch', right: 'Kitap' },
      { id: 'de-5', left: 'Wissen', right: 'Bilgi' },
    ],
    wheelQuestion: '"Wir lernen zusammen Deutsch." cümlesi ne anlama gelir?',
    wheelOptions: [
      'Birlikte Almanca öğreniyoruz.',
      'Yarın okula gitmiyoruz.',
      'Tren istasyonu çok büyük.',
    ],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Yarın birlikte satranç oynayacağız.',
    wordOrderWords: ['Morgen', 'spielen', 'wir', 'zusammen', 'Schach.'],
  },
  {
    id: 'spanish',
    name: 'İspanyolca',
    nativeName: 'Español',
    code: 'ES',
    speechLang: 'es-ES',
    hookTitle: 'Görünmez H Kuralı',
    storyIntro:
      "Madrid'de sıcak bir meydana adım attığını düşün! Herkes neşeyle 'Hola!' diye selamlaşıyor; baştaki H harfi ise güneşin altında tamamen sessiz kalıyor.",
    goldenRule:
      "İspanyolcada kelime başındaki 'H' harfi asla okunmaz; 'Hola' doğrudan 'O-la' olarak telaffuz edilir.",
    speakText: 'Hola, muchas gracias!',
    prompt: 'İspanyolcada "Merhaba, çok teşekkürler!" demek için hangisi doğrudur?',
    options: ['Hola, muchas gracias!', 'Bonjour, merci beaucoup!', 'Uno, dos, tres!'],
    correctIndex: 0,
    matchPairs: [
      { id: 'es-1', left: 'Buenos días', right: 'Günaydın' },
      { id: 'es-2', left: 'Biblioteca', right: 'Kütüphane' },
      { id: 'es-3', left: 'Amigo', right: 'Arkadaş' },
      { id: 'es-4', left: 'Estrella', right: 'Yıldız' },
      { id: 'es-5', left: 'Tiempo', right: 'Zaman' },
    ],
    wheelQuestion: '"¿Dónde está la biblioteca?" sorusu neyi sorar?',
    wheelOptions: [
      'Kütüphane nerede?',
      'Saat kaç?',
      'Adınız nedir?',
    ],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Her gün yeni kelimeler öğreniyorum.',
    wordOrderWords: ['Aprendo', 'palabras', 'nuevas', 'todos', 'los', 'días.'],
  },
  {
    id: 'french',
    name: 'Fransızca',
    nativeName: 'Français',
    code: 'FR',
    speechLang: 'fr-FR',
    hookTitle: 'Bon + Jour = İyi Günler',
    storyIntro:
      "Paris'te taze kruvasan kokulu bir fırına giriyorsun! Fırıncıya 'Bonjour' deyip ekmeğini aldığında 'Merci beaucoup' demek bütün kapıları açar.",
    goldenRule:
      'Fransızca kelimelerin sonundaki pek çok ünsüz harf yazılır ama okunmaz; vurgu yumuşakça son hecede toplanır.',
    speakText: 'Bonjour, merci beaucoup.',
    prompt: 'Fransızcada "İyi günler, çok teşekkür ederim" ifadesi hangisidir?',
    options: ['Bonjour, merci beaucoup.', 'Hola, por favor.', 'Hello, my friend.'],
    correctIndex: 0,
    matchPairs: [
      { id: 'fr-1', left: 'Bonjour', right: 'İyi günler' },
      { id: 'fr-2', left: 'Merci', right: 'Teşekkürler' },
      { id: 'fr-3', left: 'Maison', right: 'Ev' },
      { id: 'fr-4', left: 'Soleil', right: 'Güneş' },
      { id: 'fr-5', left: 'École', right: 'Okul' },
    ],
    wheelQuestion: '"Je m’appelle Deniz" ne anlama gelir?',
    wheelOptions: ['Benim adım Deniz.', 'Yarın geliyorum.', 'Kahve istiyorum.'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Bir fincan kahve rica edebilir miyim, lütfen?',
    wordOrderWords: ['Je', 'voudrais', 'un', 'café,', 's’il', 'vous', 'plaît.'],
  },
  {
    id: 'japanese',
    name: 'Japonca',
    nativeName: '日本語 (Nihongo)',
    code: 'JP',
    speechLang: 'ja-JP',
    hookTitle: 'Kyoto Çay Evi Nezaketi',
    storyIntro:
      "Kyoto'da huzurlu bir çay evine giriyorsun! Hafifçe başını eğip 'Konnichiwa' dediğinde ev sahibi seni sıcak bir gülümsemeyle karşılar.",
    goldenRule:
      'Japoncada her hece eşit sürede ve net çıkar; nezaket için cümle sonuna sıklıkla “-masu” veya “desu” eklenir.',
    speakText: 'Konnichiwa, arigatou gozaimasu!',
    prompt: 'Japoncada kibar bir teşekkür ifadesi hangisidir?',
    options: ['Arigatou gozaimasu', 'Sayounara', 'Ohayou mizu'],
    correctIndex: 0,
    matchPairs: [
      { id: 'jp-1', left: 'Arigatou (ありがとう)', right: 'Teşekkürler' },
      { id: 'jp-2', left: 'Mizu (水)', right: 'Su' },
      { id: 'jp-3', left: 'Tomodachi (友達)', right: 'Arkadaş' },
      { id: 'jp-4', left: 'Hon (本)', right: 'Kitap' },
      { id: 'jp-5', left: 'Sora (空)', right: 'Gökyüzü' },
    ],
    wheelQuestion: 'Japoncada "Mizu (水)" hangi kelimenin karşılığıdır?',
    wheelOptions: ['Su', 'Dağ', 'Okul'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Günaydın, benim adım Ali.',
    wordOrderWords: ['Ohayou,', 'watashi', 'wa', 'Ali', 'desu.'],
  },
  {
    id: 'korean',
    name: 'Korece',
    nativeName: '한국어 (Hangugeo)',
    code: 'KR',
    speechLang: 'ko-KR',
    hookTitle: 'Hangul Hece Blokları',
    storyIntro:
      "Seul'de bir kitap kafedesin! Hangul harfleri birer yapboz parçası gibi hece kutucuklarına yerleşir; 'Annyeonghaseyo' ise en sıcak merhabadır.",
    goldenRule:
      'Hangul alfabesinde ünsüzler ve ünlüler soldan sağa veya yukarıdan aşağıya birleşerek tek bir hece bloğu oluşturur.',
    speakText: 'Annyeonghaseyo, kamsahamnida!',
    prompt: 'Korecede "Teşekkür ederim" anlamına gelen ifade hangisidir?',
    options: ['Kamsahamnida', 'Annyeonghi', 'Mianhamnida'],
    correctIndex: 0,
    matchPairs: [
      { id: 'kr-1', left: 'Annyeonghaseyo (안녕하세요)', right: 'Merhaba' },
      { id: 'kr-2', left: 'Kamsahamnida (감사합니다)', right: 'Teşekkürler' },
      { id: 'kr-3', left: 'Chingu (친구)', right: 'Arkadaş' },
      { id: 'kr-4', left: 'Chaek (책)', right: 'Kitap' },
      { id: 'kr-5', left: 'Mul (물)', right: 'Su' },
    ],
    wheelQuestion: 'Korecede "Chingu (친구)" ne demektir?',
    wheelOptions: ['Arkadaş', 'Öğretmen', 'Sabah'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Korece öğrenmek çok eğlenceli.',
    wordOrderWords: ['Hangugeo', 'gongbu', 'neun', 'jaemiisseoyo.'],
  },
  {
    id: 'arabic',
    name: 'Arapça',
    nativeName: 'العربية (Al-Arabiyya)',
    code: 'AR',
    speechLang: 'ar-SA',
    hookTitle: 'Ortak Kökler Köprüsü',
    storyIntro:
      'Kitap, kalem, selam, merhaba... Türkçede her gün kullandığımız pek çok sözcüğün Arapça ile aynı üç harfli kökten geldiğini görünce kelimeler tanıdıklaşır!',
    goldenRule:
      'Arapçada sağdan sola okunur ve kelimelerin çoğu 3 ünsüzlü kök harften türetilir (ör. K-T-B: Kitap, Kâtip, Mektep).',
    speakText: 'Marhaban, shukran jazilan!',
    prompt: 'Arapçada "Çok teşekkür ederim" ifadesi hangisidir?',
    options: ['Shukran jazilan', 'Ahlan wa sahlan', 'Sabah al-khayr'],
    correctIndex: 0,
    matchPairs: [
      { id: 'ar-1', left: 'Marhaban (مرحبا)', right: 'Merhaba' },
      { id: 'ar-2', left: 'Shukran (شكرا)', right: 'Teşekkürler' },
      { id: 'ar-3', left: 'Kitab (كتاب)', right: 'Kitap' },
      { id: 'ar-4', left: 'Qalam (قلم)', right: 'Kalem' },
      { id: 'ar-5', left: 'Sadiq (صديق)', right: 'Arkadaş' },
    ],
    wheelQuestion: 'Arapçada "Sabah al-khayr" ne zaman söylenir?',
    wheelOptions: ['Sabah (Günaydın)', 'Gece yatarken', 'Yemek sonrası'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Merhaba, nasılsın arkadaşım?',
    wordOrderWords: ['Marhaban,', 'kayfa', 'haluka', 'ya', 'sadiqi?'],
  },
  {
    id: 'italian',
    name: 'İtalyanca',
    nativeName: 'Italiano',
    code: 'IT',
    speechLang: 'it-IT',
    hookTitle: 'Roma Meydanında Melodi',
    storyIntro:
      "Roma'da tarihi bir meydanda yürüyorsun! İtalyanca neredeyse her zaman yazıldığı gibi okunur; 'Ciao' hem selam hem veda için kullanılır.",
    goldenRule:
      "İtalyancada 'c' harfi 'e/i' önünde 'ç' gibi (Ciao → Çao), 'a/o/u' önünde ise 'k' gibi (Caffè → Kaffe) okunur.",
    speakText: 'Buongiorno, grazie mille!',
    prompt: 'İtalyancada "Günaydın, çok teşekkürler" hangisidir?',
    options: ['Buongiorno, grazie mille!', 'Buonanotte, ciao!', 'Per favore, acqua!'],
    correctIndex: 0,
    matchPairs: [
      { id: 'it-1', left: 'Buongiorno', right: 'Günaydın' },
      { id: 'it-2', left: 'Grazie', right: 'Teşekkürler' },
      { id: 'it-3', left: 'Amico', right: 'Arkadaş' },
      { id: 'it-4', left: 'Libro', right: 'Kitap' },
      { id: 'it-5', left: 'Stella', right: 'Yıldız' },
    ],
    wheelQuestion: 'İtalyancada "Per favore" ne anlama gelir?',
    wheelOptions: ['Lütfen', 'Hoşça kal', 'Evet'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Bir kitap ve bir kahve lütfen.',
    wordOrderWords: ['Un', 'libro', 'e', 'un', 'caffè,', 'per', 'favore.'],
  },
  {
    id: 'chinese',
    name: 'Çince (Mandarin)',
    nativeName: '中文 (Zhōngwén)',
    code: 'ZH',
    speechLang: 'zh-CN',
    hookTitle: 'Dört Tonun Müziği',
    storyIntro:
      "Mandarin Çincesinde seslerin yükseliş ve inişi kelimeye anlamını verir! 'Nǐ hǎo' derken iki üçüncü ton yan yana yumuşak bir dalga oluşturur.",
    goldenRule:
      'Mandarinde Pinyin yazımı telaffuzu gösterir; sesin düz, yükselen, alçalıp yükselen veya keskin düşen 4 tonunu dikkatle ayır.',
    speakText: 'Nǐ hǎo, xièxie nǐ!',
    prompt: 'Çincede "Merhaba, teşekkür ederim" ifadesi hangisidir?',
    options: ['Nǐ hǎo, xièxie nǐ!', 'Zàijiàn, hǎo!', 'Bù kèqi, shuǐ!'],
    correctIndex: 0,
    matchPairs: [
      { id: 'zh-1', left: 'Nǐ hǎo (你好)', right: 'Merhaba' },
      { id: 'zh-2', left: 'Xièxie (谢谢)', right: 'Teşekkürler' },
      { id: 'zh-3', left: 'Shū (书)', right: 'Kitap' },
      { id: 'zh-4', left: 'Shuǐ (水)', right: 'Su' },
      { id: 'zh-5', left: 'Péngyou (朋友)', right: 'Arkadaş' },
    ],
    wheelQuestion: 'Çincede "Xièxie (谢谢)" ne demektir?',
    wheelOptions: ['Teşekkürler', 'Görüşürüz', 'Evet'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Ben Çince öğreniyorum.',
    wordOrderWords: ['Wǒ', 'zài', 'xué', 'Zhōngwén.'],
  },
  {
    id: 'portuguese',
    name: 'Portekizce',
    nativeName: 'Português',
    code: 'PT',
    speechLang: 'pt-PT',
    hookTitle: 'Lizbon Sahil Rüzgarı',
    storyIntro:
      "Lizbon sokaklarında gezerken 'Olá!' sesi duyulur. 'Obrigado' teşekkür ederken erkeklerin, 'Obrigada' ise kadınların kullandığı kibar kapanıştır.",
    goldenRule:
      "Portekizcede sonu '-o' ile biten pek çok kelime konuşmada hafifçe 'u' tınısına yaklaşır; burun ünlüleri ('ão') belirgindir.",
    speakText: 'Olá, muito obrigado!',
    prompt: 'Portekizcede "Merhaba, çok teşekkürler" hangisidir?',
    options: ['Olá, muito obrigado!', 'Adeus, por favor!', 'Bom dia água!'],
    correctIndex: 0,
    matchPairs: [
      { id: 'pt-1', left: 'Bom dia', right: 'Günaydın' },
      { id: 'pt-2', left: 'Obrigado', right: 'Teşekkürler' },
      { id: 'pt-3', left: 'Amigo', right: 'Arkadaş' },
      { id: 'pt-4', left: 'Livro', right: 'Kitap' },
      { id: 'pt-5', left: 'Estrela', right: 'Yıldız' },
    ],
    wheelQuestion: 'Portekizcede "Bom dia" hangi selamlaşmadır?',
    wheelOptions: ['Günaydın', 'İyi geceler', 'Hoşça kal'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Yeni kelimeler öğrenmeyi seviyorum.',
    wordOrderWords: ['Eu', 'gosto', 'de', 'aprender', 'palavras', 'novas.'],
  },
  {
    id: 'russian',
    name: 'Rusça',
    nativeName: 'Русский (Russkiy)',
    code: 'RU',
    speechLang: 'ru-RU',
    hookTitle: 'Kiril Alfabesini Çözme',
    storyIntro:
      'Kiril harflerinden bazıları Latin harfleriyle tıpatıp aynıdır (A, K, M, O, T), bazıları ise farklı ses taşır (P → R sesi gibi).',
    goldenRule:
      "Rusçada vurgusuz 'o' harfi genellikle 'a' gibi okunur; 'Спасибо' kelimesi 'Spasiba' olarak telaffuz edilir.",
    speakText: 'Privet, spasibo bolshoe!',
    prompt: 'Rusçada "Merhaba, çok teşekkürler!" ifadesi hangisidir?',
    options: ['Privet, spasibo bolshoe!', 'Poka, pozhaluysta!', 'Da, net horosho!'],
    correctIndex: 0,
    matchPairs: [
      { id: 'ru-1', left: 'Privet (Привет)', right: 'Merhaba' },
      { id: 'ru-2', left: 'Spasibo (Спасибо)', right: 'Teşekkürler' },
      { id: 'ru-3', left: 'Kniga (Книга)', right: 'Kitap' },
      { id: 'ru-4', left: 'Drug (Друг)', right: 'Arkadaş' },
      { id: 'ru-5', left: 'Voda (Вода)', right: 'Su' },
    ],
    wheelQuestion: 'Rusçada "Spasibo (Спасибо)" ne anlama gelir?',
    wheelOptions: ['Teşekkür ederim', 'Günaydın', 'Lütfen'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Biz birlikte Rusça öğreniyoruz.',
    wordOrderWords: ['My', 'vmeste', 'uchim', 'russkiy', 'yazyk.'],
  },
  {
    id: 'turkish',
    name: 'Türkçe (Yabancılar İçin)',
    nativeName: 'Türkçe',
    code: 'TR',
    speechLang: 'tr-TR',
    hookTitle: 'Eklerin Ritmi ve Ünlü Uyumu',
    storyIntro:
      'Türkçe, köklere düzenli ekler ekleyerek uzun ve anlamlı cümleler kuran harika bir dildir; her harf her zaman tek bir ses verir.',
    goldenRule:
      'Büyük ünlü uyumuna göre kelimenin son hecesindeki ünlü kalınsa (a, ı, o, u) ek de kalın, inceyse (e, i, ö, ü) ek de ince gelir.',
    speakText: 'Merhaba, hoş geldiniz, çok teşekkürler!',
    prompt: 'Büyük ünlü uyumuna uygun ek almış doğru kelime hangisidir?',
    options: ['Kitaplar', 'Kitapler', 'Defterlar'],
    correctIndex: 0,
    matchPairs: [
      { id: 'tr-1', left: 'Günaydın', right: 'Sabah selamı' },
      { id: 'tr-2', left: 'Kütüphane', right: 'Kitap okunan yer' },
      { id: 'tr-3', left: 'Teşekkürler', right: 'Nezaket ifadesi' },
      { id: 'tr-4', left: 'Arkadaş', right: 'Yakın dost' },
      { id: 'tr-5', left: 'Başarı', right: 'Hedefe ulaşma' },
    ],
    wheelQuestion: '"Ev + -de" birleşiminde doğru yazım hangisidir?',
    wheelOptions: ['Evde', 'Evda', 'Evte'],
    wheelCorrectIndex: 0,
    wordOrderPrompt: 'Kütüphanede birlikte ders çalışıyoruz.',
    wordOrderWords: ['Kütüphanede', 'birlikte', 'ders', 'çalışıyoruz.'],
  },
];

