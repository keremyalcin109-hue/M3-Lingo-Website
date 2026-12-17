import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  Gamepad2,
  PencilLine,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  GradeTier,
  SmartBoardLanguageConfig,
} from '../data/smartBoardGrades';
import { SmartBoardThemeConfig } from '../data/textbookThemes';
import { SmartBoardExtraGames } from './SmartBoardExtraGames';
import { LANGUAGE_UNITS_EXPANSION } from '../data/languageUnitsExpansion';
import {
  ELEMENTARY_MATH_PAIRS,
  GAME_CATALOG,
  GAME_CATEGORIES,
  GameCategoryId,
  GameKind,
  MATCH_DECKS,
  MEMORY_DECKS,
  MIXED_TRIVIA_TF,
  MatchDeck,
  MemoryDeck,
  WHEEL_SLICES,
  WORD_ORDER_CHALLENGES,
  WordOrderChallenge,
  shuffleArray,
} from './smartBoardGamesData';
import {
  playCorrectSfx,
  playFanfareSfx,
  playTapSfx,
  playTickSfx,
  playWrongSfx,
} from '../utils/gameSounds';

interface SmartBoardGamesProps {
  darkBoard: boolean;
  activeTeam: 'A' | 'B';
  gradeLabel: string;
  gradeTier: GradeTier;
  isCydMode: boolean;
  selectedLanguageId: string;
  selectedLanguage: SmartBoardLanguageConfig | null;
  selectedTheme: SmartBoardThemeConfig;
  onAwardActiveTeam: (xp: number) => void;
  onSwitchTeam: () => void;
}

const CORE_GAME_IDS: GameKind[] = [
  'match',
  'wheel',
  'memory',
  'wordOrder',
  'hangman',
  'trueFalse',
  'speedQuiz',
  'taboo',
];

const CONFETTI_PIECES = [
  { id: 1, left: '12%', color: '#00875A', delay: '0ms', x: '-26px' },
  { id: 2, left: '24%', color: '#FFB800', delay: '40ms', x: '20px' },
  { id: 3, left: '38%', color: '#3F4DE8', delay: '70ms', x: '-14px' },
  { id: 4, left: '52%', color: '#E64827', delay: '20ms', x: '18px' },
  { id: 5, left: '66%', color: '#00875A', delay: '60ms', x: '-22px' },
  { id: 6, left: '78%', color: '#FFB800', delay: '30ms', x: '24px' },
  { id: 7, left: '88%', color: '#3F4DE8', delay: '80ms', x: '-16px' },
];

export function SmartBoardGames({
  darkBoard,
  activeTeam,
  gradeLabel,
  gradeTier,
  isCydMode,
  selectedLanguageId,
  selectedLanguage,
  selectedTheme,
  onAwardActiveTeam,
  onSwitchTeam,
}: SmartBoardGamesProps) {
  const [showCatalog, setShowCatalog] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<GameCategoryId>('all');
  const [gameKind, setGameKind] = useState<GameKind>('match');

  // Fun & Arcade feedback state
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [comboStreak, setComboStreak] = useState(0);
  const [xpBurst, setXpBurst] = useState<{
    id: number;
    amount: number;
    team: 'A' | 'B';
    streak: number;
  } | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const burstTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
    };
  }, []);

  const handleJuicyAward = (baseXp: number) => {
    const nextStreak = comboStreak + 1;
    const bonus = nextStreak >= 3 ? 5 : 0;
    const totalXp = baseXp + bonus;
    setComboStreak(nextStreak);

    if (totalXp >= 25 || nextStreak % 4 === 0) {
      playFanfareSfx(soundEnabled);
      setShowConfetti(true);
    } else {
      playCorrectSfx(nextStreak, soundEnabled);
      setShowConfetti(false);
    }

    setXpBurst({
      id: Date.now(),
      amount: totalXp,
      team: activeTeam,
      streak: nextStreak,
    });

    if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
    burstTimerRef.current = window.setTimeout(() => {
      setXpBurst(null);
      setShowConfetti(false);
    }, 1700);

    onAwardActiveTeam(totalXp);
  };

  const handleWrongFeedback = () => {
    setComboStreak(0);
    playWrongSfx(soundEnabled);
  };

  const currentCatalogIndex = GAME_CATALOG.findIndex((g) => g.id === gameKind);
  const currentCatalogItem = GAME_CATALOG[currentCatalogIndex] ?? GAME_CATALOG[0];

  const filteredCatalog = useMemo(() => {
    if (categoryFilter === 'all') return GAME_CATALOG;
    return GAME_CATALOG.filter((g) => g.category === categoryFilter);
  }, [categoryFilter]);

  const handleLaunchGame = (id: GameKind) => {
    playTapSfx(soundEnabled);
    setGameKind(id);
    setShowCatalog(false);
  };

  const handleLaunchRandom = () => {
    playTapSfx(soundEnabled);
    const pool = filteredCatalog.length > 0 ? filteredCatalog : GAME_CATALOG;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      setGameKind(picked.id);
      setShowCatalog(false);
    }
  };

  const handlePrevGame = () => {
    playTapSfx(soundEnabled);
    const prevIdx = (currentCatalogIndex - 1 + GAME_CATALOG.length) % GAME_CATALOG.length;
    setGameKind(GAME_CATALOG[prevIdx].id);
  };

  const handleNextGame = () => {
    playTapSfx(soundEnabled);
    const nextIdx = (currentCatalogIndex + 1) % GAME_CATALOG.length;
    setGameKind(GAME_CATALOG[nextIdx].id);
  };

  const activeMatchDecks: MatchDeck[] = [
    {
      id: selectedTheme.id,
      label: `${selectedTheme.shortLabel}: ${selectedTheme.title}`,
      pairs: selectedTheme.matchPairs,
    },
    ...(selectedLanguage
      ? [
          {
            id: selectedLanguage.id,
            label: selectedLanguage.name,
            pairs: selectedLanguage.matchPairs,
          },
        ]
      : []),
    ...MATCH_DECKS.filter(
      (d) => !(selectedLanguage && d.label === selectedLanguage.name)
    ),
  ];

  const getDeckPairs = (idx: number) => {
    const baseDeck = activeMatchDecks[idx] ?? activeMatchDecks[0];
    if (baseDeck.id === 'math' && gradeTier === 'ilkokul') {
      return ELEMENTARY_MATH_PAIRS;
    }
    return baseDeck.pairs;
  };

  /* --- Match Pairs State --- */
  const [matchDeckIdx, setMatchDeckIdx] = useState(0);
  const [shuffledRights, setShuffledRights] = useState<{ id: string; text: string }[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);

  useEffect(() => {
    setMatchDeckIdx(0);
  }, [selectedLanguageId, isCydMode, selectedTheme.id]);

  useEffect(() => {
    const pairs = getDeckPairs(matchDeckIdx);
    setShuffledRights(
      shuffleArray(pairs.map((p) => ({ id: p.id, text: p.right })))
    );
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongFlash(null);
  }, [matchDeckIdx, gradeTier, selectedLanguageId, selectedTheme.id]);

  const resetMatchGame = () => {
    const pairs = getDeckPairs(matchDeckIdx);
    setShuffledRights(
      shuffleArray(pairs.map((p) => ({ id: p.id, text: p.right })))
    );
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongFlash(null);
  };

  const handleRightTap = (rightId: string) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      setSelectedLeft(null);
      handleJuicyAward(10);
    } else {
      setWrongFlash(rightId);
      handleWrongFeedback();
      window.setTimeout(() => setWrongFlash(null), 500);
      setSelectedLeft(null);
    }
  };

  /* --- Wheel State --- */
  const [wheelRotation, setWheelRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [landedSliceIdx, setLandedSliceIdx] = useState<number | null>(null);
  const [wheelAnswerIdx, setWheelAnswerIdx] = useState<number | null>(null);

  const handleSpinWheel = () => {
    if (isSpinning) return;
    playTapSfx(soundEnabled);
    setIsSpinning(true);
    setWheelAnswerIdx(null);
    const chosenIdx = Math.floor(Math.random() * WHEEL_SLICES.length);
    const sliceAngle = 360 / WHEEL_SLICES.length;
    const centerAngle = chosenIdx * sliceAngle + sliceAngle / 2;
    const extraSpins = 360 * 5;
    const targetMod = (360 - centerAngle + 360) % 360;
    const nextRotation = wheelRotation - (wheelRotation % 360) + extraSpins + targetMod;

    setWheelRotation(nextRotation);
    window.setTimeout(() => {
      setIsSpinning(false);
      setLandedSliceIdx(chosenIdx);
      playTickSfx(true, soundEnabled);
    }, 2400);
  };

  const handleWheelOption = (idx: number) => {
    const activeSlice = landedSliceIdx !== null ? adaptedWheelSlices[landedSliceIdx] : null;
    if (!activeSlice || wheelAnswerIdx !== null) return;
    setWheelAnswerIdx(idx);
    if (idx === activeSlice.correctIndex) {
      handleJuicyAward(activeSlice.xp);
    } else {
      handleWrongFeedback();
    }
  };

  /* --- Memory Cards State --- */
  const activeMemoryDecks: MemoryDeck[] = [
    {
      id: `mem-${selectedTheme.id}`,
      label: `${selectedTheme.shortLabel}: ${selectedTheme.title}`,
      pairs: [
        ...selectedTheme.matchPairs.slice(0, 5).map((p) => ({
          id: p.id,
          a: p.left,
          b: p.right,
        })),
        { id: `${selectedTheme.id}-bonus`, a: 'Tema Yıldızı', b: '+15 XP' },
      ],
    },
    ...MEMORY_DECKS,
  ];

  const [memoryDeckIdx, setMemoryDeckIdx] = useState(0);
  const [memoryCards, setMemoryCards] = useState<
    { uid: string; pairId: string; text: string }[]
  >([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [solvedPairIds, setSolvedPairIds] = useState<string[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryLocked, setMemoryLocked] = useState(false);

  const initMemoryDeck = (idx: number) => {
    const deck = activeMemoryDecks[idx] ?? activeMemoryDecks[0];
    const flat = deck.pairs.flatMap((p) => [
      { uid: `${p.id}-a`, pairId: p.id, text: p.a },
      { uid: `${p.id}-b`, pairId: p.id, text: p.b },
    ]);
    setMemoryCards(shuffleArray(flat));
    setFlippedIndices([]);
    setSolvedPairIds([]);
    setMemoryMoves(0);
    setMemoryLocked(false);
  };

  useEffect(() => {
    setMemoryDeckIdx(0);
    initMemoryDeck(0);
  }, [selectedTheme.id]);

  useEffect(() => {
    initMemoryDeck(memoryDeckIdx);
  }, [memoryDeckIdx]);

  const handleCardFlip = (idx: number) => {
    if (memoryLocked) return;
    if (flippedIndices.includes(idx)) return;
    const card = memoryCards[idx];
    if (solvedPairIds.includes(card.pairId)) return;

    playTapSfx(soundEnabled);
    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryMoves((m) => m + 1);
      const first = memoryCards[nextFlipped[0]];
      const second = memoryCards[nextFlipped[1]];

      if (first.pairId === second.pairId) {
        setSolvedPairIds((prev) => [...prev, first.pairId]);
        setFlippedIndices([]);
        handleJuicyAward(15);
      } else {
        setMemoryLocked(true);
        handleWrongFeedback();
        window.setTimeout(() => {
          setFlippedIndices([]);
          setMemoryLocked(false);
          onSwitchTeam();
        }, 850);
      }
    }
  };

  /* --- Word Order State --- */
  const activeWordChallenges: WordOrderChallenge[] = useMemo(() => {
    const langUnits = selectedLanguage
      ? LANGUAGE_UNITS_EXPANSION[selectedLanguage.id] ?? []
      : [];
    const expandedForSelected: WordOrderChallenge[] = selectedLanguage
      ? langUnits.map((u, idx) => ({
          id: `sel-${selectedLanguage.id}-u${idx}`,
          languageLabel: `${selectedLanguage.name} · Ünite ${idx + 1}`,
          speechLang: selectedLanguage.speechLang,
          turkishPrompt: u.wordOrderPrompt,
          correctWords: u.wordOrderWords,
        }))
      : [];
    return [
      ...expandedForSelected,
      ...WORD_ORDER_CHALLENGES.filter(
        (w) => !(selectedLanguage && w.languageLabel === selectedLanguage.name)
      ),
    ];
  }, [selectedLanguage]);

  const [wordIdx, setWordIdx] = useState(0);
  const [bankWords, setBankWords] = useState<{ id: number; text: string }[]>([]);
  const [pickedWords, setPickedWords] = useState<{ id: number; text: string }[]>([]);
  const [wordStatus, setWordStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const currentWordChallenge = activeWordChallenges[wordIdx] ?? activeWordChallenges[0];

  const initWordChallenge = (idx: number) => {
    const item = activeWordChallenges[idx] ?? activeWordChallenges[0];
    const mapped = item.correctWords.map((w, i) => ({ id: i, text: w }));
    setBankWords(shuffleArray(mapped));
    setPickedWords([]);
    setWordStatus('idle');
  };

  useEffect(() => {
    setWordIdx(0);
    initWordChallenge(0);
  }, [selectedLanguageId]);

  useEffect(() => {
    initWordChallenge(wordIdx);
  }, [wordIdx]);

  const handlePickWord = (wordObj: { id: number; text: string }) => {
    if (wordStatus === 'correct') return;
    playTapSfx(soundEnabled);
    setPickedWords((prev) => [...prev, wordObj]);
    setBankWords((prev) => prev.filter((w) => w.id !== wordObj.id));
    setWordStatus('idle');
  };

  const handleReturnWord = (wordObj: { id: number; text: string }) => {
    if (wordStatus === 'correct') return;
    playTapSfx(soundEnabled);
    setPickedWords((prev) => prev.filter((w) => w.id !== wordObj.id));
    setBankWords((prev) => [...prev, wordObj]);
    setWordStatus('idle');
  };

  const handleCheckSentence = () => {
    const built = pickedWords.map((w) => w.text).join(' ');
    const expected = currentWordChallenge.correctWords.join(' ');
    if (built === expected) {
      setWordStatus('correct');
      handleJuicyAward(25);
    } else {
      setWordStatus('wrong');
      handleWrongFeedback();
    }
  };

  const handleSpeakSentence = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      currentWordChallenge.correctWords.join(' ')
    );
    utter.lang = currentWordChallenge.speechLang;
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  const cardSurface = darkBoard
    ? 'bg-[#0D1411] border-[#2D3832] text-[#DFEAE3]'
    : 'bg-[#F6FBF8] border-[#BECAC2] text-[#141E19]';

  const currentMatchDeck = activeMatchDecks[matchDeckIdx] ?? activeMatchDecks[0];
  const currentMatchPairs = getDeckPairs(matchDeckIdx);

  const adaptedWheelSlices = WHEEL_SLICES.map((slice) => {
    if (slice.id === 'w2') {
      if (gradeTier === 'ilkokul') {
        return {
          ...slice,
          question: '8 × 5 + 4 = ? işleminin sonucu kaçtır?',
          options: ['44', '72', '36'],
          correctIndex: 0,
        };
      }
      if (gradeTier === 'lise' || gradeTier === 'yetiskin') {
        return {
          ...slice,
          question: '4x − 5 = 23 denkleminde x değeri kaçtır?',
          options: ['7', '6', '9'],
          correctIndex: 0,
        };
      }
    }
    if (slice.id === 'w1') {
      if (selectedLanguage) {
        if (gradeTier === 'ilkokul' && selectedLanguage.id === 'english') {
          return {
            ...slice,
            label: selectedLanguage.name,
            shortLabel: selectedLanguage.name,
            question: '"Good morning, my friend!" ne anlama gelir?',
            options: ['Günaydın, arkadaşım!', 'İyi geceler!', 'Kalem nerede?'],
            correctIndex: 0,
          };
        }
        return {
          ...slice,
          label: selectedLanguage.name,
          shortLabel: selectedLanguage.name,
          question: selectedLanguage.wheelQuestion,
          options: selectedLanguage.wheelOptions,
          correctIndex: selectedLanguage.wheelCorrectIndex,
        };
      }
      if (gradeTier === 'ilkokul') {
        return {
          ...slice,
          question: '"Good morning, my friend!" ne anlama gelir?',
          options: ['Günaydın, arkadaşım!', 'İyi geceler!', 'Kalem nerede?'],
          correctIndex: 0,
        };
      }
    }
    return slice;
  });

  const landedSlice = landedSliceIdx !== null ? adaptedWheelSlices[landedSliceIdx] : null;

  /* --- Shared Theme & Language Word Pool (Expanded across all 12 units) --- */
  const wordPool = useMemo(() => {
    const raw: { target: string; turkish: string }[] = [
      ...selectedTheme.matchPairs.map((p) => ({
        target: p.left,
        turkish: p.right,
      })),
    ];

    if (selectedLanguage) {
      selectedLanguage.matchPairs.forEach((p) => {
        raw.push({
          target: p.left.replace(/\s*\(.*?\)/g, '').trim(),
          turkish: p.right,
        });
      });
      const expanded = LANGUAGE_UNITS_EXPANSION[selectedLanguage.id] ?? [];
      expanded.forEach((u) => {
        u.pairs.forEach((p) => {
          raw.push({
            target: p.left.replace(/\s*\(.*?\)/g, '').trim(),
            turkish: p.right,
          });
        });
      });
    } else if (isCydMode) {
      ['english', 'spanish', 'german', 'french'].forEach((langKey) => {
        const expanded = LANGUAGE_UNITS_EXPANSION[langKey] ?? [];
        expanded.slice(0, 4).forEach((u) => {
          u.pairs.slice(0, 2).forEach((p) => {
            raw.push({
              target: p.left.replace(/\s*\(.*?\)/g, '').trim(),
              turkish: p.right,
            });
          });
        });
      });
    }

    const seen = new Set<string>();
    return raw.filter((item) => {
      const key = item.target.toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [selectedTheme.matchPairs, selectedLanguage, isCydMode]);

  /* --- Game 8: Kelime Tahmini (Hangman) --- */
  const guessableWords = wordPool.filter((w) =>
    /^[A-Za-zÇĞİÖŞÜçğıöşü\s’'-]{3,16}$/.test(w.target)
  );
  const effectiveGuessWords =
    guessableWords.length > 0
      ? guessableWords
      : [{ target: 'SCHOOL', turkish: 'Okul' }];

  const [hangmanIdx, setHangmanIdx] = useState(3);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const currentHangman =
    effectiveGuessWords[hangmanIdx % effectiveGuessWords.length];
  const hangmanWordUpper = currentHangman.target.toUpperCase();
  const hangmanUniqueLetters = Array.from(
    new Set(hangmanWordUpper.replace(/[^A-ZÇĞİÖŞÜ]/g, '').split(''))
  );
  const hangmanMistakes = guessedLetters.filter(
    (l) => !hangmanUniqueLetters.includes(l)
  ).length;
  const hangmanWon =
    hangmanUniqueLetters.length > 0 &&
    hangmanUniqueLetters.every((l) => guessedLetters.includes(l));
  const hangmanLost = hangmanMistakes >= 6;

  useEffect(() => {
    setHangmanIdx(3);
    setGuessedLetters([]);
  }, [selectedTheme.id, selectedLanguageId]);

  const handleGuessLetter = (letter: string) => {
    if (hangmanWon || hangmanLost || guessedLetters.includes(letter)) return;
    const next = [...guessedLetters, letter];
    setGuessedLetters(next);
    const isHit = hangmanUniqueLetters.includes(letter);
    const solvedNow = hangmanUniqueLetters.every((l) => next.includes(l));
    if (solvedNow) {
      handleJuicyAward(25);
    } else if (isHit) {
      playCorrectSfx(1, soundEnabled);
    } else {
      handleWrongFeedback();
    }
  };

  /* --- Game 15: Doğru mu Yanlış mı? (Mixes Vocab + Math/Chess/Language Trivia) --- */
  const [tfIdx, setTfIdx] = useState(0);
  const [tfFeedback, setTfFeedback] = useState<'idle' | 'right' | 'wrong'>('idle');
  const [tfStreak, setTfStreak] = useState(0);

  const tfUseTrivia = tfIdx % 2 === 1;
  const tfTriviaItem = MIXED_TRIVIA_TF[Math.floor(tfIdx / 2) % MIXED_TRIVIA_TF.length];
  const tfWordOffset = (tfIdx + 7) % wordPool.length;
  const tfItem = wordPool[tfWordOffset];
  const tfWordIsTrue = tfIdx % 4 === 0;
  const tfWrongCandidate = wordPool[(tfWordOffset + 3) % wordPool.length];
  const tfShownTurkish = tfWordIsTrue ? tfItem.turkish : tfWrongCandidate.turkish;
  const tfActualTrue = tfUseTrivia
    ? tfTriviaItem.isTrue
    : tfShownTurkish === tfItem.turkish;

  useEffect(() => {
    setTfIdx(0);
    setTfFeedback('idle');
    setTfStreak(0);
  }, [selectedTheme.id, selectedLanguageId]);

  const handleAnswerTf = (userSaysTrue: boolean) => {
    if (tfFeedback !== 'idle') return;
    if (userSaysTrue === tfActualTrue) {
      setTfFeedback('right');
      setTfStreak((s) => s + 1);
      handleJuicyAward(15);
    } else {
      setTfFeedback('wrong');
      setTfStreak(0);
      handleWrongFeedback();
    }
  };

  /* --- Game 16: 30 Sn Hızlı Tur --- */
  const [blitzActive, setBlitzActive] = useState(false);
  const [blitzSeconds, setBlitzSeconds] = useState(30);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzQIdx, setBlitzQIdx] = useState(11);

  useEffect(() => {
    if (!blitzActive) return;
    const id = window.setInterval(() => {
      setBlitzSeconds((prev) => {
        if (prev <= 1) {
          setBlitzActive(false);
          playFanfareSfx(soundEnabled);
          return 0;
        }
        playTickSfx(prev <= 6, soundEnabled);
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [blitzActive, soundEnabled]);

  const blitzCurrent = wordPool[blitzQIdx % wordPool.length];
  const uniqueBlitzOptions = useMemo(() => {
    const raw = shuffleArray([
      blitzCurrent.turkish,
      wordPool[(blitzQIdx + 1) % wordPool.length].turkish,
      wordPool[(blitzQIdx + 2) % wordPool.length].turkish,
      wordPool[(blitzQIdx + 3) % wordPool.length].turkish,
    ]);
    return Array.from(new Set(raw));
  }, [blitzCurrent.turkish, blitzQIdx, wordPool]);

  const startBlitz = () => {
    playTapSfx(soundEnabled);
    setBlitzSeconds(30);
    setBlitzScore(0);
    setBlitzQIdx((prev) => (prev + 5) % wordPool.length);
    setBlitzActive(true);
  };

  const handleBlitzPick = (choice: string) => {
    if (!blitzActive) return;
    if (choice === blitzCurrent.turkish) {
      setBlitzScore((s) => s + 1);
      handleJuicyAward(10);
    } else {
      handleWrongFeedback();
    }
    setBlitzQIdx((i) => i + 1);
  };

  /* --- Game 20: Anlat Bakalım (Tabu) --- */
  const [tabooIdx, setTabooIdx] = useState(17);
  const [tabooHidden, setTabooHidden] = useState(false);
  const tabooItem = wordPool[tabooIdx % wordPool.length];

  const getCategoryIcon = (cat: GameCategoryId) => {
    if (cat === 'vocab') return <Brain className="w-4 h-4 text-[#00875A]" />;
    if (cat === 'spelling') return <PencilLine className="w-4 h-4 text-[#3F4DE8]" />;
    if (cat === 'speed') return <Zap className="w-4 h-4 text-[#E64827]" />;
    return <Gamepad2 className="w-4 h-4 text-[#0D9488]" />;
  };

  return (
    <div className="relative z-10 space-y-6">
      {/* Celebratory Confetti Overlay */}
      {showConfetti && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden z-30"
        >
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={`${xpBurst?.id ?? 'c'}-${piece.id}`}
              style={{
                left: piece.left,
                backgroundColor: piece.color,
                animationDelay: piece.delay,
              }}
              className="absolute top-2 w-3 h-3 rounded-sm animate-bounce opacity-90"
            />
          ))}
        </div>
      )}

      {/* Top 25-Game Arcade Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {!showCatalog ? (
            <>
              <button
                type="button"
                onClick={() => {
                  playTapSfx(soundEnabled);
                  setShowCatalog(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#3F4DE8] hover:bg-[#313FD4] text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Tüm 25 Oyun</span>
              </button>
              <button
                type="button"
                onClick={handlePrevGame}
                aria-label="Önceki Oyun"
                className={`p-2.5 rounded-xl border cursor-pointer ${cardSurface}`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="px-2">
                <div className="text-xs font-mono font-bold text-[#00875A] tabular-nums">
                  Oyun {currentCatalogItem.number} / 25 · {currentCatalogItem.categoryLabel}
                </div>
                <div className="font-display text-lg sm:text-xl font-bold leading-tight">
                  {currentCatalogItem.title}
                </div>
              </div>
              <button
                type="button"
                onClick={handleNextGame}
                aria-label="Sonraki Oyun"
                className={`p-2.5 rounded-xl border cursor-pointer ${cardSurface}`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div
              role="tablist"
              aria-label="Oyun kategorileri"
              className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border ${
                darkBoard ? 'bg-[#0D1411] border-[#2D3832]' : 'bg-[#EFF6F1] border-[#BECAC2]'
              }`}
            >
              {GAME_CATEGORIES.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playTapSfx(soundEnabled);
                      setCategoryFilter(cat.id);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#3F4DE8] text-white'
                        : darkBoard
                        ? 'text-[#BCCAC0] hover:text-white'
                        : 'text-[#404B44] hover:text-[#141E19]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold">
          {comboStreak >= 2 && (
            <span className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm font-bold text-[#E64827] tabular-nums">
              <Flame className="w-4 h-4" />
              <span>{comboStreak}× Kombo</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? 'Ses efektlerini kapat' : 'Ses efektlerini aç'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-current/25 cursor-pointer text-xs"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#00875A]" /> : <VolumeX className="w-4 h-4 opacity-60" />}
            <span>{soundEnabled ? 'Ses Açık' : 'Sessiz'}</span>
          </button>
          <button
            type="button"
            onClick={handleLaunchRandom}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-current/25 cursor-pointer hover:border-[#3F4DE8]"
          >
            <Shuffle className="w-4 h-4" />
            <span>Rastgele Oyun</span>
          </button>
          <span className="text-xs opacity-75 hidden sm:inline">{gradeLabel}</span>
          <button
            type="button"
            onClick={() => {
              playTapSfx(soundEnabled);
              onSwitchTeam();
            }}
            className={`px-3.5 py-2 rounded-xl text-white cursor-pointer transition-colors ${
              activeTeam === 'A'
                ? 'bg-[#00875A] hover:bg-[#006B47]'
                : 'bg-[#E64827] hover:bg-[#C6381A]'
            }`}
          >
            {activeTeam === 'A' ? 'Grup A (Değiştir)' : 'Grup B (Değiştir)'}
          </button>
        </div>
      </div>

      {/* Live Juicy XP Burst Feedback Banner */}
      {xpBurst && (
        <div
          key={xpBurst.id}
          className="rounded-xl bg-[#00875A] text-white px-4 py-2.5 flex items-center justify-between gap-3 transition-transform duration-150"
        >
          <div className="flex items-center gap-2 font-display text-base sm:text-lg font-bold">
            <Sparkles className="w-5 h-5" />
            <span>
              Harika! Grup {xpBurst.team} +{xpBurst.amount} XP kazandı!
            </span>
          </div>
          {xpBurst.streak >= 3 && (
            <span className="font-mono text-xs sm:text-sm font-bold tabular-nums">
              {xpBurst.streak}× Seri Bonusu (+5 XP dahil)
            </span>
          )}
        </div>
      )}

      {/* 25-Game Arcade Catalog Grid */}
      {showCatalog ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
          {filteredCatalog.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLaunchGame(item.id)}
              className={`group rounded-2xl border p-4 text-left transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer flex flex-col justify-between gap-3 ${
                darkBoard
                  ? 'bg-[#0D1411] border-[#2D3832] hover:border-[#49E8A8]'
                  : 'bg-[#F6FBF8] border-[#BECAC2] hover:border-[#00875A]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono font-bold tabular-nums opacity-80">
                  <span className="inline-flex items-center gap-1.5">
                    {getCategoryIcon(item.category)}
                    <span>{item.number} · {item.categoryLabel}</span>
                  </span>
                  <span className="text-[#00875A]">{item.xpLabel}</span>
                </div>
                <div className="font-display text-lg font-bold leading-snug group-hover:text-[#00875A] transition-colors">
                  {item.title}
                </div>
                <p className="text-xs opacity-75 leading-relaxed">{item.shortDesc}</p>
              </div>
              <div className="text-xs font-semibold text-[#3F4DE8] group-hover:translate-x-0.5 transition-transform">
                Oyunu Başlat →
              </div>
            </button>
          ))}
        </div>
      ) : !CORE_GAME_IDS.includes(gameKind) ? (
        <SmartBoardExtraGames
          gameKind={gameKind}
          darkBoard={darkBoard}
          activeTeam={activeTeam}
          cardSurface={cardSurface}
          selectedTheme={selectedTheme}
          speechLang={selectedLanguage?.speechLang ?? 'en-GB'}
          wordPool={wordPool}
          soundEnabled={soundEnabled}
          onAwardActiveTeam={handleJuicyAward}
          onWrongMove={handleWrongFeedback}
          onSwitchTeam={onSwitchTeam}
        />
      ) : (
        <>
          {/* GAME 1: KELİME EŞLEŞTİRME */}
          {gameKind === 'match' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {activeMatchDecks.map((deck, idx) => (
                    <button
                      key={deck.id}
                      type="button"
                      onClick={() => {
                        playTapSfx(soundEnabled);
                        setMatchDeckIdx(idx);
                      }}
                      className={`px-3.5 py-2 text-sm font-semibold rounded-xl cursor-pointer ${
                        matchDeckIdx === idx
                          ? 'bg-[#00875A] text-white'
                          : darkBoard
                          ? 'bg-[#19221D] text-[#BCCAC0]'
                          : 'bg-[#EFF6F1] text-[#141E19]'
                      }`}
                    >
                      {deck.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold tabular-nums">
                    {matchedIds.length} / {currentMatchPairs.length} Eşleşme
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playTapSfx(soundEnabled);
                      resetMatchGame();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-current/20 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Karıştır</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-3">
                  {currentMatchPairs.map((p) => {
                    const isMatched = matchedIds.includes(p.id);
                    const isSelected = selectedLeft === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => {
                          playTapSfx(soundEnabled);
                          setSelectedLeft(p.id);
                        }}
                        className={`w-full py-4 px-5 rounded-xl border text-left font-display text-lg sm:text-xl font-bold transition-transform active:scale-[0.98] cursor-pointer flex items-center justify-between ${
                          isMatched
                            ? 'bg-[#00875A] text-white border-[#00875A] opacity-85'
                            : isSelected
                            ? 'bg-[#3F4DE8] text-white border-[#3F4DE8] scale-[1.01]'
                            : cardSurface
                        }`}
                      >
                        <span>{p.left}</span>
                        {isMatched && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3">
                  {shuffledRights.map((r) => {
                    const isMatched = matchedIds.includes(r.id);
                    const isWrong = wrongFlash === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handleRightTap(r.id)}
                        className={`w-full py-4 px-5 rounded-xl border text-left font-display text-lg sm:text-xl font-bold transition-transform active:scale-[0.98] cursor-pointer flex items-center justify-between ${
                          isMatched
                            ? 'bg-[#00875A] text-white border-[#00875A] opacity-85'
                            : isWrong
                            ? 'bg-[#E64827] text-white border-[#E64827]'
                            : cardSurface
                        }`}
                      >
                        <span>{r.text}</span>
                        {isMatched && <span className="text-xs font-mono">+10 XP</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {matchedIds.length === currentMatchPairs.length && (
                <div className="p-4 rounded-xl bg-[#00875A] text-white font-semibold flex items-center justify-between gap-3">
                  <span>{currentMatchDeck.label} eşleşmeleri tamamlandı! Yeni deste seçebilir veya tekrar karıştırabilirsiniz.</span>
                  <button
                    type="button"
                    onClick={resetMatchGame}
                    className="px-4 py-2 bg-white text-[#00875A] rounded-lg text-sm font-bold cursor-pointer shrink-0"
                  >
                    Yeni Tur
                  </button>
                </div>
              )}
            </div>
          )}

          {/* GAME 14: ŞANS ÇARKI */}
          {gameKind === 'wheel' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
              <div className="xl:col-span-6 flex flex-col items-center justify-center gap-5">
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute -top-2 z-20 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[24px] border-t-[#141E19] drop-shadow"
                  />

                  <svg
                    viewBox="0 0 240 240"
                    className="w-full h-full rounded-full border-4 border-[#141E19] transition-transform duration-[2400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: `rotate(${wheelRotation}deg)` }}
                  >
                    {adaptedWheelSlices.map((slice, i) => {
                      const count = WHEEL_SLICES.length;
                      const angle = 360 / count;
                      const startDeg = i * angle - 90;
                      const endDeg = startDeg + angle;
                      const startRad = (startDeg * Math.PI) / 180;
                      const endRad = (endDeg * Math.PI) / 180;
                      const x1 = 120 + 120 * Math.cos(startRad);
                      const y1 = 120 + 120 * Math.sin(startRad);
                      const x2 = 120 + 120 * Math.cos(endRad);
                      const y2 = 120 + 120 * Math.sin(endRad);
                      const midRad = (((startDeg + endDeg) / 2) * Math.PI) / 180;
                      const tx = 120 + 76 * Math.cos(midRad);
                      const ty = 120 + 76 * Math.sin(midRad);
                      const textRotate = (startDeg + endDeg) / 2;

                      return (
                        <g key={slice.id}>
                          <path
                            d={`M 120 120 L ${x1.toFixed(2)} ${y1.toFixed(2)} A 120 120 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`}
                            fill={slice.color}
                            stroke="#FFFFFF"
                            strokeWidth="1.5"
                          />
                          <text
                            x={tx}
                            y={ty}
                            fill={slice.color === '#FFB800' ? '#141E19' : '#FFFFFF'}
                            fontSize="10"
                            fontWeight="700"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            transform={`rotate(${textRotate}, ${tx}, ${ty})`}
                          >
                            {slice.shortLabel}
                          </text>
                        </g>
                      );
                    })}
                    <circle cx="120" cy="120" r="18" fill="#FFFFFF" stroke="#141E19" strokeWidth="3" />
                  </svg>
                </div>

                <button
                  type="button"
                  onClick={handleSpinWheel}
                  disabled={isSpinning}
                  className="inline-flex items-center gap-2 px-7 py-4 text-base font-bold text-white bg-[#00875A] hover:bg-[#006B47] active:scale-95 disabled:opacity-50 rounded-xl cursor-pointer transition-transform"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>{isSpinning ? 'Çark Dönüyor...' : 'Çarkı Çevir'}</span>
                </button>
              </div>

              <div className="xl:col-span-6">
                {landedSlice ? (
                  <div className={`rounded-2xl border p-6 space-y-4 ${cardSurface}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xl font-bold">{landedSlice.label}</span>
                      <span className="font-mono text-sm font-bold text-[#00875A] tabular-nums">
                        +{landedSlice.xp} XP ({activeTeam === 'A' ? 'Grup A' : 'Grup B'})
                      </span>
                    </div>

                    <p className="font-display text-xl sm:text-2xl font-bold leading-snug">
                      {landedSlice.question}
                    </p>

                    <div className="space-y-2.5">
                      {landedSlice.options.map((opt, idx) => {
                        const selected = wheelAnswerIdx === idx;
                        const isCorrect = idx === landedSlice.correctIndex;
                        const answered = wheelAnswerIdx !== null;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleWheelOption(idx)}
                            className={`w-full text-left px-4 py-3.5 rounded-xl border text-base font-semibold cursor-pointer transition-colors ${
                              answered && isCorrect
                                ? 'bg-[#00875A] text-white border-[#00875A]'
                                : answered && selected && !isCorrect
                                ? 'bg-[#E64827] text-white border-[#E64827]'
                                : darkBoard
                                ? 'bg-[#19221D] border-[#2D3832] text-white'
                                : 'bg-white border-[#BECAC2] text-[#141E19]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className={`rounded-2xl border p-8 text-center space-y-2 ${cardSurface}`}>
                    <div className="font-display text-2xl font-bold">Sınıf Şans Çarkı Hazır</div>
                    <p className="text-sm opacity-80">
                      Aktif grubu seçip çarkı çevirin; gelen kategorideki soruyu doğru yanıtlayan grup dilimdeki XP ödülünü kazanır.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* GAME 2: HAFIZA KARTLARI */}
          {gameKind === 'memory' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {activeMemoryDecks.map((deck, idx) => (
                    <button
                      key={deck.id}
                      type="button"
                      onClick={() => {
                        playTapSfx(soundEnabled);
                        setMemoryDeckIdx(idx);
                      }}
                      className={`px-3.5 py-2 text-sm font-semibold rounded-xl cursor-pointer ${
                        memoryDeckIdx === idx
                          ? 'bg-[#00875A] text-white'
                          : darkBoard
                          ? 'bg-[#19221D] text-[#BCCAC0]'
                          : 'bg-[#EFF6F1] text-[#141E19]'
                      }`}
                    >
                      {deck.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm font-mono font-bold tabular-nums">
                  <span>Çift: {solvedPairIds.length} / 6</span>
                  <span>Hamle: {memoryMoves}</span>
                  <button
                    type="button"
                    onClick={() => {
                      playTapSfx(soundEnabled);
                      initMemoryDeck(memoryDeckIdx);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-sans font-semibold rounded-xl border border-current/20 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Yenile</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
                {memoryCards.map((card, idx) => {
                  const isSolved = solvedPairIds.includes(card.pairId);
                  const isFaceUp = isSolved || flippedIndices.includes(idx);

                  return (
                    <button
                      key={card.uid}
                      type="button"
                      onClick={() => handleCardFlip(idx)}
                      className={`min-h-[88px] sm:min-h-[104px] p-3 rounded-2xl border font-display text-base sm:text-lg font-bold transition-transform duration-150 active:scale-95 cursor-pointer flex items-center justify-center text-center ${
                        isSolved
                          ? 'bg-[#00875A] text-white border-[#00875A]'
                          : isFaceUp
                          ? 'bg-[#3F4DE8] text-white border-[#3F4DE8] scale-[1.02]'
                          : darkBoard
                          ? 'bg-[#19221D] border-[#2D3832] text-[#49E8A8] hover:border-[#49E8A8]'
                          : 'bg-[#EFF6F1] border-[#BECAC2] text-[#00875A] hover:border-[#00875A]'
                      }`}
                    >
                      {isFaceUp ? card.text : `#${idx + 1}`}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* GAME 7: CÜMLE KUR */}
          {gameKind === 'wordOrder' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {activeWordChallenges.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setWordIdx(idx)}
                      className={`px-3.5 py-2 text-sm font-semibold rounded-xl cursor-pointer ${
                        wordIdx === idx
                          ? 'bg-[#00875A] text-white'
                          : darkBoard
                          ? 'bg-[#19221D] text-[#BCCAC0]'
                          : 'bg-[#EFF6F1] text-[#141E19]'
                      }`}
                    >
                      {item.languageLabel}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleSpeakSentence}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#3F4DE8] hover:bg-[#313FD4] rounded-xl cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Doğru Okunuşu Dinlet</span>
                </button>
              </div>

              <div className={`rounded-2xl border p-5 sm:p-6 ${cardSurface}`}>
                <div className="text-xs font-semibold text-[#00875A] mb-1">
                  Türkçe Anlamı ({currentWordChallenge.languageLabel} olarak kurun)
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold">
                  “{currentWordChallenge.turkishPrompt}”
                </div>
              </div>

              <div
                className={`min-h-[84px] rounded-2xl border-2 border-dashed p-4 flex flex-wrap items-center gap-2.5 ${
                  wordStatus === 'correct'
                    ? 'border-[#00875A] bg-[#00875A]/10'
                    : wordStatus === 'wrong'
                    ? 'border-[#E64827] bg-[#E64827]/10'
                    : 'border-current/25'
                }`}
              >
                {pickedWords.length === 0 ? (
                  <span className="text-sm opacity-60">
                    Aşağıdaki kelime bloklarına sırayla dokunun...
                  </span>
                ) : (
                  pickedWords.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => handleReturnWord(w)}
                      className="px-4 py-2.5 rounded-xl bg-[#3F4DE8] text-white font-display text-lg font-bold cursor-pointer active:scale-95 transition-transform"
                    >
                      {w.text}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {bankWords.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => handlePickWord(w)}
                    className={`px-4 py-3 rounded-xl border font-display text-lg font-bold cursor-pointer active:scale-95 transition-transform ${cardSurface}`}
                  >
                    {w.text}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCheckSentence}
                  disabled={pickedWords.length === 0 || wordStatus === 'correct'}
                  className="px-6 py-3 text-base font-semibold text-white bg-[#00875A] hover:bg-[#006B47] disabled:opacity-40 rounded-xl cursor-pointer"
                >
                  Cümleyi Kontrol Et (+25 XP)
                </button>
                <button
                  type="button"
                  onClick={() => initWordChallenge(wordIdx)}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Temizle</span>
                </button>

                {wordStatus === 'correct' && (
                  <span className="text-sm font-bold text-[#00875A]">
                    Harika! Doğru cümle (+25 XP {activeTeam === 'A' ? 'Grup A' : 'Grup B'}’ya eklendi)
                  </span>
                )}
                {wordStatus === 'wrong' && (
                  <span className="text-sm font-bold text-[#E64827]">
                    Sıralamada küçük bir hata var, kelimelere tıklayıp düzenleyebilirsiniz.
                  </span>
                )}
              </div>
            </div>
          )}

          {/* GAME 8: KELİME TAHMİNİ (HANGMAN WITH SVG DRAWING) */}
          {gameKind === 'hangman' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#00875A]">
                    {selectedTheme.shortLabel}: {selectedTheme.title} · Harf Tahmin Oyunu
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold mt-1">
                    Türkçe İpucu: “{currentHangman.turkish}”
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-current/20 font-mono text-sm font-bold tabular-nums">
                    <span>Kalan Hak:</span>
                    <span className={hangmanMistakes >= 4 ? 'text-[#E64827]' : 'text-[#00875A]'}>
                      {6 - hangmanMistakes} / 6
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playTapSfx(soundEnabled);
                      setHangmanIdx((i) => i + 1);
                      setGuessedLetters([]);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-[#3F4DE8] text-white cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Yeni Kelime</span>
                  </button>
                </div>
              </div>

              <div className={`rounded-2xl border p-6 sm:p-8 flex flex-col md:flex-row items-center justify-center gap-6 ${cardSurface}`}>
                {/* Visual Hangman SVG */}
                <svg
                  viewBox="0 0 140 150"
                  className="w-32 h-36 shrink-0 text-current"
                  aria-label={`Adam asmaca durumu: ${hangmanMistakes} hata`}
                >
                  <line x1="16" y1="138" x2="108" y2="138" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <line x1="36" y1="138" x2="36" y2="18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <line x1="36" y1="18" x2="94" y2="18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  <line x1="94" y1="18" x2="94" y2="34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  {hangmanMistakes >= 1 && (
                    <circle cx="94" cy="48" r="14" fill="none" stroke="#E64827" strokeWidth="3.5" />
                  )}
                  {hangmanMistakes >= 2 && (
                    <line x1="94" y1="62" x2="94" y2="98" stroke="#E64827" strokeWidth="3.5" strokeLinecap="round" />
                  )}
                  {hangmanMistakes >= 3 && (
                    <line x1="94" y1="72" x2="74" y2="88" stroke="#E64827" strokeWidth="3.5" strokeLinecap="round" />
                  )}
                  {hangmanMistakes >= 4 && (
                    <line x1="94" y1="72" x2="114" y2="88" stroke="#E64827" strokeWidth="3.5" strokeLinecap="round" />
                  )}
                  {hangmanMistakes >= 5 && (
                    <line x1="94" y1="98" x2="78" y2="124" stroke="#E64827" strokeWidth="3.5" strokeLinecap="round" />
                  )}
                  {hangmanMistakes >= 6 && (
                    <line x1="94" y1="98" x2="110" y2="124" stroke="#E64827" strokeWidth="3.5" strokeLinecap="round" />
                  )}
                </svg>

                <div className="flex-1 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    {hangmanWordUpper.split('').map((ch, idx) => {
                      if (ch === ' ' || ch === '’' || ch === '\'' || ch === '-') {
                        return <span key={idx} className="w-5 text-2xl font-bold">{ch}</span>;
                      }
                      const visible = guessedLetters.includes(ch) || hangmanLost;
                      return (
                        <span
                          key={idx}
                          className={`w-11 h-14 sm:w-14 sm:h-16 rounded-xl border-2 flex items-center justify-center font-mono text-2xl sm:text-3xl font-bold ${
                            visible
                              ? hangmanLost && !guessedLetters.includes(ch)
                                ? 'border-[#E64827] text-[#E64827]'
                                : 'border-[#00875A] text-[#00875A]'
                              : 'border-current/25'
                          }`}
                        >
                          {visible ? ch : ''}
                        </span>
                      );
                    })}
                  </div>

                  {(hangmanWon || hangmanLost) && (
                    <div className="mt-5 font-display text-xl font-bold">
                      {hangmanWon ? (
                        <span className="text-[#00875A]">
                          Tebrikler! Doğru kelime: {currentHangman.target} (+25 XP)
                        </span>
                      ) : (
                        <span className="text-[#E64827]">
                          Hak doldu! Doğru kelime: {currentHangman.target}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {'ABCDEFGHIJKLMNOPQRSTUVWXYZÇĞİÖŞÜ'.split('').map((letter) => {
                  const used = guessedLetters.includes(letter);
                  const hit = used && hangmanUniqueLetters.includes(letter);
                  return (
                    <button
                      key={letter}
                      type="button"
                      disabled={used || hangmanWon || hangmanLost}
                      onClick={() => handleGuessLetter(letter)}
                      className={`w-11 h-12 sm:w-12 sm:h-12 rounded-xl border font-mono text-lg font-bold cursor-pointer transition-transform active:scale-90 disabled:opacity-45 ${
                        hit
                          ? 'bg-[#00875A] text-white border-[#00875A]'
                          : used
                          ? 'bg-[#E64827]/20 text-[#E64827] border-[#E64827]'
                          : cardSurface
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* GAME 15: DOĞRU / YANLIŞ */}
          {gameKind === 'trueFalse' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#00875A] font-mono tabular-nums">
                  Hızlı Sınıf Zili · Seri: {tfStreak}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playTapSfx(soundEnabled);
                    setTfIdx((i) => i + 1);
                    setTfFeedback('idle');
                    onSwitchTeam();
                  }}
                  className="px-4 py-2 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
                >
                  Sonraki Soru & Sıra Değiştir
                </button>
              </div>

              <div className={`rounded-2xl border p-8 sm:p-10 text-center space-y-3 ${cardSurface}`}>
                <div className="text-xs font-semibold uppercase tracking-wide opacity-70">
                  {tfUseTrivia
                    ? `Genel Bilgi · ${tfTriviaItem.topic}`
                    : 'Bu kelime eşleştirmesi doğru mu?'}
                </div>
                <div className="font-display text-2xl sm:text-4xl font-bold leading-snug">
                  {tfUseTrivia
                    ? tfTriviaItem.statement
                    : `“${tfItem.target}” = “${tfShownTurkish}”`}
                </div>
                {tfFeedback !== 'idle' && (
                  <div className="pt-2 font-display text-lg font-bold">
                    {tfFeedback === 'right' ? (
                      <span className="text-[#00875A]">
                        Doğru! (+15 XP){tfUseTrivia ? ` — ${tfTriviaItem.explanation}` : ''}
                      </span>
                    ) : (
                      <span className="text-[#E64827]">
                        {tfUseTrivia
                          ? `Yanlış! ${tfTriviaItem.explanation}`
                          : `Yanlış! Doğrusu: “${tfItem.target}” = “${tfItem.turkish}”`}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleAnswerTf(true)}
                  disabled={tfFeedback !== 'idle'}
                  className="py-6 px-6 rounded-2xl bg-[#00875A] hover:bg-[#006B47] active:scale-95 disabled:opacity-50 text-white font-display text-2xl sm:text-3xl font-bold cursor-pointer transition-transform"
                >
                  DOĞRU ✓
                </button>
                <button
                  type="button"
                  onClick={() => handleAnswerTf(false)}
                  disabled={tfFeedback !== 'idle'}
                  className="py-6 px-6 rounded-2xl bg-[#E64827] hover:bg-[#C6381A] active:scale-95 disabled:opacity-50 text-white font-display text-2xl sm:text-3xl font-bold cursor-pointer transition-transform"
                >
                  YANLIŞ ✗
                </button>
              </div>
            </div>
          )}

          {/* GAME 16: 30 SN HIZLI TUR */}
          {gameKind === 'speedQuiz' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <span
                    className={`px-4 py-2 rounded-xl text-white font-mono text-xl font-bold tabular-nums ${
                      blitzActive && blitzSeconds <= 6 ? 'bg-[#E64827]' : 'bg-[#141E19]'
                    }`}
                  >
                    {blitzSeconds} sn
                  </span>
                  <span className="font-display text-lg font-bold text-[#00875A] tabular-nums">
                    Tur Doğrusu: {blitzScore}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={startBlitz}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#3F4DE8] hover:bg-[#313FD4] rounded-xl cursor-pointer"
                >
                  {blitzActive ? 'Süreyi Sıfırla' : '30 Sn Turu Başlat'}
                </button>
              </div>

              <div className={`rounded-2xl border p-8 text-center space-y-2 ${cardSurface}`}>
                <div className="text-xs font-semibold text-[#00875A]">
                  {selectedTheme.shortLabel}: {selectedTheme.title}
                </div>
                <div className="font-display text-3xl sm:text-4xl font-bold">
                  {blitzCurrent.target}
                </div>
                <p className="text-sm opacity-75">
                  {blitzActive
                    ? 'Doğru Türkçe karşılığa hızlıca dokunun!'
                    : blitzSeconds === 0
                    ? `Süre doldu! ${blitzScore} doğru (+${blitzScore * 10} XP)`
                    : 'Turu başlatıp 30 saniyede en çok kelimeyi bilin.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {uniqueBlitzOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={!blitzActive}
                    onClick={() => handleBlitzPick(opt)}
                    className={`min-h-[68px] p-4 rounded-xl border font-display text-xl font-bold cursor-pointer active:scale-95 transition-transform disabled:opacity-45 hover:border-[#00875A] ${cardSurface}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* GAME 20: ANLAT BAKALIM (TABU) */}
          {gameKind === 'taboo' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#3F4DE8]">
                  Tahtadaki öğrenci kelimeyi ekibine anlatır!
                </span>
                <button
                  type="button"
                  onClick={() => setTabooHidden((h) => !h)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
                >
                  {tabooHidden ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  <span>{tabooHidden ? 'Kelimeyi Göster' : 'Sınıftan Gizle'}</span>
                </button>
              </div>

              <div className={`rounded-2xl border p-8 text-center space-y-4 ${cardSurface}`}>
                <div className="text-xs font-semibold uppercase tracking-wide opacity-70">
                  Anlatılacak Kelime ({selectedTheme.shortLabel})
                </div>

                {tabooHidden ? (
                  <div className="font-display text-2xl sm:text-3xl font-bold opacity-60 py-4">
                    Kelime gizli — yalnızca anlatan öğrenci bakarken açın
                  </div>
                ) : (
                  <>
                    <div className="font-display text-4xl sm:text-5xl font-bold text-[#00875A]">
                      {tabooItem.target}
                    </div>
                    <div className="text-lg font-medium opacity-85">
                      ({tabooItem.turkish})
                    </div>
                    <div className="pt-2 text-xs font-semibold text-[#E64827]">
                      Yasak İpucu: Türkçe anlamını veya aynı kökten kelimeyi doğrudan söylemeyin!
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleJuicyAward(20);
                    setTabooIdx((i) => i + 1);
                  }}
                  className="px-6 py-4 rounded-xl bg-[#00875A] hover:bg-[#006B47] active:scale-95 transition-transform text-white font-display text-lg font-bold cursor-pointer"
                >
                  Bildiler! (+20 XP & Sonraki)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTapSfx(soundEnabled);
                    setTabooIdx((i) => i + 1);
                    onSwitchTeam();
                  }}
                  className="px-6 py-4 rounded-xl border border-current/25 font-display text-lg font-bold cursor-pointer"
                >
                  Pas / Sıra Diğer Grupta
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
