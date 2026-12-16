import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Gift,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { SmartBoardThemeConfig } from '../data/textbookThemes';
import {
  GameKind,
  OUTSIDER_BANK,
  WordPoolItem,
  shuffleArray,
  speakBoardText,
} from './smartBoardGamesData';
import {
  playPopSfx,
  playTapSfx,
  playTickSfx,
} from '../utils/gameSounds';

interface SmartBoardExtraGamesProps {
  gameKind: GameKind;
  darkBoard: boolean;
  activeTeam: 'A' | 'B';
  cardSurface: string;
  selectedTheme: SmartBoardThemeConfig;
  speechLang: string;
  wordPool: WordPoolItem[];
  soundEnabled: boolean;
  onAwardActiveTeam: (xp: number) => void;
  onWrongMove: () => void;
  onSwitchTeam: () => void;
}

const FALLBACK_SINGLE_WORDS: WordPoolItem[] = [
  { target: 'TEACHER', turkish: 'Öğretmen' },
  { target: 'LIBRARY', turkish: 'Kütüphane' },
  { target: 'GARDEN', turkish: 'Bahçe' },
  { target: 'FRIEND', turkish: 'Arkadaş' },
  { target: 'PENCIL', turkish: 'Kalem' },
  { target: 'SCHOOL', turkish: 'Okul' },
];

const CHAIN_DICTIONARY = [
  { word: 'SCHOOL', tr: 'Okul' },
  { word: 'LIBRARY', tr: 'Kütüphane' },
  { word: 'YELLOW', tr: 'Sarı' },
  { word: 'WINDOW', tr: 'Pencere' },
  { word: 'WATER', tr: 'Su' },
  { word: 'RIVER', tr: 'Nehir' },
  { word: 'ROBOT', tr: 'Robot' },
  { word: 'TEACHER', tr: 'Öğretmen' },
  { word: 'RAIN', tr: 'Yağmur' },
  { word: 'NOTEBOOK', tr: 'Defter' },
  { word: 'KITCHEN', tr: 'Mutfak' },
  { word: 'NATURE', tr: 'Doğa' },
  { word: 'ENERGY', tr: 'Enerji' },
  { word: 'GARDEN', tr: 'Bahçe' },
  { word: 'ORANGE', tr: 'Portakal' },
  { word: 'APPLE', tr: 'Elma' },
  { word: 'EAGLE', tr: 'Kartal' },
  { word: 'DESK', tr: 'Sıra' },
];

function extractSingleWordItems(pool: WordPoolItem[]): WordPoolItem[] {
  const cleaned = pool
    .map((item) => {
      const firstToken = item.target.replace(/[^A-Za-z\s]/g, ' ').trim().split(/\s+/)[0] ?? '';
      return {
        target: firstToken.toUpperCase(),
        turkish: item.turkish,
      };
    })
    .filter((item) => item.target.length >= 4 && item.target.length <= 7);

  if (cleaned.length >= 4) return cleaned;
  return [...cleaned, ...FALLBACK_SINGLE_WORDS].slice(0, 6);
}

function makeMisspellings(word: string): string[] {
  const upper = word.trim();
  const variants = new Set<string>();
  const swapVowels: Record<string, string> = {
    a: 'e',
    e: 'i',
    i: 'e',
    o: 'u',
    u: 'o',
    A: 'E',
    E: 'I',
    I: 'E',
    O: 'U',
    U: 'O',
  };

  for (let i = 1; i < upper.length - 1 && variants.size < 3; i++) {
    const ch = upper[i];
    if (swapVowels[ch]) {
      variants.add(upper.slice(0, i) + swapVowels[ch] + upper.slice(i + 1));
    }
  }
  if (upper.length >= 4 && variants.size < 3) {
    const mid = Math.floor(upper.length / 2);
    variants.add(upper.slice(0, mid) + upper[mid] + upper.slice(mid));
  }
  if (upper.length >= 4 && variants.size < 3) {
    const idx = upper.length - 2;
    variants.add(upper.slice(0, idx) + upper[idx + 1] + upper[idx] + upper.slice(idx + 2));
  }
  while (variants.size < 3) {
    variants.add(`${upper}${variants.size === 0 ? 's' : variants.size === 1 ? 'e' : 'a'}`);
  }
  return Array.from(variants).slice(0, 3);
}

export function SmartBoardExtraGames({
  gameKind,
  darkBoard,
  activeTeam,
  cardSurface,
  selectedTheme,
  speechLang,
  wordPool,
  soundEnabled,
  onAwardActiveTeam,
  onWrongMove,
  onSwitchTeam,
}: SmartBoardExtraGamesProps) {
  const singleWords = useMemo(() => extractSingleWordItems(wordPool), [wordPool]);
  const safePool = wordPool.length >= 4 ? wordPool : [...wordPool, ...FALLBACK_SINGLE_WORDS];

  /* ---------------- 3. FARKLI OLANI BUL (ODD ONE OUT) ---------------- */
  const [oddRound, setOddRound] = useState(0);
  const [oddPicked, setOddPicked] = useState<string | null>(null);
  const oddData = useMemo(() => {
    const themeThree = safePool.slice(0, 3);
    const outsider = OUTSIDER_BANK[oddRound % OUTSIDER_BANK.length];
    const cards = shuffleArray([
      ...themeThree.map((t, idx) => ({
        id: `in-${idx}`,
        word: t.target,
        tr: t.turkish,
        isOutsider: false,
      })),
      {
        id: `out-${oddRound}`,
        word: outsider.word,
        tr: outsider.tr,
        isOutsider: true,
      },
    ]);
    return cards;
  }, [oddRound, safePool]);

  /* ---------------- 4. 3 İPUCU 1 KELİME (CLUE MATCH) ---------------- */
  const [clueIdx, setClueIdx] = useState(0);
  const [clueStep, setClueStep] = useState<1 | 2 | 3>(1);
  const [clueSolved, setClueSolved] = useState<'idle' | 'right' | 'wrong'>('idle');
  const clueItem = safePool[clueIdx % safePool.length];
  const clueOptions = useMemo(() => {
    const pool = [
      clueItem.target,
      safePool[(clueIdx + 1) % safePool.length].target,
      safePool[(clueIdx + 2) % safePool.length].target,
      safePool[(clueIdx + 3) % safePool.length].target,
    ];
    return shuffleArray(Array.from(new Set(pool)));
  }, [clueIdx, clueItem.target, safePool]);

  /* ---------------- 5. 5 SN FLAŞ HAFIZA ---------------- */
  const [flashPhase, setFlashPhase] = useState<'memorize' | 'quiz'>('memorize');
  const [flashCountdown, setFlashCountdown] = useState(5);
  const [flashRound, setFlashRound] = useState(0);
  const [flashAnswerStatus, setFlashAnswerStatus] = useState<'idle' | 'right' | 'wrong'>('idle');
  const flashItems = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => safePool[(flashRound + i) % safePool.length]);
  }, [flashRound, safePool]);
  const flashQuestion = flashItems[flashRound % flashItems.length];

  useEffect(() => {
    if (gameKind !== 'flashMemory' || flashPhase !== 'memorize') return;
    if (flashCountdown <= 0) {
      setFlashPhase('quiz');
      return;
    }
    const id = window.setTimeout(() => setFlashCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [gameKind, flashPhase, flashCountdown]);

  /* ---------------- 6. KELİME ZİNCİRİ ---------------- */
  const [chainWords, setChainWords] = useState<{ word: string; tr: string }[]>([
    CHAIN_DICTIONARY[0],
  ]);
  const [chainFeedback, setChainFeedback] = useState<string | null>(null);
  const currentChainTail = chainWords[chainWords.length - 1];
  const neededStartChar = currentChainTail.word.slice(-1).toUpperCase();
  const chainChoices = useMemo(() => {
    const matching = CHAIN_DICTIONARY.filter(
      (c) =>
        c.word.startsWith(neededStartChar) &&
        !chainWords.some((used) => used.word === c.word)
    );
    const valid = matching[0] ?? CHAIN_DICTIONARY.find((c) => c.word.startsWith(neededStartChar)) ?? CHAIN_DICTIONARY[1];
    const distractors = shuffleArray(
      CHAIN_DICTIONARY.filter((c) => c.word !== valid.word && !c.word.startsWith(neededStartChar))
    ).slice(0, 3);
    return shuffleArray([valid, ...distractors]);
  }, [chainWords, neededStartChar]);

  /* ---------------- 9. HARF ÇORBASI (ANAGRAM) ---------------- */
  const [anaIdx, setAnaIdx] = useState(0);
  const [anaPicked, setAnaPicked] = useState<{ id: number; ch: string }[]>([]);
  const [anaBank, setAnaBank] = useState<{ id: number; ch: string }[]>([]);
  const [anaStatus, setAnaStatus] = useState<'idle' | 'right' | 'wrong'>('idle');
  const currentAna = singleWords[anaIdx % singleWords.length];

  useEffect(() => {
    const chars = currentAna.target.split('').map((ch, i) => ({ id: i, ch }));
    setAnaBank(shuffleArray(chars));
    setAnaPicked([]);
    setAnaStatus('idle');
  }, [anaIdx, currentAna.target]);

  /* ---------------- 10. EKSİK HARF AVI ---------------- */
  const [missIdx, setMissIdx] = useState(0);
  const [missStatus, setMissStatus] = useState<'idle' | 'right' | 'wrong'>('idle');
  const currentMiss = singleWords[missIdx % singleWords.length];
  const missPos = Math.min(currentMiss.target.length - 2, 1 + (missIdx % 2));
  const missingChar = currentMiss.target[missPos] ?? 'E';
  const missChoices = useMemo(() => {
    const alphabet = 'AEIOURSTLNMD';
    const set = new Set<string>([missingChar]);
    for (const c of alphabet) {
      if (set.size >= 4) break;
      set.add(c);
    }
    return shuffleArray(Array.from(set));
  }, [missingChar, missIdx]);

  /* ---------------- 11. KARE BULMACA (WORD SEARCH) ---------------- */
  const [wsRound, setWsRound] = useState(0);
  const [wsFound, setWsFound] = useState<string[]>([]);
  const [wsSelectedStart, setWsSelectedStart] = useState<{ r: number; c: number } | null>(null);
  const wsData = useMemo(() => {
    const size = 7;
    const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
    const chosen = singleWords.slice(0, 4).map((w) => w.target.slice(0, 7));
    const placed: { word: string; cells: string[] }[] = [];

    chosen.forEach((word, idx) => {
      const row = (idx * 2) % size;
      const cells: string[] = [];
      for (let c = 0; c < word.length; c++) {
        grid[row][c] = word[c];
        cells.push(`${row}-${c}`);
      }
      placed.push({ word, cells });
    });

    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!grid[r][c]) {
          grid[r][c] = letters[(r * 7 + c * 3 + wsRound * 5) % letters.length];
        }
      }
    }
    return { grid, placed };
  }, [singleWords, wsRound]);

  /* ---------------- 12. YAZIM DÜELLOSU (SPELLING BEE) ---------------- */
  const [spellIdx, setSpellIdx] = useState(0);
  const [spellPicked, setSpellPicked] = useState<string | null>(null);
  const spellItem = singleWords[spellIdx % singleWords.length];
  const spellChoices = useMemo(() => {
    const fakes = makeMisspellings(spellItem.target);
    return shuffleArray([spellItem.target, ...fakes]);
  }, [spellItem.target, spellIdx]);

  /* ---------------- 13. BOŞLUK DOLDUR ---------------- */
  const [blankIdx, setBlankIdx] = useState(0);
  const [blankPicked, setBlankPicked] = useState<string | null>(null);
  const blankItem = safePool[blankIdx % safePool.length];
  const blankChoices = useMemo(() => {
    return shuffleArray(
      Array.from(
        new Set([
          blankItem.target,
          safePool[(blankIdx + 1) % safePool.length].target,
          safePool[(blankIdx + 2) % safePool.length].target,
          safePool[(blankIdx + 3) % safePool.length].target,
        ])
      )
    );
  }, [blankIdx, blankItem.target, safePool]);

  /* ---------------- 17. DİNLE VE BUL ---------------- */
  const [listenIdx, setListenIdx] = useState(0);
  const [listenPicked, setListenPicked] = useState<string | null>(null);
  const listenItem = safePool[listenIdx % safePool.length];
  const listenChoices = useMemo(() => {
    return shuffleArray(
      Array.from(
        new Set([
          listenItem.target,
          safePool[(listenIdx + 1) % safePool.length].target,
          safePool[(listenIdx + 2) % safePool.length].target,
          safePool[(listenIdx + 3) % safePool.length].target,
        ])
      )
    );
  }, [listenIdx, listenItem.target, safePool]);

  /* ---------------- 18. TAKIM ZİLİ DÜELLOSU ---------------- */
  const [duelIdx, setDuelIdx] = useState(0);
  const [buzzedTeam, setBuzzedTeam] = useState<'A' | 'B' | null>(null);
  const [duelResult, setDuelResult] = useState<'idle' | 'right' | 'wrong'>('idle');
  const duelItem = safePool[duelIdx % safePool.length];
  const duelChoices = useMemo(() => {
    return shuffleArray(
      Array.from(
        new Set([
          duelItem.turkish,
          safePool[(duelIdx + 1) % safePool.length].turkish,
          safePool[(duelIdx + 2) % safePool.length].turkish,
          safePool[(duelIdx + 3) % safePool.length].turkish,
        ])
      )
    );
  }, [duelIdx, duelItem.turkish, safePool]);

  /* ---------------- 19. SICAK PATATES ---------------- */
  const [potatoRunning, setPotatoRunning] = useState(false);
  const [potatoSec, setPotatoSec] = useState(10);
  const [potatoIdx, setPotatoIdx] = useState(0);
  const [potatoPasses, setPotatoPasses] = useState(0);
  const potatoItem = safePool[potatoIdx % safePool.length];
  const potatoChoices = useMemo(() => {
    return shuffleArray(
      Array.from(
        new Set([
          potatoItem.turkish,
          safePool[(potatoIdx + 1) % safePool.length].turkish,
          safePool[(potatoIdx + 2) % safePool.length].turkish,
        ])
      )
    );
  }, [potatoIdx, potatoItem.turkish, safePool]);

  useEffect(() => {
    if (gameKind !== 'hotPotato' || !potatoRunning) return;
    if (potatoSec <= 0) {
      setPotatoRunning(false);
      onWrongMove();
      return;
    }
    const id = window.setTimeout(() => {
      playTickSfx(potatoSec <= 4, soundEnabled);
      setPotatoSec((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [gameKind, potatoRunning, potatoSec, soundEnabled]);

  /* ---------------- 21. 100 XP MERDİVENİ ---------------- */
  const [ladderStep, setLadderStep] = useState(0);
  const [ladder5050, setLadder5050] = useState(false);
  const [ladderStatus, setLadderStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const ladderRewards = [10, 20, 30, 50];
  const ladderItem = safePool[ladderStep % safePool.length];
  const ladderChoices = useMemo(() => {
    const correct = ladderItem.turkish;
    const wrong1 = safePool[(ladderStep + 1) % safePool.length].turkish;
    const wrong2 = safePool[(ladderStep + 2) % safePool.length].turkish;
    const wrong3 = safePool[(ladderStep + 3) % safePool.length].turkish;
    if (ladder5050) {
      return shuffleArray(Array.from(new Set([correct, wrong1])));
    }
    return shuffleArray(Array.from(new Set([correct, wrong1, wrong2, wrong3])));
  }, [ladderStep, ladderItem.turkish, ladder5050, safePool]);

  /* ---------------- 22. XOX KELİME SAVAŞI ---------------- */
  const [xoxBoard, setXoxBoard] = useState<('A' | 'B' | null)[]>(Array(9).fill(null));
  const [xoxActiveCell, setXoxActiveCell] = useState<number | null>(null);
  const [xoxWinner, setXoxWinner] = useState<'A' | 'B' | null>(null);
  const xoxPrompts = useMemo(
    () => Array.from({ length: 9 }, (_, i) => safePool[i % safePool.length]),
    [safePool]
  );
  const xoxOptions = useMemo(() => {
    if (xoxActiveCell === null) return [];
    const target = xoxPrompts[xoxActiveCell];
    return shuffleArray(
      Array.from(
        new Set([
          target.turkish,
          safePool[(xoxActiveCell + 1) % safePool.length].turkish,
          safePool[(xoxActiveCell + 2) % safePool.length].turkish,
        ])
      )
    );
  }, [xoxActiveCell, xoxPrompts, safePool]);

  const checkXoxWinner = (b: ('A' | 'B' | null)[]) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (const [a, c, d] of lines) {
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    }
    return null;
  };

  /* ---------------- 23. HAZİNE SANDIKLARI ---------------- */
  const [openedBoxes, setOpenedBoxes] = useState<Record<number, number>>({});
  const [activeBoxIdx, setActiveBoxIdx] = useState<number | null>(null);
  const boxRewards = [15, 30, 20, 50, 10, 25, 40, 20, 35];
  const boxQuestion =
    activeBoxIdx !== null ? safePool[activeBoxIdx % safePool.length] : null;
  const boxOptions = useMemo(() => {
    if (activeBoxIdx === null || !boxQuestion) return [];
    return shuffleArray(
      Array.from(
        new Set([
          boxQuestion.turkish,
          safePool[(activeBoxIdx + 1) % safePool.length].turkish,
          safePool[(activeBoxIdx + 2) % safePool.length].turkish,
        ])
      )
    );
  }, [activeBoxIdx, boxQuestion, safePool]);

  /* ---------------- 24. BALON PATLATMA ---------------- */
  const [balloonRound, setBalloonRound] = useState(0);
  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const balloonTarget = safePool[balloonRound % safePool.length];
  const balloonCards = useMemo(() => {
    const colors = ['#00875A', '#3F4DE8', '#E64827', '#0D9488', '#D97706', '#6C47FF'];
    return shuffleArray(
      Array.from({ length: 6 }, (_, i) => {
        const item = safePool[(balloonRound + i) % safePool.length];
        return {
          id: `b-${balloonRound}-${i}`,
          word: item.target,
          isTarget: item.target === balloonTarget.target,
          color: colors[i % colors.length],
        };
      })
    );
  }, [balloonRound, balloonTarget.target, safePool]);

  /* ---------------- 25. SESSİZ SİNEMA ---------------- */
  const [charadeIdx, setCharadeIdx] = useState(0);
  const [charadeHidden, setCharadeHidden] = useState(false);
  const [charadeSec, setCharadeSec] = useState(30);
  const [charadeRunning, setCharadeRunning] = useState(false);
  const charadeItem = safePool[charadeIdx % safePool.length];

  useEffect(() => {
    if (gameKind !== 'charades' || !charadeRunning) return;
    if (charadeSec <= 0) {
      setCharadeRunning(false);
      return;
    }
    const id = window.setTimeout(() => setCharadeSec((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [gameKind, charadeRunning, charadeSec]);

  /* ==================== RENDER GAMES ==================== */
  if (gameKind === 'oddOneOut') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#00875A]">
              {selectedTheme.shortLabel}: {selectedTheme.title} · Farklı Olanı Bul
            </div>
            <div className="font-display text-2xl font-bold mt-1">
              Bu temaya ait OLMAYAN kelime hangisi?
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOddRound((r) => r + 1);
              setOddPicked(null);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Yeni Soru</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {oddData.map((card) => {
            const picked = oddPicked === card.id;
            const showResult = oddPicked !== null;
            return (
              <button
                key={card.id}
                type="button"
                disabled={showResult}
                onClick={() => {
                  setOddPicked(card.id);
                  if (card.isOutsider) {
                    onAwardActiveTeam(15);
                  } else {
                    onWrongMove();
                  }
                }}
                className={`p-6 rounded-2xl border text-left transition-colors cursor-pointer ${
                  showResult && card.isOutsider
                    ? 'bg-[#00875A] text-white border-[#00875A]'
                    : picked && !card.isOutsider
                    ? 'bg-[#E64827] text-white border-[#E64827]'
                    : cardSurface
                }`}
              >
                <div className="font-display text-2xl font-bold">{card.word}</div>
                {showResult && <div className="text-sm opacity-85 mt-1">{card.tr}</div>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (gameKind === 'clueMatch') {
    const reward = clueStep === 1 ? 30 : clueStep === 2 ? 20 : 10;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl sm:text-2xl font-bold">
            3 İpucu 1 Kelime · Ödül: <span className="font-mono text-[#00875A] tabular-nums">+{reward} XP</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={clueStep >= 3 || clueSolved !== 'idle'}
              onClick={() => setClueStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s))}
              className="px-4 py-2 text-sm font-semibold rounded-xl border border-current/25 disabled:opacity-40 cursor-pointer"
            >
              Sonraki İpucunu Aç ({clueStep}/3)
            </button>
            <button
              type="button"
              onClick={() => {
                setClueIdx((i) => i + 1);
                setClueStep(1);
                setClueSolved('idle');
              }}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
            >
              Yeni Kelime
            </button>
          </div>
        </div>

        <div className={`rounded-2xl border p-6 space-y-3 ${cardSurface}`}>
          <div className="text-base font-semibold">
            1. İpucu (Tema): {selectedTheme.shortLabel} — {selectedTheme.title}
          </div>
          {clueStep >= 2 && (
            <div className="text-base font-semibold text-[#3F4DE8]">
              2. İpucu (Harf): Baş harfi “{clueItem.target[0]}”, toplam {clueItem.target.length} karakter
            </div>
          )}
          {clueStep >= 3 && (
            <div className="text-base font-semibold text-[#00875A]">
              3. İpucu (Anlam): Türkçe karşılığı “{clueItem.turkish}”
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {clueOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              disabled={clueSolved !== 'idle'}
              onClick={() => {
                if (opt === clueItem.target) {
                  setClueSolved('right');
                  onAwardActiveTeam(reward);
                } else {
                  setClueSolved('wrong');
                  onWrongMove();
                }
              }}
              className={`p-5 rounded-xl border font-display text-xl font-bold cursor-pointer ${
                clueSolved !== 'idle' && opt === clueItem.target
                  ? 'bg-[#00875A] text-white border-[#00875A]'
                  : cardSurface
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (gameKind === 'flashMemory') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">
            {flashPhase === 'memorize'
              ? `Ezberle! Kalan süre: ${flashCountdown} sn`
              : `Soru: "${flashQuestion.turkish}" hangi kelimeydi?`}
          </div>
          <button
            type="button"
            onClick={() => {
              setFlashRound((r) => r + 1);
              setFlashCountdown(5);
              setFlashPhase('memorize');
              setFlashAnswerStatus('idle');
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Yeni Flaş Turu
          </button>
        </div>

        {flashPhase === 'memorize' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {flashItems.map((item) => (
              <div key={item.target} className={`rounded-2xl border p-6 ${cardSurface}`}>
                <div className="font-display text-2xl font-bold text-[#00875A]">{item.target}</div>
                <div className="text-base opacity-80 mt-1">{item.turkish}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {flashItems.map((item) => (
              <button
                key={item.target}
                type="button"
                disabled={flashAnswerStatus !== 'idle'}
                onClick={() => {
                  if (item.target === flashQuestion.target) {
                    setFlashAnswerStatus('right');
                    onAwardActiveTeam(20);
                  } else {
                    setFlashAnswerStatus('wrong');
                    onWrongMove();
                  }
                }}
                className={`p-6 rounded-2xl border font-display text-2xl font-bold cursor-pointer ${
                  flashAnswerStatus !== 'idle' && item.target === flashQuestion.target
                    ? 'bg-[#00875A] text-white border-[#00875A]'
                    : cardSurface
                }`}
              >
                {item.target}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (gameKind === 'wordChain') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">
            Son Harf: <span className="font-mono text-2xl text-[#E64827]">{neededStartChar}</span> ile başlayan kelimeyi seç!
          </div>
          <button
            type="button"
            onClick={() => {
              setChainWords([CHAIN_DICTIONARY[0]]);
              setChainFeedback(null);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
          >
            Zinciri Sıfırla
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {chainWords.map((w, idx) => (
            <span key={`${w.word}-${idx}`} className={`px-3.5 py-2 rounded-xl border font-mono text-sm font-bold ${cardSurface}`}>
              {w.word} ({w.tr})
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {chainChoices.map((choice) => (
            <button
              key={choice.word}
              type="button"
              onClick={() => {
                if (choice.word.startsWith(neededStartChar)) {
                  setChainWords((prev) => [...prev, choice]);
                  setChainFeedback(`Harika! +15 XP (${choice.word})`);
                  onAwardActiveTeam(15);
                } else {
                  setChainFeedback(`Yanlış! "${neededStartChar}" harfiyle başlamalı.`);
                  onWrongMove();
                  onSwitchTeam();
                }
              }}
              className={`p-5 rounded-xl border text-left cursor-pointer ${cardSurface}`}
            >
              <div className="font-display text-2xl font-bold">{choice.word}</div>
              <div className="text-sm opacity-75">{choice.tr}</div>
            </button>
          ))}
        </div>
        {chainFeedback && <p className="text-sm font-bold text-[#00875A]">{chainFeedback}</p>}
      </div>
    );
  }

  if (gameKind === 'anagram') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#00875A]">Harf Çorbası (Anagram)</div>
            <div className="font-display text-2xl font-bold mt-1">
              Türkçe İpucu: “{currentAna.turkish}”
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAnaIdx((i) => i + 1)}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Sonraki Kelime
          </button>
        </div>

        <div className="min-h-[76px] rounded-2xl border-2 border-dashed border-current/25 p-4 flex flex-wrap items-center justify-center gap-2">
          {anaPicked.length === 0 ? (
            <span className="text-sm opacity-60">Aşağıdaki harflere sırayla dokunun...</span>
          ) : (
            anaPicked.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (anaStatus === 'right') return;
                  setAnaPicked((p) => p.filter((x) => x.id !== item.id));
                  setAnaBank((b) => [...b, item]);
                  setAnaStatus('idle');
                }}
                className="w-12 h-12 rounded-xl bg-[#3F4DE8] text-white font-mono text-2xl font-bold cursor-pointer"
              >
                {item.ch}
              </button>
            ))
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-2.5">
          {anaBank.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                const nextPicked = [...anaPicked, item];
                setAnaPicked(nextPicked);
                setAnaBank((b) => b.filter((x) => x.id !== item.id));
                if (nextPicked.length === currentAna.target.length) {
                  const built = nextPicked.map((x) => x.ch).join('');
                  if (built === currentAna.target) {
                    setAnaStatus('right');
                    onAwardActiveTeam(20);
                  } else {
                    setAnaStatus('wrong');
                  }
                }
              }}
              className={`w-12 h-12 rounded-xl border font-mono text-2xl font-bold cursor-pointer ${cardSurface}`}
            >
              {item.ch}
            </button>
          ))}
        </div>

        {anaStatus === 'right' && (
          <div className="text-base font-bold text-[#00875A] text-center">
            Tebrikler! Doğru yazım: {currentAna.target} (+20 XP)
          </div>
        )}
        {anaStatus === 'wrong' && (
          <div className="text-base font-bold text-[#E64827] text-center">
            Sıralama farklı oldu, harflere tıklayıp düzeltebilirsiniz.
          </div>
        )}
      </div>
    );
  }

  if (gameKind === 'missingLetters') {
    const maskedWord = currentMiss.target
      .split('')
      .map((ch, i) => (i === missPos ? '_' : ch))
      .join(' ');
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">
            Eksik Harf Avı · İpucu: “{currentMiss.turkish}”
          </div>
          <button
            type="button"
            onClick={() => {
              setMissIdx((i) => i + 1);
              setMissStatus('idle');
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Sonraki Kelime
          </button>
        </div>

        <div className={`rounded-2xl border p-8 text-center font-mono text-4xl sm:text-5xl font-bold tracking-widest ${cardSurface}`}>
          {missStatus === 'right' ? currentMiss.target.split('').join(' ') : maskedWord}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {missChoices.map((ch) => (
            <button
              key={ch}
              type="button"
              disabled={missStatus === 'right'}
              onClick={() => {
                if (ch === missingChar) {
                  setMissStatus('right');
                  onAwardActiveTeam(15);
                } else {
                  setMissStatus('wrong');
                }
              }}
              className={`py-5 rounded-xl border font-mono text-3xl font-bold cursor-pointer ${
                missStatus === 'right' && ch === missingChar
                  ? 'bg-[#00875A] text-white border-[#00875A]'
                  : cardSurface
              }`}
            >
              {ch}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (gameKind === 'wordSearch') {
    const handleCellTap = (r: number, c: number) => {
      if (!wsSelectedStart) {
        setWsSelectedStart({ r, c });
        return;
      }
      if (wsSelectedStart.r === r) {
        const minC = Math.min(wsSelectedStart.c, c);
        const maxC = Math.max(wsSelectedStart.c, c);
        const word = wsData.grid[r].slice(minC, maxC + 1).join('');
        const match = wsData.placed.find((p) => p.word === word && !wsFound.includes(p.word));
        if (match) {
          setWsFound((prev) => [...prev, match.word]);
          onAwardActiveTeam(20);
        }
      }
      setWsSelectedStart(null);
    };

    const highlightedCells = new Set(
      wsData.placed.filter((p) => wsFound.includes(p.word)).flatMap((p) => p.cells)
    );

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-display text-xl font-bold">Kare Bulmaca (7×7)</div>
            <p className="text-xs opacity-75">
              Gizli kelimenin önce ilk harfine, sonra son harfine dokunun!
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setWsRound((r) => r + 1);
              setWsFound([]);
              setWsSelectedStart(null);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Yeni Bulmaca
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {wsData.placed.map((p) => (
            <span
              key={p.word}
              className={`px-3 py-1.5 rounded-lg border font-mono text-sm font-bold ${
                wsFound.includes(p.word)
                  ? 'bg-[#00875A] text-white border-[#00875A] line-through'
                  : cardSurface
              }`}
            >
              {p.word}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5 max-w-[420px] mx-auto">
          {wsData.grid.map((row, r) =>
            row.map((letter, c) => {
              const cellKey = `${r}-${c}`;
              const isStart = wsSelectedStart?.r === r && wsSelectedStart?.c === c;
              const isFound = highlightedCells.has(cellKey);
              return (
                <button
                  key={cellKey}
                  type="button"
                  onClick={() => handleCellTap(r, c)}
                  className={`aspect-square rounded-lg border font-mono text-lg sm:text-xl font-bold cursor-pointer flex items-center justify-center ${
                    isFound
                      ? 'bg-[#00875A] text-white border-[#00875A]'
                      : isStart
                      ? 'bg-[#E64827] text-white border-[#E64827]'
                      : cardSurface
                  }`}
                >
                  {letter}
                </button>
              );
            })
          )}
        </div>
      </div>
    );
  }

  if (gameKind === 'spellingBee') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#00875A]">Yazım Düellosu</div>
            <div className="font-display text-2xl font-bold mt-1">
              “{spellItem.turkish}” kelimesinin DOĞRU yazılışı hangisi?
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSpellIdx((i) => i + 1);
              setSpellPicked(null);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Sonraki Kelime
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {spellChoices.map((opt) => {
            const answered = spellPicked !== null;
            const correct = opt === spellItem.target;
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => {
                  setSpellPicked(opt);
                  if (correct) onAwardActiveTeam(15);
                }}
                className={`p-6 rounded-2xl border font-mono text-2xl font-bold cursor-pointer ${
                  answered && correct
                    ? 'bg-[#00875A] text-white border-[#00875A]'
                    : answered && spellPicked === opt
                    ? 'bg-[#E64827] text-white border-[#E64827]'
                    : cardSurface
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (gameKind === 'fillBlank') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">Cümlede Boşluk Doldur</div>
          <button
            type="button"
            onClick={() => {
              setBlankIdx((i) => i + 1);
              setBlankPicked(null);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Sonraki Cümle
          </button>
        </div>

        <div className={`rounded-2xl border p-6 sm:p-8 space-y-2 ${cardSurface}`}>
          <div className="font-display text-2xl sm:text-3xl font-bold">
            In this lesson, we study “{blankPicked === blankItem.target ? blankItem.target : '_____'}”.
          </div>
          <div className="text-base opacity-80">
            İpucu (Türkçe anlamı): {blankItem.turkish}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {blankChoices.map((opt) => (
            <button
              key={opt}
              type="button"
              disabled={blankPicked !== null}
              onClick={() => {
                setBlankPicked(opt);
                if (opt === blankItem.target) onAwardActiveTeam(20);
              }}
              className={`p-5 rounded-xl border font-display text-xl font-bold cursor-pointer ${
                blankPicked !== null && opt === blankItem.target
                  ? 'bg-[#00875A] text-white border-[#00875A]'
                  : blankPicked === opt
                  ? 'bg-[#E64827] text-white border-[#E64827]'
                  : cardSurface
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (gameKind === 'listenPick') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">Dinle ve Doğru Kelimeyi Bul</div>
          <button
            type="button"
            onClick={() => {
              setListenIdx((i) => i + 1);
              setListenPicked(null);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
          >
            Sonraki Ses
          </button>
        </div>

        <div className={`rounded-2xl border p-8 text-center space-y-4 ${cardSurface}`}>
          <button
            type="button"
            onClick={() => speakBoardText(listenItem.target, speechLang)}
            className="inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-[#3F4DE8] hover:bg-[#313FD4] text-white font-display text-xl font-bold cursor-pointer"
          >
            <Volume2 className="w-7 h-7" />
            <span>Sesi Çal / Tekrar Dinle</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {listenChoices.map((opt) => (
            <button
              key={opt}
              type="button"
              disabled={listenPicked !== null}
              onClick={() => {
                setListenPicked(opt);
                if (opt === listenItem.target) onAwardActiveTeam(20);
              }}
              className={`p-5 rounded-xl border font-display text-xl font-bold cursor-pointer ${
                listenPicked !== null && opt === listenItem.target
                  ? 'bg-[#00875A] text-white border-[#00875A]'
                  : listenPicked === opt
                  ? 'bg-[#E64827] text-white border-[#E64827]'
                  : cardSurface
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (gameKind === 'buzzerDuel') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">Takım Zili Düellosu</div>
          <button
            type="button"
            onClick={() => {
              setDuelIdx((i) => i + 1);
              setBuzzedTeam(null);
              setDuelResult('idle');
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Yeni Düello Sorusu
          </button>
        </div>

        <div className={`rounded-2xl border p-6 text-center space-y-2 ${cardSurface}`}>
          <div className="text-xs font-semibold opacity-70">Soru Kelimesi</div>
          <div className="font-display text-3xl sm:text-4xl font-bold">{duelItem.target}</div>
        </div>

        {!buzzedTeam ? (
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                playTapSfx(soundEnabled);
                setBuzzedTeam('A');
              }}
              className="py-12 rounded-2xl bg-[#00875A] hover:bg-[#006B47] active:scale-95 transition-transform text-white font-display text-2xl sm:text-3xl font-bold cursor-pointer shadow-lg"
            >
              GRUP A ZİLİ!
            </button>
            <button
              type="button"
              onClick={() => {
                playTapSfx(soundEnabled);
                setBuzzedTeam('B');
              }}
              className="py-12 rounded-2xl bg-[#E64827] hover:bg-[#C6381A] active:scale-95 transition-transform text-white font-display text-2xl sm:text-3xl font-bold cursor-pointer shadow-lg"
            >
              GRUP B ZİLİ!
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-center font-display text-lg font-bold text-[#3F4DE8]">
              Yanıt Hakkı: Grup {buzzedTeam} (+25 XP)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {duelChoices.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={duelResult !== 'idle'}
                  onClick={() => {
                    if (opt === duelItem.turkish) {
                      setDuelResult('right');
                      if (buzzedTeam !== activeTeam) onSwitchTeam();
                      onAwardActiveTeam(25);
                    } else {
                      setDuelResult('wrong');
                      onWrongMove();
                    }
                  }}
                  className={`p-5 rounded-xl border font-display text-xl font-bold cursor-pointer ${
                    duelResult !== 'idle' && opt === duelItem.turkish
                      ? 'bg-[#00875A] text-white border-[#00875A]'
                      : cardSurface
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (gameKind === 'hotPotato') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`px-4 py-2 rounded-xl font-mono text-2xl font-bold tabular-nums text-white ${
                potatoSec <= 3 && potatoRunning ? 'bg-[#E64827]' : 'bg-[#141E19]'
              }`}
            >
              {potatoSec} sn
            </span>
            <span className="font-display text-lg font-bold">
              Pas Sayısı: {potatoPasses}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setPotatoSec(12);
              setPotatoPasses(0);
              setPotatoRunning(true);
            }}
            className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            {potatoRunning ? 'Yeniden Başlat' : 'Sıcak Patatesi Başlat'}
          </button>
        </div>

        <div className={`rounded-2xl border p-8 text-center space-y-3 ${cardSurface}`}>
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#E64827]">
            <Flame className={`w-4 h-4 ${potatoRunning ? 'animate-bounce' : ''}`} />
            <span>Sıradaki Takım: Grup {activeTeam} — Hemen Doğru Anlamı Seç ve Pasla!</span>
          </div>
          <div className="font-display text-3xl sm:text-4xl font-bold">{potatoItem.target}</div>
          <div className="w-full max-w-md mx-auto h-3 rounded-full bg-current/15 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                potatoSec <= 4 ? 'bg-[#E64827]' : 'bg-[#00875A]'
              }`}
              style={{ width: `${Math.min(100, (potatoSec / 12) * 100)}%` }}
            />
          </div>
          {!potatoRunning && potatoSec === 0 && (
            <div className="text-lg font-bold text-[#E64827] pt-2">
              BOOM! Süre doldu! Patates Grup {activeTeam} elinde patladı!
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {potatoChoices.map((opt) => (
            <button
              key={opt}
              type="button"
              disabled={!potatoRunning}
              onClick={() => {
                if (opt === potatoItem.turkish) {
                  onAwardActiveTeam(15);
                  onSwitchTeam();
                  setPotatoPasses((p) => p + 1);
                  setPotatoIdx((i) => i + 1);
                  setPotatoSec((s) => Math.min(12, s + 3));
                } else {
                  setPotatoSec((s) => Math.max(0, s - 3));
                }
              }}
              className={`p-5 rounded-xl border font-display text-xl font-bold cursor-pointer disabled:opacity-45 ${cardSurface}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (gameKind === 'quizLadder') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {ladderRewards.map((rw, idx) => (
              <span
                key={rw}
                className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold tabular-nums ${
                  idx === ladderStep && ladderStatus === 'playing'
                    ? 'bg-[#3F4DE8] text-white border-[#3F4DE8]'
                    : idx < ladderStep || ladderStatus === 'won'
                    ? 'bg-[#00875A] text-white border-[#00875A]'
                    : cardSurface
                }`}
              >
                {idx + 1}. +{rw} XP
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={ladder5050 || ladderStatus !== 'playing'}
              onClick={() => setLadder5050(true)}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-current/25 disabled:opacity-40 cursor-pointer"
            >
              50/50 Joker
            </button>
            <button
              type="button"
              onClick={() => {
                setLadderStep(0);
                setLadder5050(false);
                setLadderStatus('playing');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
            >
              Baştan Başla
            </button>
          </div>
        </div>

        {ladderStatus === 'playing' ? (
          <>
            <div className={`rounded-2xl border p-8 text-center ${cardSurface}`}>
              <div className="text-xs font-semibold text-[#00875A]">
                Basamak {ladderStep + 1} · Ödül +{ladderRewards[ladderStep]} XP
              </div>
              <div className="font-display text-3xl sm:text-4xl font-bold mt-2">
                “{ladderItem.target}” ne demek?
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ladderChoices.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (opt === ladderItem.turkish) {
                      onAwardActiveTeam(ladderRewards[ladderStep]);
                      if (ladderStep >= ladderRewards.length - 1) {
                        setLadderStatus('won');
                      } else {
                        setLadderStep((s) => s + 1);
                        setLadder5050(false);
                      }
                    } else {
                      setLadderStatus('lost');
                    }
                  }}
                  className={`p-5 rounded-xl border font-display text-xl font-bold cursor-pointer ${cardSurface}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className={`rounded-2xl border p-8 text-center space-y-2 ${cardSurface}`}>
            <div className="font-display text-3xl font-bold text-[#00875A]">
              {ladderStatus === 'won'
                ? 'Tebrikler! 4 Basamağı da Tamamladınız!'
                : `Yanlış Yanıt! Doğru cevap: ${ladderItem.turkish}`}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (gameKind === 'ticTacToe') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">
            {xoxWinner
              ? `Kazanan: Grup ${xoxWinner}! (+50 XP)`
              : `XOX Kelime Savaşı · Sıra: Grup ${activeTeam}`}
          </div>
          <button
            type="button"
            onClick={() => {
              setXoxBoard(Array(9).fill(null));
              setXoxActiveCell(null);
              setXoxWinner(null);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Tahtayı Temizle
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-[460px] mx-auto">
          {xoxBoard.map((owner, idx) => (
            <button
              key={idx}
              type="button"
              disabled={owner !== null || xoxWinner !== null}
              onClick={() => setXoxActiveCell(idx)}
              className={`min-h-[92px] p-3 rounded-2xl border font-display font-bold cursor-pointer flex flex-col items-center justify-center text-center ${
                owner === 'A'
                  ? 'bg-[#00875A] text-white border-[#00875A]'
                  : owner === 'B'
                  ? 'bg-[#E64827] text-white border-[#E64827]'
                  : xoxActiveCell === idx
                  ? 'border-[#3F4DE8] ring-2 ring-[#3F4DE8]/40 ' + cardSurface
                  : cardSurface
              }`}
            >
              {owner ? (
                <span className="text-3xl">{owner}</span>
              ) : (
                <span className="text-sm sm:text-base">{xoxPrompts[idx].target}</span>
              )}
            </button>
          ))}
        </div>

        {xoxActiveCell !== null && !xoxWinner && (
          <div className={`rounded-2xl border p-5 space-y-3 ${cardSurface}`}>
            <div className="text-sm font-bold">
              Kareyi almak için “{xoxPrompts[xoxActiveCell].target}” anlamını seçin:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {xoxOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    const correct = opt === xoxPrompts[xoxActiveCell].turkish;
                    if (correct) {
                      const nextBoard = [...xoxBoard];
                      nextBoard[xoxActiveCell] = activeTeam;
                      setXoxBoard(nextBoard);
                      onAwardActiveTeam(15);
                      const win = checkXoxWinner(nextBoard);
                      if (win) {
                        setXoxWinner(win);
                        onAwardActiveTeam(50);
                      } else {
                        onSwitchTeam();
                      }
                    } else {
                      onSwitchTeam();
                    }
                    setXoxActiveCell(null);
                  }}
                  className="p-3.5 rounded-xl border border-current/20 font-semibold cursor-pointer hover:border-[#00875A]"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (gameKind === 'treasureBoxes') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-display text-xl font-bold">
            Hazine Sandıkları · Sandık seç, soruyu bil, sürpriz XP kazan!
          </div>
          <button
            type="button"
            onClick={() => {
              setOpenedBoxes({});
              setActiveBoxIdx(null);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
          >
            Sandıkları Yenile
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-[460px] mx-auto">
          {boxRewards.map((rw, idx) => {
            const opened = openedBoxes[idx] !== undefined;
            return (
              <button
                key={idx}
                type="button"
                disabled={opened}
                onClick={() => {
                  playTapSfx(soundEnabled);
                  setActiveBoxIdx(idx);
                }}
                className={`min-h-[96px] rounded-2xl border font-display font-bold cursor-pointer transition-transform active:scale-95 flex flex-col items-center justify-center gap-1.5 ${
                  opened
                    ? 'bg-[#00875A] text-white border-[#00875A]'
                    : activeBoxIdx === idx
                    ? 'bg-[#3F4DE8] text-white border-[#3F4DE8] scale-105'
                    : cardSurface
                }`}
              >
                {opened ? (
                  <span className="font-mono text-xl tabular-nums">+{rw} XP</span>
                ) : (
                  <>
                    <Gift className="w-6 h-6 text-[#FFB800]" />
                    <span className="text-base">Sandık {idx + 1}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {activeBoxIdx !== null && boxQuestion && (
          <div className={`rounded-2xl border p-5 space-y-3 ${cardSurface}`}>
            <div className="font-bold">
              Sandık {activeBoxIdx + 1} Sorusu: “{boxQuestion.target}” nedir?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {boxOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (opt === boxQuestion.turkish) {
                      const xp = boxRewards[activeBoxIdx];
                      setOpenedBoxes((prev) => ({ ...prev, [activeBoxIdx]: xp }));
                      onAwardActiveTeam(xp);
                    } else {
                      onSwitchTeam();
                    }
                    setActiveBoxIdx(null);
                  }}
                  className="p-3.5 rounded-xl border border-current/20 font-semibold cursor-pointer hover:border-[#00875A]"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (gameKind === 'balloonPop') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#00875A]">Balon Patlatma</div>
            <div className="font-display text-2xl font-bold mt-1">
              “{balloonTarget.turkish}” anlamına gelen balonu patlat!
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setBalloonRound((r) => r + 1);
              setPoppedIds([]);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            Yeni Balonlar
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          {balloonCards.map((b) => {
            const isPopped = poppedIds.includes(b.id);
            return (
              <button
                key={b.id}
                type="button"
                disabled={isPopped}
                onClick={() => {
                  playPopSfx(soundEnabled);
                  setPoppedIds((p) => [...p, b.id]);
                  if (b.isTarget) {
                    onAwardActiveTeam(15);
                  } else {
                    onWrongMove();
                  }
                }}
                className={`group flex flex-col items-center justify-center py-3 cursor-pointer transition-transform ${
                  isPopped
                    ? 'opacity-40 scale-90 cursor-default'
                    : 'hover:-translate-y-1.5 hover:scale-105 active:scale-90'
                }`}
              >
                {isPopped ? (
                  <div className="h-[118px] flex items-center justify-center font-display text-lg font-bold">
                    {b.isTarget ? 'Patladı! +15 XP' : 'Boş!'}
                  </div>
                ) : (
                  <div className="relative flex flex-col items-center">
                    <div
                      style={{ backgroundColor: b.color }}
                      className="relative w-32 h-36 sm:w-36 sm:h-40 rounded-[50%_50%_46%_46%/55%_55%_45%_45%] border-2 border-white/40 shadow-md flex items-center justify-center px-3 text-center text-white font-display text-lg sm:text-xl font-bold"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-3 left-5 w-4 h-7 rounded-full bg-white/30 rotate-[-22deg]"
                      />
                      <span className="relative z-10 leading-tight">{b.word}</span>
                    </div>
                    <div className="w-0.5 h-6 bg-current/35" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------------- 25. SESSİZ SİNEMA (CHARADES) ---------------- */
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 rounded-xl bg-[#141E19] text-white font-mono text-xl font-bold tabular-nums">
            {charadeSec} sn
          </span>
          <button
            type="button"
            onClick={() => {
              setCharadeSec(30);
              setCharadeRunning((r) => !r);
            }}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
          >
            {charadeRunning ? 'Sayacı Durdur' : '30 Sn Başlat'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setCharadeHidden((h) => !h)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
        >
          {charadeHidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span>{charadeHidden ? 'Kelimeyi Göster' : 'Sınıftan Gizle'}</span>
        </button>
      </div>

      <div className={`rounded-2xl border p-8 text-center space-y-3 ${cardSurface}`}>
        <div className="text-xs font-semibold text-[#00875A]">
          Sessiz Sinema · Konuşmadan Canlandır!
        </div>
        {charadeHidden ? (
          <div className="font-display text-2xl font-bold opacity-60 py-4">
            Kelime gizli — yalnızca canlandıran öğrenci bakarken açın
          </div>
        ) : (
          <>
            <div className="font-display text-4xl sm:text-5xl font-bold text-[#00875A]">
              {charadeItem.target}
            </div>
            <div className="text-lg opacity-80">({charadeItem.turkish})</div>
          </>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            onAwardActiveTeam(25);
            setCharadeIdx((i) => i + 1);
            setCharadeSec(30);
            setCharadeRunning(false);
          }}
          className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#00875A] hover:bg-[#006B47] text-white font-display text-lg font-bold cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>Doğru Bildiler! (+25 XP)</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setCharadeIdx((i) => i + 1);
            setCharadeSec(30);
            setCharadeRunning(false);
            onSwitchTeam();
          }}
          className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border border-current/25 font-display text-lg font-bold cursor-pointer"
        >
          <Sparkles className="w-5 h-5" />
          <span>Pas / Sıra Değiştir</span>
        </button>
      </div>
    </div>
  );
}
