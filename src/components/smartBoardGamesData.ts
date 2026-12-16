export type GameKind =
  | 'match'
  | 'memory'
  | 'oddOneOut'
  | 'clueMatch'
  | 'flashMemory'
  | 'wordChain'
  | 'wordOrder'
  | 'hangman'
  | 'anagram'
  | 'missingLetters'
  | 'wordSearch'
  | 'spellingBee'
  | 'fillBlank'
  | 'wheel'
  | 'trueFalse'
  | 'speedQuiz'
  | 'listenPick'
  | 'buzzerDuel'
  | 'hotPotato'
  | 'taboo'
  | 'quizLadder'
  | 'ticTacToe'
  | 'treasureBoxes'
  | 'balloonPop'
  | 'charades';

export type GameCategoryId = 'all' | 'vocab' | 'spelling' | 'speed' | 'logic';

export interface GameCatalogItem {
  id: GameKind;
  number: string;
  title: string;
  category: Exclude<GameCategoryId, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  xpLabel: string;
}

export const GAME_CATEGORIES: { id: GameCategoryId; label: string }[] = [
  { id: 'all', label: 'Tümü (25)' },
  { id: 'vocab', label: 'Kelime & Hafıza (6)' },
  { id: 'spelling', label: 'Yazım & Cümle (7)' },
  { id: 'speed', label: 'Hız & Ses (6)' },
  { id: 'logic', label: 'Mantık & Takım (6)' },
];

export const GAME_CATALOG: GameCatalogItem[] = [
  {
    id: 'match',
    number: '01',
    title: 'Kelime Eşleştirme',
    category: 'vocab',
    categoryLabel: 'Kelime & Hafıza',
    shortDesc: 'Kelime ile Türkçe anlamını tahtada eşleştirin.',
    xpLabel: '+10 XP',
  },
  {
    id: 'memory',
    number: '02',
    title: 'Hafıza Kartları',
    category: 'vocab',
    categoryLabel: 'Kelime & Hafıza',
    shortDesc: '12 kapalı karttan eşleşen çiftleri bulun.',
    xpLabel: '+15 XP',
  },
  {
    id: 'oddOneOut',
    number: '03',
    title: 'Farklı Olanı Bul',
    category: 'vocab',
    categoryLabel: 'Kelime & Hafıza',
    shortDesc: '4 karttan temaya ait olmayan kelimeyi seçin.',
    xpLabel: '+15 XP',
  },
  {
    id: 'clueMatch',
    number: '04',
    title: '3 İpucu 1 Kelime',
    category: 'vocab',
    categoryLabel: 'Kelime & Hafıza',
    shortDesc: 'Az ipucuyla erken bilen takım yüksek XP alır.',
    xpLabel: '+30 XP',
  },
  {
    id: 'flashMemory',
    number: '05',
    title: '5 Sn Flaş Hafıza',
    category: 'vocab',
    categoryLabel: 'Kelime & Hafıza',
    shortDesc: '4 kelimeyi 5 saniyede ezberleyip soruyu yanıtlayın.',
    xpLabel: '+20 XP',
  },
  {
    id: 'wordChain',
    number: '06',
    title: 'Kelime Zinciri',
    category: 'vocab',
    categoryLabel: 'Kelime & Hafıza',
    shortDesc: 'Önceki kelimenin son harfiyle başlayanı bulun.',
    xpLabel: '+15 XP',
  },
  {
    id: 'wordOrder',
    number: '07',
    title: 'Cümle Kur',
    category: 'spelling',
    categoryLabel: 'Yazım & Cümle',
    shortDesc: 'Karışık kelimeleri doğru sırayla dizin.',
    xpLabel: '+25 XP',
  },
  {
    id: 'hangman',
    number: '08',
    title: 'Kelime Tahmini',
    category: 'spelling',
    categoryLabel: 'Yazım & Cümle',
    shortDesc: '6 hak içinde harfleri açarak kelimeyi bulun.',
    xpLabel: '+25 XP',
  },
  {
    id: 'anagram',
    number: '09',
    title: 'Harf Çorbası',
    category: 'spelling',
    categoryLabel: 'Yazım & Cümle',
    shortDesc: 'Karışık harf karolarına dokunup kelimeyi yazın.',
    xpLabel: '+20 XP',
  },
  {
    id: 'missingLetters',
    number: '10',
    title: 'Eksik Harf Avı',
    category: 'spelling',
    categoryLabel: 'Yazım & Cümle',
    shortDesc: 'Kelimedeki boş harfleri doğru seçenekle tamamlayın.',
    xpLabel: '+15 XP',
  },
  {
    id: 'wordSearch',
    number: '11',
    title: 'Kare Bulmaca',
    category: 'spelling',
    categoryLabel: 'Yazım & Cümle',
    shortDesc: '7×7 harf tablosundaki gizli tema kelimelerini bulun.',
    xpLabel: '+20 XP',
  },
  {
    id: 'spellingBee',
    number: '12',
    title: 'Yazım Düellosu',
    category: 'spelling',
    categoryLabel: 'Yazım & Cümle',
    shortDesc: '4 benzer yazılış içinden hatasız olanı seçin.',
    xpLabel: '+15 XP',
  },
  {
    id: 'fillBlank',
    number: '13',
    title: 'Boşluk Doldur',
    category: 'spelling',
    categoryLabel: 'Yazım & Cümle',
    shortDesc: 'Örnek cümledeki eksik kelimeyi yerine koyun.',
    xpLabel: '+20 XP',
  },
  {
    id: 'wheel',
    number: '14',
    title: 'Şans Çarkı',
    category: 'speed',
    categoryLabel: 'Hız & Ses',
    shortDesc: 'Çarkı çevirin, gelen kategori sorusunu yanıtlayın.',
    xpLabel: '+50 XP',
  },
  {
    id: 'trueFalse',
    number: '15',
    title: 'Doğru / Yanlış',
    category: 'speed',
    categoryLabel: 'Hız & Ses',
    shortDesc: 'Verilen eşleştirme doğru mu hızlıca karar verin.',
    xpLabel: '+15 XP',
  },
  {
    id: 'speedQuiz',
    number: '16',
    title: '30 Sn Hızlı Tur',
    category: 'speed',
    categoryLabel: 'Hız & Ses',
    shortDesc: '30 saniyede en çok kelimeyi doğru bilin.',
    xpLabel: '+10 XP',
  },
  {
    id: 'listenPick',
    number: '17',
    title: 'Dinle ve Bul',
    category: 'speed',
    categoryLabel: 'Hız & Ses',
    shortDesc: 'Sesli telaffuzu dinleyip doğru kartı seçin.',
    xpLabel: '+20 XP',
  },
  {
    id: 'buzzerDuel',
    number: '18',
    title: 'Takım Zili Düellosu',
    category: 'speed',
    categoryLabel: 'Hız & Ses',
    shortDesc: 'Grup A ve Grup B ziline ilk basan yanıt hakkı alır.',
    xpLabel: '+25 XP',
  },
  {
    id: 'hotPotato',
    number: '19',
    title: 'Sıcak Patates',
    category: 'speed',
    categoryLabel: 'Hız & Ses',
    shortDesc: 'Sayaç bitmeden doğru cevabı verip paslayın.',
    xpLabel: '+15 XP',
  },
  {
    id: 'taboo',
    number: '20',
    title: 'Anlat Bakalım',
    category: 'logic',
    categoryLabel: 'Mantık & Takım',
    shortDesc: 'Yasaklı kelimeyi söylemeden ekibine anlat.',
    xpLabel: '+20 XP',
  },
  {
    id: 'quizLadder',
    number: '21',
    title: '100 XP Merdiveni',
    category: 'logic',
    categoryLabel: 'Mantık & Takım',
    shortDesc: '4 basamakta 50/50 jokerle büyük ödüle tırmanın.',
    xpLabel: '+50 XP',
  },
  {
    id: 'ticTacToe',
    number: '22',
    title: 'XOX Kelime Savaşı',
    category: 'logic',
    categoryLabel: 'Mantık & Takım',
    shortDesc: '3×3 kareleri bilerek alın, üçlü sıra yapıp kazanın.',
    xpLabel: '+50 XP',
  },
  {
    id: 'treasureBoxes',
    number: '23',
    title: 'Hazine Sandıkları',
    category: 'logic',
    categoryLabel: 'Mantık & Takım',
    shortDesc: '9 gizemli sandıktan birini seç, soruyu bil, XP kap.',
    xpLabel: '+50 XP',
  },
  {
    id: 'balloonPop',
    number: '24',
    title: 'Balon Patlatma',
    category: 'logic',
    categoryLabel: 'Mantık & Takım',
    shortDesc: 'Sorulan anlama ait balona dokunup patlatın.',
    xpLabel: '+15 XP',
  },
  {
    id: 'charades',
    number: '25',
    title: 'Sessiz Sinema',
    category: 'logic',
    categoryLabel: 'Mantık & Takım',
    shortDesc: '30 saniyede kelimeyi konuşmadan hareketle anlatın.',
    xpLabel: '+25 XP',
  },
];

export interface WordPoolItem {
  target: string;
  turkish: string;
}

export interface MatchDeck {
  id: string;
  label: string;
  pairs: { id: string; left: string; right: string }[];
}

export const MATCH_DECKS: MatchDeck[] = [
  {
    id: 'en',
    label: 'İngilizce',
    pairs: [
      { id: 'p1', left: 'Knowledge', right: 'Bilgi' },
      { id: 'p2', left: 'Library', right: 'Kütüphane' },
      { id: 'p3', left: 'Journey', right: 'Yolculuk' },
      { id: 'p4', left: 'Thoughtful', right: 'Düşünceli' },
      { id: 'p5', left: 'Challenge', right: 'Meydan Okuma' },
    ],
  },
  {
    id: 'es',
    label: 'İspanyolca',
    pairs: [
      { id: 's1', left: 'Buenos días', right: 'Günaydın' },
      { id: 's2', left: 'Biblioteca', right: 'Kütüphane' },
      { id: 's3', left: 'Amigo', right: 'Arkadaş' },
      { id: 's4', left: 'Estrella', right: 'Yıldız' },
      { id: 's5', left: 'Tiempo', right: 'Zaman' },
    ],
  },
  {
    id: 'jp',
    label: 'Japonca',
    pairs: [
      { id: 'j1', left: 'Arigatou (ありがとう)', right: 'Teşekkürler' },
      { id: 'j2', left: 'Mizu (水)', right: 'Su' },
      { id: 'j3', left: 'Tomodachi (友達)', right: 'Arkadaş' },
      { id: 'j4', left: 'Hon (本)', right: 'Kitap' },
      { id: 'j5', left: 'Sora (空)', right: 'Gökyüzü' },
    ],
  },
  {
    id: 'math',
    label: 'Matematik',
    pairs: [
      { id: 'm1', left: '√144', right: '12' },
      { id: 'm2', left: '3⁴', right: '81' },
      { id: 'm3', left: '400’ün %25’i', right: '100' },
      { id: 'm4', left: 'Üçgen İç Açıları', right: '180°' },
      { id: 'm5', left: '6 × 8 − 8', right: '40' },
    ],
  },
  {
    id: 'cyd-mix',
    label: 'ÇYD Çoklu Dil',
    pairs: [
      { id: 'cyd1', left: 'Hello (EN)', right: 'Merhaba' },
      { id: 'cyd2', left: 'Gracias (ES)', right: 'Teşekkürler' },
      { id: 'cyd3', left: 'Danke (DE)', right: 'Sağ ol' },
      { id: 'cyd4', left: 'Mizu · 水 (JP)', right: 'Su' },
      { id: 'cyd5', left: 'Bonjour (FR)', right: 'İyi günler' },
    ],
  },
];

export const ELEMENTARY_MATH_PAIRS = [
  { id: 'em1', left: '5 × 4', right: '20' },
  { id: 'em2', left: '12 + 9', right: '21' },
  { id: 'em3', left: '30 − 14', right: '16' },
  { id: 'em4', left: '24 ÷ 3', right: '8' },
  { id: 'em5', left: '7 × 6', right: '42' },
];

export interface WheelSlice {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  xp: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export const WHEEL_SLICES: WheelSlice[] = [
  {
    id: 'w1',
    label: 'İngilizce',
    shortLabel: 'İngilizce',
    color: '#00875A',
    xp: 25,
    question: '"Could we reschedule our meeting?" ne anlama gelir?',
    options: [
      'Toplantımızı yeniden planlayabilir miyiz?',
      'Toplantı odası nerede?',
      'Raporu hemen imzalayın.',
    ],
    correctIndex: 0,
  },
  {
    id: 'w2',
    label: 'Matematik',
    shortLabel: 'Matematik',
    color: '#3F4DE8',
    xp: 30,
    question: '( 12 − 4 ) × 5 = ? işleminin sonucu nedir?',
    options: ['40', '8', '56'],
    correctIndex: 0,
  },
  {
    id: 'w3',
    label: 'Satranç',
    shortLabel: 'Satranç',
    color: '#0D9488',
    xp: 35,
    question: 'Satrançta aynı anda iki değerli taşa birden saldırmaya ne ad verilir?',
    options: ['Çatal (Fork)', 'Pat (Stalemate)', 'Rok (Castling)'],
    correctIndex: 0,
  },
  {
    id: 'w4',
    label: 'Japonca',
    shortLabel: 'Japonca',
    color: '#E64827',
    xp: 25,
    question: 'Japoncada "Günaydın" nasıl söylenir?',
    options: ['Ohayou gozaimasu', 'Sayounara', 'Sumimasen'],
    correctIndex: 0,
  },
  {
    id: 'w5',
    label: 'Büyük Bonus',
    shortLabel: '+50 Bonus',
    color: '#FFB800',
    xp: 50,
    question: 'Dik kenarları 3 ve 4 birim olan dik üçgenin hipotenüsü kaç birimdir?',
    options: ['5', '7', '12'],
    correctIndex: 0,
  },
  {
    id: 'w6',
    label: 'İspanyolca',
    shortLabel: 'İspanyolca',
    color: '#6C47FF',
    xp: 25,
    question: 'İspanyolcada "Hola" kelimesi nasıl telaffuz edilir?',
    options: ['O-la (H sessiz)', 'Ho-la (sert H)', 'O-le'],
    correctIndex: 0,
  },
  {
    id: 'w7',
    label: 'Fransızca',
    shortLabel: 'Fransızca',
    color: '#C92A6D',
    xp: 25,
    question: '"Merci beaucoup" ifadesinin Türkçe karşılığı nedir?',
    options: ['Çok teşekkür ederim', 'İyi akşamlar', 'Görüşmek üzere'],
    correctIndex: 0,
  },
  {
    id: 'w8',
    label: 'Hızlı Soru',
    shortLabel: '+20 Hızlı',
    color: '#1E88E5',
    xp: 20,
    question: 'Satrançta piyon son yataya ulaştığında hangi taşa terfi edemez?',
    options: ['Şah', 'Vezir', 'At'],
    correctIndex: 0,
  },
];

export interface MemoryDeck {
  id: string;
  label: string;
  pairs: { id: string; a: string; b: string }[];
}

export const MEMORY_DECKS: MemoryDeck[] = [
  {
    id: 'lang',
    label: 'Dil & Anlam',
    pairs: [
      { id: 'm1', a: 'Hello', b: 'Merhaba' },
      { id: 'm2', a: 'Gracias', b: 'Teşekkürler' },
      { id: 'm3', a: 'Bonjour', b: 'İyi günler' },
      { id: 'm4', a: 'Wasser', b: 'Su' },
      { id: 'm5', a: 'Libro', b: 'Kitap' },
      { id: 'm6', a: 'Amico', b: 'Arkadaş' },
    ],
  },
  {
    id: 'math',
    label: 'Matematik Çiftleri',
    pairs: [
      { id: 'n1', a: '7 × 8', b: '56' },
      { id: 'n2', a: '√81', b: '9' },
      { id: 'n3', a: '2⁵', b: '32' },
      { id: 'n4', a: '200’ün %15’i', b: '30' },
      { id: 'n5', a: '(3 + 5) × 4', b: '32 / 1' },
      { id: 'n6', a: '144 ÷ 12', b: '12' },
    ],
  },
  {
    id: 'chess',
    label: 'Satranç Taşları',
    pairs: [
      { id: 'c1', a: '♕ Vezir', b: '9 Puan' },
      { id: 'c2', a: '♖ Kale', b: '5 Puan' },
      { id: 'c3', a: '♗ Fil', b: '3 Puan · Çapraz' },
      { id: 'c4', a: '♘ At', b: '3 Puan · L Hamlesi' },
      { id: 'c5', a: '♙ Piyon', b: '1 Puan · Terfi' },
      { id: 'c6', a: '♔ Şah', b: 'Oyunun Kalbi' },
    ],
  },
];

export interface WordOrderChallenge {
  id: string;
  languageLabel: string;
  speechLang: string;
  turkishPrompt: string;
  correctWords: string[];
}

export const WORD_ORDER_CHALLENGES: WordOrderChallenge[] = [
  {
    id: 'wo1',
    languageLabel: 'İngilizce',
    speechLang: 'en-GB',
    turkishPrompt: 'Kütüphaneye nasıl gidebilirim?',
    correctWords: ['How', 'can', 'I', 'get', 'to', 'the', 'library?'],
  },
  {
    id: 'wo2',
    languageLabel: 'İspanyolca',
    speechLang: 'es-ES',
    turkishPrompt: 'Her gün yeni kelimeler öğreniyorum.',
    correctWords: ['Aprendo', 'palabras', 'nuevas', 'todos', 'los', 'días.'],
  },
  {
    id: 'wo3',
    languageLabel: 'Fransızca',
    speechLang: 'fr-FR',
    turkishPrompt: 'Bir fincan kahve rica edebilir miyim, lütfen?',
    correctWords: ['Je', 'voudrais', 'un', 'café,', 's’il', 'vous', 'plaît.'],
  },
  {
    id: 'wo4',
    languageLabel: 'Almanca',
    speechLang: 'de-DE',
    turkishPrompt: 'Yarın birlikte satranç oynayacağız.',
    correctWords: ['Morgen', 'spielen', 'wir', 'zusammen', 'Schach.'],
  },
];

export const OUTSIDER_BANK: { word: string; tr: string }[] = [
  { word: 'Volcano', tr: 'Yanardağ' },
  { word: 'Submarine', tr: 'Denizaltı' },
  { word: 'Telescope', tr: 'Teleskop' },
  { word: 'Glacier', tr: 'Buzul' },
  { word: 'Compass', tr: 'Pusula' },
  { word: 'Pyramid', tr: 'Piramit' },
  { word: 'Astronaut', tr: 'Astronot' },
  { word: 'Fossil', tr: 'Fosil' },
];

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function speakBoardText(text: string, lang: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}
