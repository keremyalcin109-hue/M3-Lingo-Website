import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Eraser,
  Eye,
  EyeOff,
  Gamepad2,
  Languages,
  Layers,
  Maximize2,
  Minimize2,
  MonitorPlay,
  Moon,
  Pause,
  PenTool,
  Play,
  Plus,
  RotateCcw,
  Sun,
  Undo2,
  Volume2,
  X,
} from 'lucide-react';
import {
  CHESS_PUZZLES,
  ChessPieceData,
  MascotMoodId,
  MascotShapeId,
  MascotThemeOption,
} from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';
import { SmartBoardGames } from './SmartBoardGames';
import {
  GRADE_GROUPS,
  SMART_BOARD_LANGUAGES,
  SMART_BOARD_MATH_BY_TIER,
  getTierForGrade,
} from '../data/smartBoardGrades';
import { getTextbookThemesForSelection } from '../data/textbookThemes';

type BoardActivityTab = 'games' | 'language' | 'math' | 'chess' | 'blank';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

const PEN_COLORS = [
  { id: 'tangerine', label: 'Mercan', hex: '#E64827' },
  { id: 'cobalt', label: 'Kobalt', hex: '#3F4DE8' },
  { id: 'emerald', label: 'Nane', hex: '#00875A' },
  { id: 'gold', label: 'Altın', hex: '#FFB800' },
];

interface StrokeSegment {
  color: string;
  width: number;
  points: { x: number; y: number }[];
}

interface SmartBoardModeProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
}

export function SmartBoardMode({
  isOpen,
  onOpen,
  onClose,
  mascotShape,
  mascotTheme,
}: SmartBoardModeProps) {
  const [darkBoard, setDarkBoard] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [programMode, setProgramMode] = useState<'standard' | 'cyd' | null>(null);
  const [selectedLanguageId, setSelectedLanguageId] = useState<string | null>(null);
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
  const [selectedPurpose, setSelectedPurpose] = useState<'learn' | 'games' | null>(null);
  const [activityTab, setActivityTab] = useState<BoardActivityTab>('games');

  // Language board state
  const [langIdx, setLangIdx] = useState(0);
  const [langRevealRule, setLangRevealRule] = useState(false);
  const [langRevealAnswer, setLangRevealAnswer] = useState(false);

  // Math board state
  const [mathIdx, setMathIdx] = useState(0);
  const [revealedStepCount, setRevealedStepCount] = useState(0);
  const [mathSelectedChoice, setMathSelectedChoice] = useState<string | null>(null);

  // Chess board state
  const [chessIdx, setChessIdx] = useState(0);
  const [chessFreeMove, setChessFreeMove] = useState(false);
  const [boardState, setBoardState] = useState<Record<string, ChessPieceData>>(
    () => ({ ...CHESS_PUZZLES[0].board })
  );
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [chessSolved, setChessSolved] = useState(false);

  // Timer state (seconds)
  const [timerSeconds, setTimerSeconds] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);

  // Team scores & active turn
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [teamA, setTeamA] = useState(0);
  const [teamB, setTeamB] = useState(0);
  const [celebratingMascot, setCelebratingMascot] = useState(false);

  // Annotation canvas state
  const [drawEnabled, setDrawEnabled] = useState(false);
  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex);
  const [penWidth, setPenWidth] = useState<3 | 6>(3);
  const [strokes, setStrokes] = useState<StrokeSegment[]>([]);
  const activeStrokeRef = useRef<StrokeSegment | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);

  // Reset puzzle board when puzzle changes
  useEffect(() => {
    setBoardState({ ...CHESS_PUZZLES[chessIdx].board });
    setSelectedSq(null);
    setChessSolved(false);
  }, [chessIdx]);

  // Countdown timer effect
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Esc key closes overlay
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setSelectedGrade(null);
        setProgramMode(null);
        setSelectedLanguageId(null);
        setSelectedThemeId(null);
        setSelectedPurpose(null);
        setStrokes([]);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Sync fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Redraw strokes on resize, onboarding completion, or stroke update
  useEffect(() => {
    if (
      !isOpen ||
      !selectedGrade ||
      !programMode ||
      !selectedLanguageId ||
      !selectedThemeId ||
      !selectedPurpose
    ) {
      return;
    }
    const canvas = canvasRef.current;
    const wrapper = stageWrapperRef.current;
    if (!canvas || !wrapper) return;

    const syncAndDraw = () => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = rect.width;
      canvas.height = rect.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const all = activeStrokeRef.current
        ? [...strokes, activeStrokeRef.current]
        : strokes;
      for (const stroke of all) {
        if (stroke.points.length < 2) continue;
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.width;
        ctx.beginPath();
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
        ctx.stroke();
      }
    };

    syncAndDraw();
    window.addEventListener('resize', syncAndDraw);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        syncAndDraw();
      });
      observer.observe(wrapper);
    }
    return () => {
      window.removeEventListener('resize', syncAndDraw);
      if (observer) observer.disconnect();
    };
  }, [isOpen, selectedGrade, programMode, selectedLanguageId, selectedThemeId, selectedPurpose, strokes, activityTab]);

  const triggerCelebration = () => {
    setCelebratingMascot(true);
    window.setTimeout(() => setCelebratingMascot(false), 1800);
  };

  const awardTeam = (team: 'A' | 'B', delta: number) => {
    if (team === 'A') {
      setTeamA((prev) => Math.max(0, prev + delta));
    } else {
      setTeamB((prev) => Math.max(0, prev + delta));
    }
    if (delta > 0) triggerCelebration();
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if iframe denies fullscreen API
    }
  };

  const handleCloseBoard = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setSelectedGrade(null);
    setProgramMode(null);
    setSelectedLanguageId(null);
      setSelectedThemeId(null);
    setSelectedPurpose(null);
    setStrokes([]);
    onClose();
  };

  const handleChooseGrade = (grade: string) => {
    setSelectedGrade(grade);
    setProgramMode(null);
    setSelectedLanguageId(null);
    setSelectedThemeId(null);
    setSelectedPurpose(null);
    setMathIdx(0);
    setRevealedStepCount(0);
    setMathSelectedChoice(null);
    setStrokes([]);
  };

  const handleChooseProgram = (mode: 'standard' | 'cyd') => {
    setProgramMode(mode);
    setSelectedLanguageId(null);
    setSelectedThemeId(null);
    setSelectedPurpose(null);
    setStrokes([]);
  };

  const handleChooseLanguage = (langId: string) => {
    setSelectedLanguageId(langId);
    setSelectedThemeId(null);
    setSelectedPurpose(null);
    const idx = SMART_BOARD_LANGUAGES.findIndex((l) => l.id === langId);
    setLangIdx(idx >= 0 ? idx : 0);
    setLangRevealRule(false);
    setLangRevealAnswer(false);
    setStrokes([]);
  };

  const handleChooseTheme = (themeId: string) => {
    setSelectedThemeId(themeId);
    setSelectedPurpose(null);
    setStrokes([]);
  };

  const handleChoosePurpose = (purpose: 'learn' | 'games') => {
    setSelectedPurpose(purpose);
    if (purpose === 'games') {
      setActivityTab('games');
    } else {
      setActivityTab('language');
      setLangRevealRule(false);
      setLangRevealAnswer(false);
    }
    setStrokes([]);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const rect = canvas.getBoundingClientRect();
    const pt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    activeStrokeRef.current = {
      color: penColor,
      width: penWidth,
      points: [pt, { x: pt.x + 0.1, y: pt.y + 0.1 }],
    };
    setStrokes((prev) => [...prev]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawEnabled || !activeStrokeRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const pt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    activeStrokeRef.current.points.push(pt);

    const ctx = canvas.getContext('2d');
    if (ctx) {
      const pts = activeStrokeRef.current.points;
      const len = pts.length;
      if (len >= 2) {
        ctx.strokeStyle = activeStrokeRef.current.color;
        ctx.lineWidth = activeStrokeRef.current.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(pts[len - 2].x, pts[len - 2].y);
        ctx.lineTo(pts[len - 1].x, pts[len - 1].y);
        ctx.stroke();
      }
    }
  };

  const handlePointerUp = () => {
    if (!activeStrokeRef.current) return;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setStrokes((prev) => [...prev, finished]);
  };

  const handleSpeakLanguage = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const current = SMART_BOARD_LANGUAGES[langIdx] ?? SMART_BOARD_LANGUAGES[0];
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(current.speakText);
    utter.lang = current.speechLang;
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  const handleChessSquareClick = (sq: string) => {
    const puzzle = CHESS_PUZZLES[chessIdx];
    const clickedPiece = boardState[sq];

    if (!selectedSq) {
      if (clickedPiece && (chessFreeMove || clickedPiece.color === 'W')) {
        setSelectedSq(sq);
      }
      return;
    }

    if (selectedSq === sq) {
      setSelectedSq(null);
      return;
    }

    if (chessFreeMove) {
      setBoardState((prev) => {
        const next = { ...prev };
        const moving = next[selectedSq];
        if (moving) {
          delete next[selectedSq];
          next[sq] = moving;
        }
        return next;
      });
      setSelectedSq(null);
      return;
    }

    if (selectedSq === puzzle.expectedFrom && sq === puzzle.expectedTo) {
      setBoardState((prev) => {
        const next = { ...prev };
        const moving = next[selectedSq];
        if (moving) {
          delete next[selectedSq];
          next[sq] = moving;
        }
        return next;
      });
      setSelectedSq(null);
      setChessSolved(true);
      triggerCelebration();
    } else {
      setSelectedSq(null);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const gradeTier = getTierForGrade(selectedGrade ?? '5. Sınıf');
  const activeMathList = SMART_BOARD_MATH_BY_TIER[gradeTier];
  const currentLang = SMART_BOARD_LANGUAGES[langIdx] ?? SMART_BOARD_LANGUAGES[0];
  const selectedLanguageObj =
    selectedLanguageId && selectedLanguageId !== 'cyd-all'
      ? SMART_BOARD_LANGUAGES.find((l) => l.id === selectedLanguageId) ?? null
      : null;
  const selectedLanguageLabel =
    selectedLanguageId === 'cyd-all'
      ? 'Çoklu Dil'
      : selectedLanguageObj?.name ?? '';
  const { catalogLabel: textbookCatalogLabel, themes: availableThemes } =
    getTextbookThemesForSelection(selectedGrade, programMode, selectedLanguageId);
  const selectedThemeObj =
    availableThemes.find((t) => t.id === selectedThemeId) ?? availableThemes[0];
  const currentMath = activeMathList[mathIdx] ?? activeMathList[0];
  const currentChess = CHESS_PUZZLES[chessIdx];
  const gradeLabel =
    selectedGrade && programMode && selectedLanguageId && selectedThemeId
      ? `${selectedGrade} · ${programMode === 'cyd' ? 'ÇYD' : 'Standart'} · ${selectedLanguageLabel} · ${selectedThemeObj.shortLabel}: ${selectedThemeObj.title}`
      : selectedGrade && programMode && selectedLanguageId
      ? `${selectedGrade} · ${programMode === 'cyd' ? 'ÇYD' : 'Standart'} · ${selectedLanguageLabel}`
      : selectedGrade && programMode
      ? `${selectedGrade} · ${programMode === 'cyd' ? 'ÇYD' : 'Standart'}`
      : selectedGrade ?? 'Sınıf Seçimi';

  const mascotMood: MascotMoodId = celebratingMascot
    ? 'CELEBRATING'
    : activityTab === 'math'
    ? 'MATH_WIZARD'
    : activityTab === 'chess'
    ? 'CHESS_MASTER'
    : 'CURIOUS';

  return (
    <>
      {/* Inline Section Card on the main website */}
      <section id="akilli-tahta" className="py-16 sm:py-24 bg-[#141E19] text-white border-b border-[#232D27]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-semibold text-[#9CF5CA]">
              Etkileşimli Sınıf Deneyimi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Sınıfta projeksiyon ve dokunmatik tahta için Akıllı Tahta Modu
            </h2>
            <p className="text-base text-[#BCCAC0] leading-relaxed max-w-2xl">
              Öğretmenler için büyük punto konu anlatımı, dokunmatik kalemle üzerine çizim, 25 sınıf oyunu, 8×8 satranç tahtası ve takım puan tablosu tek tam ekran modda birleşir.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setActivityTab('games');
                  onOpen();
                }}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-base font-semibold text-[#002114] bg-[#9CF5CA] hover:bg-[#7DE8B7] rounded-full m3-spring active:scale-[0.96] cursor-pointer whitespace-nowrap shrink-0"
              >
                <MonitorPlay className="w-5 h-5" />
                <span>Sınıf Oyunları &amp; Tahtayı Aç</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActivityTab('language');
                  onOpen();
                }}
                className="inline-flex items-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-white bg-[#1D2822] hover:bg-[#26342C] border border-[#324038] rounded-full m3-spring active:scale-[0.96] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Öğrenme Tahtasıyla Başlat</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 text-sm">
            <div className="bg-[#1B2620] border border-[#2D3832] rounded-[28px] p-5">
              <div className="font-display text-lg font-bold text-[#9CF5CA] mb-1">
                25 Sınıf Oyunu
              </div>
              <p className="text-xs text-[#BCCAC0] leading-relaxed">
                Kelime Eşleştirme, Şans Çarkı, XOX Savaşı, Takım Zili, Balon Patlatma, Hazine Sandıkları ve 19 oyunla grup yarışmaları yapın.
              </p>
            </div>
            <div className="bg-[#1B2620] border border-[#2D3832] rounded-[28px] p-5">
              <div className="font-display text-lg font-bold text-[#DDE1FF] mb-1">
                Çizim Kalemi
              </div>
              <p className="text-xs text-[#BCCAC0] leading-relaxed">
                4 farklı renkte doğrudan tahta üzerine yazı yazın, altını çizin veya şekil çizin.
              </p>
            </div>
            <div className="bg-[#1B2620] border border-[#2D3832] rounded-[28px] p-5">
              <div className="font-display text-lg font-bold text-[#C4F2EE] mb-1">
                Takım XP Sırası
              </div>
              <p className="text-xs text-[#BCCAC0] leading-relaxed">
                Oyunlarda Grup A ve Grup B sırayla oynar; doğru yanıtlar otomatik olarak aktif gruba XP ekler.
              </p>
            </div>
            <div className="bg-[#1B2620] border border-[#2D3832] rounded-[28px] p-5">
              <div className="font-display text-lg font-bold text-[#FFDDD2] mb-1">
                Sınıf Sayacı
              </div>
              <p className="text-xs text-[#BCCAC0] leading-relaxed">
                1, 2 veya 5 dakikalık geri sayım sayacıyla etkinlik süresini tahtada yönetin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Smart Board Overlay */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="M3-Lingo Akıllı Tahta Modu"
          className={`fixed inset-0 z-50 flex flex-col overflow-hidden transition-colors duration-150 ${
            darkBoard ? 'bg-[#0D1411] text-[#DFEAE3]' : 'bg-[#F6FBF8] text-[#141E19]'
          }`}
        >
          {/* Top Classroom Control Bar */}
          <header
            className={`px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 shrink-0 ${
              darkBoard ? 'bg-[#151D19] border-[#2D3832]' : 'bg-white border-[#BECAC2]'
            }`}
          >
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-display text-xl font-bold tracking-tight whitespace-nowrap">
                M3-Lingo · Akıllı Tahta
              </span>

              {selectedGrade &&
                programMode &&
                selectedLanguageId &&
                selectedThemeId &&
                selectedPurpose && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGrade(null);
                      setProgramMode(null);
                      setSelectedLanguageId(null);
                      setSelectedThemeId(null);
                      setSelectedPurpose(null);
                    }}
                    title="Sınıf, program, dil, tema ve amacı değiştir"
                    className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full border m3-spring active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                      darkBoard
                        ? 'bg-[#19221D] border-[#2D3832] text-[#9CF5CA] hover:border-[#9CF5CA]'
                        : 'bg-[#EAF4EE] border-[#C4D3C9] text-[#006C47] hover:border-[#006C47]'
                    }`}
                  >
                    {gradeLabel} · Değiştir
                  </button>

                  <div
                    role="tablist"
                    aria-label="Tahta modları"
                    className={`inline-flex items-center gap-1 p-1 rounded-full border ${
                      darkBoard ? 'bg-[#0D1411] border-[#2D3832]' : 'bg-[#EAF4EE] border-[#C4D3C9]'
                    }`}
                  >
                    {(
                      [
                        { id: 'games', label: 'Oyunlar' },
                        { id: 'language', label: 'Dil Tahtası' },
                        { id: 'math', label: 'Matematik' },
                        { id: 'chess', label: 'Satranç' },
                        { id: 'blank', label: 'Boş Tahta' },
                      ] as { id: BoardActivityTab; label: string }[]
                    ).map((tab) => {
                      const active = activityTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActivityTab(tab.id)}
                          className={`px-4 py-2 text-sm font-semibold rounded-full m3-spring active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#006C47] text-white'
                              : darkBoard
                              ? 'text-[#BCCAC0] hover:text-white'
                              : 'text-[#3E4942] hover:text-[#141E19]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Right Classroom Tools: Timer, Theme, Fullscreen, Exit */}
            <div className="flex items-center gap-2.5 flex-wrap">
              {/* Countdown Timer */}
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border ${
                  darkBoard ? 'bg-[#0D1411] border-[#2D3832]' : 'bg-[#F6FBF8] border-[#BECAC2]'
                }`}
              >
                <span className="font-mono text-lg font-bold tabular-nums min-w-[58px] text-center">
                  {formatTimer(timerSeconds)}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? 'Sayacı duraklat' : 'Sayacı başlat'}
                  className="p-2 rounded-lg bg-[#00875A] text-white hover:bg-[#006B47] cursor-pointer"
                >
                  {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSeconds((prev) => (prev === 120 ? 300 : prev === 300 ? 60 : 120));
                  }}
                  title="Süreyi değiştir (1 / 2 / 5 dk)"
                  className={`px-2 py-1.5 text-xs font-semibold rounded-lg cursor-pointer ${
                    darkBoard ? 'hover:bg-[#232D27]' : 'hover:bg-[#E8F0EB]'
                  }`}
                >
                  1/2/5d
                </button>
              </div>

              <button
                type="button"
                onClick={() => setDarkBoard((d) => !d)}
                aria-label={darkBoard ? 'Açık tahtaya geç' : 'Koyu tahtaya geç'}
                className={`p-3 rounded-xl border cursor-pointer ${
                  darkBoard
                    ? 'bg-[#19221D] border-[#2D3832] text-[#FFCF56]'
                    : 'bg-white border-[#BECAC2] text-[#141E19]'
                }`}
              >
                {darkBoard ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran yap'}
                className={`p-3 rounded-xl border cursor-pointer ${
                  darkBoard
                    ? 'bg-[#19221D] border-[#2D3832] text-white'
                    : 'bg-white border-[#BECAC2] text-[#141E19]'
                }`}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-5 h-5" />
                ) : (
                  <Maximize2 className="w-5 h-5" />
                )}
              </button>

              <button
                type="button"
                onClick={handleCloseBoard}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#E64827] hover:bg-[#C6381A] rounded-xl cursor-pointer whitespace-nowrap shrink-0"
              >
                <X className="w-4 h-4" />
                <span>Kapat</span>
              </button>
            </div>
          </header>

          {/* Main Body: Step 1 Grade Gate -> Step 2 ÇYD/Standart Gate -> Interactive Stage */}
          {!selectedGrade ? (
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex items-center justify-center">
              <div className="w-full max-w-[980px] space-y-8">
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood="CURIOUS"
                    size={128}
                    interactive={false}
                  />
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-semibold text-[#00875A]">
                      1. Adım · Sınıf Seçimi
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                      Kaçıncı sınıfla derse başlıyorsunuz?
                    </h2>
                    <p className="text-sm sm:text-base opacity-80 max-w-xl">
                      Önce sınıf seviyenizi seçin, ardından Standart veya ÇYD programını belirleyip akıllı tahtaya geçin.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {GRADE_GROUPS.map((group) => (
                    <div
                      key={group.tier}
                      className={`rounded-[32px] border p-6 space-y-4 ${
                        darkBoard
                          ? 'bg-[#151D19] border-[#2D3832]'
                          : 'bg-white border-[#C4D3C9]'
                      }`}
                    >
                      <div>
                        <h3 className="font-display text-xl font-bold">{group.title}</h3>
                        <p className="text-xs sm:text-sm opacity-75 mt-0.5">{group.subtitle}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {group.grades.map((grade) => (
                          <button
                            key={grade}
                            type="button"
                            onClick={() => handleChooseGrade(grade)}
                            className={`min-h-[52px] px-4 py-3 rounded-full border font-display text-base font-bold m3-spring active:scale-95 cursor-pointer ${
                              darkBoard
                                ? 'bg-[#0D1411] border-[#2D3832] text-white hover:bg-[#006C47] hover:border-[#006C47]'
                                : 'bg-[#EAF4EE] border-[#C4D3C9] text-[#141E19] hover:bg-[#006C47] hover:text-white hover:border-[#006C47]'
                            }`}
                          >
                            {grade}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : !programMode ? (
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex items-center justify-center">
              <div className="w-full max-w-[920px] space-y-8">
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood="CELEBRATING"
                    size={120}
                    interactive={false}
                  />
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-semibold text-[#3F4DE8]">
                      2. Adım · {selectedGrade} Program Türü
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                      ÇYD mi yoksa Standart mı?
                    </h2>
                    <p className="text-sm sm:text-base opacity-80 max-w-xl">
                      Sınıfınızın yabancı dil uygulamasına göre program türünü seçin; oyunlar ve ders tahtası buna göre hazırlanır.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedGrade(null)}
                    className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors shrink-0 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] text-[#BCCAC0] hover:text-white'
                        : 'bg-white border-[#BECAC2] text-[#141E19] hover:border-[#00875A]'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Sınıfı Değiştir</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button
                    type="button"
                    onClick={() => handleChooseProgram('standard')}
                    className={`group rounded-2xl border-2 p-7 text-left transition-all cursor-pointer flex flex-col justify-between gap-6 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] hover:border-[#00875A]'
                        : 'bg-white border-[#BECAC2] hover:border-[#00875A]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-[#00875A]/15 text-[#00875A] flex items-center justify-center">
                        <Layers className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold">
                        Standart
                      </h3>
                      <p className="text-sm font-semibold text-[#00875A]">
                        Tek Yabancı Dil · Matematik · Satranç
                      </p>
                      <p className="text-sm sm:text-base opacity-80 leading-relaxed">
                        {selectedGrade} müfredatına uygun standart sınıf akışı. Ana yabancı dil tahtası, seviyeye göre Matematik soruları, Satranç bulmacaları ve sınıf yarışmaları açılır.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 font-display text-base font-bold text-[#00875A] group-hover:translate-x-1 transition-transform">
                      <span>Standart ile Tahtayı Aç</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChooseProgram('cyd')}
                    className={`group rounded-2xl border-2 p-7 text-left transition-all cursor-pointer flex flex-col justify-between gap-6 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] hover:border-[#3F4DE8]'
                        : 'bg-white border-[#BECAC2] hover:border-[#3F4DE8]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-[#3F4DE8]/15 text-[#3F4DE8] flex items-center justify-center">
                        <Languages className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold">
                        ÇYD
                      </h3>
                      <p className="text-sm font-semibold text-[#3F4DE8]">
                        Çoklu Yabancı Dil Sınıf Programı
                      </p>
                      <p className="text-sm sm:text-base opacity-80 leading-relaxed">
                        Birden fazla yabancı dili eşzamanlı işleyen {selectedGrade} sınıfları için tasarlandı. ÇYD çoklu dil kelime eşleştirme destesi ve hızlı dil geçişli ders tahtası açılır.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 font-display text-base font-bold text-[#3F4DE8] group-hover:translate-x-1 transition-transform">
                      <span>ÇYD ile Tahtayı Aç</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ) : !selectedLanguageId ? (
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex items-center justify-center">
              <div className="w-full max-w-[1040px] space-y-7">
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood="HAPPY"
                    size={116}
                    interactive={false}
                  />
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-semibold text-[#00875A]">
                      3. Adım · {selectedGrade} · {programMode === 'cyd' ? 'ÇYD' : 'Standart'} · Dil Seçimi
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                      Hangi dil ile derse başlıyorsunuz?
                    </h2>
                    <p className="text-sm sm:text-base opacity-80 max-w-xl">
                      Seçtiğiniz dil Dil Tahtası, Kelime Eşleştirme, Şans Çarkı ve Cümle Kur oyunlarında otomatik olarak açılır.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setProgramMode(null);
                      setSelectedLanguageId(null);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors shrink-0 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] text-[#BCCAC0] hover:text-white'
                        : 'bg-white border-[#BECAC2] text-[#141E19] hover:border-[#00875A]'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Programı Değiştir</span>
                  </button>
                </div>

                {programMode === 'cyd' && (
                  <button
                    type="button"
                    onClick={() => handleChooseLanguage('cyd-all')}
                    className={`w-full rounded-2xl border-2 p-5 sm:p-6 text-left transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#3F4DE8] hover:bg-[#19221D]'
                        : 'bg-[#EDF0FF] border-[#3F4DE8] hover:bg-[#E4E9FF]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="font-display text-xl sm:text-2xl font-bold text-[#3F4DE8]">
                        Çoklu Dil Karma (ÇYD Modu)
                      </div>
                      <p className="text-sm opacity-85">
                        İngilizce, İspanyolca, Almanca, Japonca ve Fransızca kelimeleri aynı tahtada karışık olarak başlatın.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3F4DE8] text-white font-display font-bold text-sm shrink-0">
                      <span>Karma ile Başlat</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </button>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  {SMART_BOARD_LANGUAGES.map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => handleChooseLanguage(lang.id)}
                      className={`min-h-[82px] p-4 rounded-2xl border text-left transition-colors cursor-pointer flex items-center gap-3.5 ${
                        darkBoard
                          ? 'bg-[#151D19] border-[#2D3832] text-white hover:bg-[#00875A] hover:border-[#00875A]'
                          : 'bg-white border-[#BECAC2] text-[#141E19] hover:bg-[#00875A] hover:text-white hover:border-[#00875A]'
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-xl font-mono text-sm font-bold flex items-center justify-center shrink-0 ${
                          darkBoard
                            ? 'bg-[#0D1411] text-[#49E8A8]'
                            : 'bg-[#EFF6F1] text-[#00875A]'
                        }`}
                      >
                        {lang.code}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-base font-bold truncate">
                          {lang.name}
                        </div>
                        <div className="text-xs opacity-75 truncate">{lang.nativeName}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : !selectedThemeId ? (
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex items-center justify-center">
              <div className="w-full max-w-[1080px] space-y-7">
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood="THINKING"
                    size={116}
                    interactive={false}
                  />
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-semibold text-[#3F4DE8]">
                      4. Adım · {selectedGrade} · {programMode === 'cyd' ? 'ÇYD' : 'Standart'} · {selectedLanguageLabel}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                      Ders kitabında kaçıncı temadasınız?
                    </h2>
                    <p className="text-sm sm:text-base opacity-80 max-w-2xl">
                      {textbookCatalogLabel} — işlediğiniz temayı numarası ve adıyla seçin.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLanguageId(null);
                      setSelectedThemeId(null);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors shrink-0 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] text-[#BCCAC0] hover:text-white'
                        : 'bg-white border-[#BECAC2] text-[#141E19] hover:border-[#00875A]'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Dili Değiştir</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {availableThemes.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleChooseTheme(theme.id)}
                      className={`group p-5 rounded-2xl border text-left transition-colors cursor-pointer flex items-start gap-4 ${
                        darkBoard
                          ? 'bg-[#151D19] border-[#2D3832] text-white hover:bg-[#00875A] hover:border-[#00875A]'
                          : 'bg-white border-[#BECAC2] text-[#141E19] hover:bg-[#00875A] hover:text-white hover:border-[#00875A]'
                      }`}
                    >
                      <span
                        className={`px-3 py-2 rounded-xl font-mono text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                          darkBoard
                            ? 'bg-[#0D1411] text-[#49E8A8] group-hover:bg-white/20 group-hover:text-white'
                            : 'bg-[#EFF6F1] text-[#00875A] group-hover:bg-white/20 group-hover:text-white'
                        }`}
                      >
                        {theme.shortLabel}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-lg font-bold leading-snug">
                          {theme.title}
                        </div>
                        <p className="text-xs opacity-75 mt-1 leading-relaxed">
                          {theme.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : !selectedPurpose ? (
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex items-center justify-center">
              <div className="w-full max-w-[920px] space-y-8">
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood="CELEBRATING"
                    size={120}
                    interactive={false}
                  />
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-semibold text-[#00875A]">
                      5. Adım · {selectedGrade} · {programMode === 'cyd' ? 'ÇYD' : 'Standart'} · {selectedLanguageLabel} · {selectedThemeObj.shortLabel}: {selectedThemeObj.title}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                      Öğrenmek için mi, oyun oynamak için mi?
                    </h2>
                    <p className="text-sm sm:text-base opacity-80 max-w-xl">
                      Seçiminize göre Akıllı Tahta doğrudan konu anlatımı tahtasıyla veya sınıf oyunları arenasıyla açılır.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedThemeId(null);
                      setSelectedPurpose(null);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors shrink-0 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] text-[#BCCAC0] hover:text-white'
                        : 'bg-white border-[#BECAC2] text-[#141E19] hover:border-[#00875A]'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Temayı Değiştir</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button
                    type="button"
                    onClick={() => handleChoosePurpose('learn')}
                    className={`group rounded-2xl border-2 p-7 text-left transition-all cursor-pointer flex flex-col justify-between gap-6 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] hover:border-[#00875A]'
                        : 'bg-white border-[#BECAC2] hover:border-[#00875A]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-[#00875A]/15 text-[#00875A] flex items-center justify-center">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold">
                        Öğrenmek İçin
                      </h3>
                      <p className="text-sm font-semibold text-[#00875A]">
                        M3-Lingo Öğrenimi · Hikâye Kancası · Tema Kelimeleri
                      </p>
                      <p className="text-sm sm:text-base opacity-80 leading-relaxed">
                        {selectedThemeObj.shortLabel} ({selectedThemeObj.title}) konusunu M3-Lingo&apos;nun hikâye kancaları, altın kural perdeleri, sesli telaffuz ve 12 dil arası geçişle işleyin.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 font-display text-base font-bold text-[#00875A] group-hover:translate-x-1 transition-transform">
                      <span>Öğrenme Tahtasını Aç</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChoosePurpose('games')}
                    className={`group rounded-2xl border-2 p-7 text-left transition-all cursor-pointer flex flex-col justify-between gap-6 ${
                      darkBoard
                        ? 'bg-[#151D19] border-[#2D3832] hover:border-[#3F4DE8]'
                        : 'bg-white border-[#BECAC2] hover:border-[#3F4DE8]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="w-12 h-12 rounded-xl bg-[#3F4DE8]/15 text-[#3F4DE8] flex items-center justify-center">
                        <Gamepad2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold">
                        Oyun Oynamak İçin
                      </h3>
                      <p className="text-sm font-semibold text-[#3F4DE8]">
                        25 Etkileşimli Sınıf Oyunu · Takım Yarışması
                      </p>
                      <p className="text-sm sm:text-base opacity-80 leading-relaxed">
                        Kelime Eşleştirme, Şans Çarkı, Kare Bulmaca, Takım Zili, XOX Kelime Savaşı, Balon Patlatma ve toplam 25 sınıf oyunuyla yarışın.
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 font-display text-base font-bold text-[#3F4DE8] group-hover:translate-x-1 transition-transform">
                      <span>25 Sınıf Oyununu Aç</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6 overflow-y-auto">
            {/* Stage Area (col-span-9 in games, full col-span-12 in other board tabs) */}
            <div
              className={`${
                activityTab === 'games' ? 'lg:col-span-9' : 'lg:col-span-12'
              } flex flex-col gap-3 min-h-[460px]`}
            >
              {/* Pen & Interaction Toolbar */}
              <div
                className={`px-4 py-2.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                  darkBoard ? 'bg-[#151D19] border-[#2D3832]' : 'bg-white border-[#BECAC2]'
                }`}
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setDrawEnabled((d) => !d)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border cursor-pointer transition-colors ${
                      drawEnabled
                        ? 'bg-[#E64827] text-white border-[#E64827]'
                        : darkBoard
                        ? 'bg-[#19221D] text-white border-[#2D3832]'
                        : 'bg-[#F6FBF8] text-[#141E19] border-[#BECAC2]'
                    }`}
                  >
                    <PenTool className="w-4 h-4" />
                    <span>{drawEnabled ? 'Çizim Kalemi Aktif' : 'Kalemi Aç'}</span>
                  </button>

                  {PEN_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={`Kalem rengi ${c.label}`}
                      onClick={() => {
                        setPenColor(c.hex);
                        setDrawEnabled(true);
                      }}
                      className={`w-9 h-9 rounded-full border-2 cursor-pointer transition-transform ${
                        penColor === c.hex && drawEnabled ? 'scale-110 border-white ring-2 ring-[#00875A]' : 'border-black/20'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}

                  <button
                    type="button"
                    onClick={() => setPenWidth((w) => (w === 3 ? 6 : 3))}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                      darkBoard ? 'border-[#2D3832] text-[#BCCAC0]' : 'border-[#BECAC2] text-[#404B44]'
                    }`}
                  >
                    Kalınlık: {penWidth === 3 ? 'İnce' : 'Kalın'}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                    disabled={strokes.length === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-current/20 disabled:opacity-40 cursor-pointer"
                  >
                    <Undo2 className="w-4 h-4" />
                    <span>Geri Al</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStrokes([])}
                    disabled={strokes.length === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-current/20 disabled:opacity-40 cursor-pointer"
                  >
                    <Eraser className="w-4 h-4" />
                    <span>Çizimi Sil</span>
                  </button>
                </div>
              </div>

              {/* Stage Canvas + Content */}
              <div
                ref={stageWrapperRef}
                className={`relative flex-1 rounded-2xl border p-6 sm:p-8 overflow-y-auto ${
                  darkBoard ? 'bg-[#151D19] border-[#2D3832]' : 'bg-white border-[#BECAC2]'
                }`}
              >
                {/* Annotation Canvas Overlay */}
                <canvas
                  ref={canvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className={`absolute inset-0 z-20 w-full h-full touch-none ${
                    drawEnabled ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'
                  }`}
                />

                {/* Activity 0: Classroom Games */}
                {activityTab === 'games' && (
                  <SmartBoardGames
                    darkBoard={darkBoard}
                    activeTeam={activeTeam}
                    gradeLabel={gradeLabel}
                    gradeTier={gradeTier}
                    isCydMode={programMode === 'cyd'}
                    selectedLanguageId={selectedLanguageId}
                    selectedLanguage={selectedLanguageObj}
                    selectedTheme={selectedThemeObj}
                    onAwardActiveTeam={(pts) => awardTeam(activeTeam, pts)}
                    onSwitchTeam={() => setActiveTeam((t) => (t === 'A' ? 'B' : 'A'))}
                  />
                )}

                {/* Activity 1: Language Board (M3-Lingo Learning) */}
                {activityTab === 'language' && (() => {
                  const speakPhrase = (text: string) => {
                    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
                    window.speechSynthesis.cancel();
                    const utter = new SpeechSynthesisUtterance(text);
                    utter.lang = currentLang.speechLang;
                    utter.rate = 0.88;
                    window.speechSynthesis.speak(utter);
                  };

                  return (
                    <div className="relative z-10 space-y-6">
                      {/* Theme Banner */}
                      <div
                        className={`px-4 py-3 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                          darkBoard
                            ? 'bg-[#19221D] border-[#2D3832]'
                            : 'bg-[#EFF6F1] border-[#BECAC2]'
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-semibold text-[#00875A]">
                          {textbookCatalogLabel} · {selectedThemeObj.shortLabel}: {selectedThemeObj.title}
                        </div>
                        <span className="text-xs font-semibold opacity-75">
                          M3-Lingo Öğrenme Tahtası
                        </span>
                      </div>

                      <>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2">
                              {SMART_BOARD_LANGUAGES.map((item, idx) => (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => {
                                    setLangIdx(idx);
                                    setLangRevealRule(false);
                                    setLangRevealAnswer(false);
                                  }}
                                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl cursor-pointer ${
                                    langIdx === idx
                                      ? 'bg-[#00875A] text-white'
                                      : darkBoard
                                      ? 'bg-[#19221D] text-[#BCCAC0]'
                                      : 'bg-[#EFF6F1] text-[#141E19]'
                                  }`}
                                >
                                  {item.name}
                                </button>
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={handleSpeakLanguage}
                              className="inline-flex items-center gap-2 px-5 py-3 text-base font-semibold text-white bg-[#3F4DE8] hover:bg-[#313FD4] rounded-xl cursor-pointer shrink-0"
                            >
                              <Volume2 className="w-5 h-5" />
                              <span>Sınıfa Dinlet</span>
                            </button>
                          </div>

                          <div
                            className={`rounded-2xl p-6 sm:p-8 border ${
                              darkBoard ? 'bg-[#0D1411] border-[#2D3832]' : 'bg-[#F6FBF8] border-[#BECAC2]'
                            }`}
                          >
                            <div className="text-sm font-semibold text-[#E64827] mb-2">
                              M3-Lingo Öğrenimi · {currentLang.nativeName} · {currentLang.hookTitle}
                            </div>
                            <div className="font-display text-3xl sm:text-5xl font-bold leading-tight mb-4">
                              “{currentLang.speakText}”
                            </div>
                            <p className="text-lg sm:text-xl opacity-85 leading-relaxed">
                              {currentLang.storyIntro}
                            </p>
                          </div>

                          {/* Textbook Theme Vocabulary Cards (Tap to Speak) */}
                          <div className="space-y-2.5">
                            <div className="text-xs font-semibold uppercase tracking-wide opacity-75">
                              {selectedThemeObj.shortLabel}: {selectedThemeObj.title} · Temanın Kelimeleri (Dinlemek için dokunun)
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                              {selectedThemeObj.matchPairs.map((pair) => (
                                <button
                                  key={pair.id}
                                  type="button"
                                  onClick={() => speakPhrase(pair.left)}
                                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                                    darkBoard
                                      ? 'bg-[#0D1411] border-[#2D3832] hover:border-[#49E8A8]'
                                      : 'bg-white border-[#BECAC2] hover:border-[#00875A]'
                                  }`}
                                >
                                  <div className="font-display text-base font-bold leading-snug">
                                    {pair.left}
                                  </div>
                                  <div className="text-xs opacity-75 mt-1">{pair.right}</div>
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <button
                              type="button"
                              onClick={() => setLangRevealRule((r) => !r)}
                              className={`p-5 rounded-xl border text-left cursor-pointer transition-colors ${
                                darkBoard ? 'bg-[#19221D] border-[#2D3832]' : 'bg-[#EFF6F1] border-[#BECAC2]'
                              }`}
                            >
                              <div className="flex items-center justify-between font-display text-lg font-bold mb-2">
                                <span>Altın Kuralı {langRevealRule ? 'Gizle' : 'Göster'}</span>
                                {langRevealRule ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                              </div>
                              {langRevealRule ? (
                                <p className="text-base leading-relaxed">{currentLang.goldenRule}</p>
                              ) : (
                                <p className="text-sm opacity-70">Sınıf tahmin ettikten sonra dokunun</p>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setLangRevealAnswer((r) => !r)}
                              className={`p-5 rounded-xl border text-left cursor-pointer transition-colors ${
                                darkBoard ? 'bg-[#19221D] border-[#2D3832]' : 'bg-[#EFF6F1] border-[#BECAC2]'
                              }`}
                            >
                              <div className="flex items-center justify-between font-display text-lg font-bold mb-2">
                                <span>Sınıf Sorusu & Yanıt</span>
                                {langRevealAnswer ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                              </div>
                              <p className="text-base font-medium mb-2">{currentLang.prompt}</p>
                              {langRevealAnswer ? (
                                <p className="text-base font-bold text-[#00875A]">
                                  Doğru Cevap: {currentLang.options[currentLang.correctIndex]}
                                </p>
                              ) : (
                                <p className="text-sm opacity-70">Cevabı açmak için dokunun</p>
                              )}
                            </button>
                          </div>
                      </>
                    </div>
                  );
                })()}

                {/* Activity 2: Math Board */}
                {activityTab === 'math' && (
                  <div className="relative z-10 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {activeMathList.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setMathIdx(idx);
                              setRevealedStepCount(0);
                              setMathSelectedChoice(null);
                            }}
                            className={`px-4 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
                              mathIdx === idx
                                ? 'bg-[#3F4DE8] text-white'
                                : darkBoard
                                ? 'bg-[#19221D] text-[#BCCAC0]'
                                : 'bg-[#EFF6F1] text-[#141E19]'
                            }`}
                          >
                            Problem {idx + 1}
                          </button>
                        ))}
                      </div>
                      <span className="text-sm font-semibold text-[#3F4DE8]">
                        {gradeLabel} · {currentMath.title}
                      </span>
                    </div>

                    <div className="bg-[#141E19] text-white rounded-2xl p-8 text-center border border-[#2D3832]">
                      <div className="font-mono text-3xl sm:text-5xl font-bold tracking-wider tabular-nums">
                        {currentMath.equation}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {currentMath.choices.map((c) => {
                        const selected = mathSelectedChoice === c;
                        const correct = c === currentMath.answer;
                        return (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              setMathSelectedChoice(c);
                              if (correct) triggerCelebration();
                            }}
                            className={`py-4 px-5 rounded-xl border font-mono text-2xl font-bold tabular-nums cursor-pointer ${
                              selected && correct
                                ? 'bg-[#00875A] text-white border-[#00875A]'
                                : selected
                                ? 'bg-[#E64827] text-white border-[#E64827]'
                                : darkBoard
                                ? 'bg-[#19221D] border-[#2D3832] text-white'
                                : 'bg-[#F6FBF8] border-[#BECAC2] text-[#141E19]'
                            }`}
                          >
                            {c}
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedStepCount((c) => Math.min(currentMath.steps.length, c + 1))
                          }
                          disabled={revealedStepCount >= currentMath.steps.length}
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#3F4DE8] hover:bg-[#313FD4] disabled:opacity-40 rounded-xl cursor-pointer"
                        >
                          <span>Sonraki Çözüm Adımını Aç</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>

                        {revealedStepCount > 0 && (
                          <button
                            type="button"
                            onClick={() => setRevealedStepCount(0)}
                            className="px-4 py-3 text-sm font-semibold rounded-xl border border-current/20 cursor-pointer"
                          >
                            Adımları Gizle
                          </button>
                        )}
                      </div>

                      {revealedStepCount > 0 && (
                        <div className="space-y-2">
                          {currentMath.steps.slice(0, revealedStepCount).map((step) => (
                            <div
                              key={step}
                              className={`px-4 py-3 rounded-xl border font-mono text-base font-medium ${
                                darkBoard
                                  ? 'bg-[#19221D] border-[#2D3832]'
                                  : 'bg-[#EFF6F1] border-[#BECAC2]'
                              }`}
                            >
                              {step}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Activity 3: Classroom Chess Board */}
                {activityTab === 'chess' && (
                  <div className="relative z-10 flex flex-col xl:flex-row items-center xl:items-start gap-8">
                    <div
                      role="grid"
                      aria-label="Akıllı Tahta Satranç Tahtası"
                      className="grid grid-cols-8 border-2 border-[#141E19] rounded-xl overflow-hidden w-full max-w-[430px] aspect-square shrink-0 select-none"
                    >
                      {RANKS.map((rank, rIdx) =>
                        FILES.map((file, fIdx) => {
                          const sq = `${file}${rank}`;
                          const isLight = (rIdx + fIdx) % 2 === 0;
                          const isSelected = selectedSq === sq;
                          const piece = boardState[sq];

                          let bg = isLight ? '#F0E6D2' : '#5D8A72';
                          if (isSelected) bg = '#FFCF56';

                          return (
                            <button
                              key={sq}
                              type="button"
                              onClick={() => handleChessSquareClick(sq)}
                              className="relative flex items-center justify-center text-3xl sm:text-4xl leading-none cursor-pointer"
                              style={{ backgroundColor: bg }}
                            >
                              {piece && (
                                <span
                                  className={
                                    piece.color === 'W'
                                      ? 'text-[#FFFFFF] drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]'
                                      : 'text-[#141E19]'
                                  }
                                >
                                  {piece.symbol}
                                </span>
                              )}
                              {fIdx === 0 && (
                                <span className="absolute top-0.5 left-1 text-[10px] font-mono opacity-65 text-[#141E19]">
                                  {rank}
                                </span>
                              )}
                              {rIdx === 7 && (
                                <span className="absolute bottom-0.5 right-1 text-[10px] font-mono opacity-65 text-[#141E19]">
                                  {file}
                                </span>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>

                    <div className="flex-1 space-y-5">
                      <div className="flex flex-wrap gap-2">
                        {CHESS_PUZZLES.map((p, idx) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setChessIdx(idx)}
                            className={`px-4 py-2.5 text-sm font-semibold rounded-xl cursor-pointer ${
                              chessIdx === idx
                                ? 'bg-[#0D9488] text-white'
                                : darkBoard
                                ? 'bg-[#19221D] text-[#BCCAC0]'
                                : 'bg-[#EFF6F1] text-[#141E19]'
                            }`}
                          >
                            Bulmaca {idx + 1}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setChessFreeMove((f) => !f);
                            setSelectedSq(null);
                          }}
                          className={`px-4 py-2.5 text-sm font-semibold rounded-xl border cursor-pointer ${
                            chessFreeMove
                              ? 'bg-[#3F4DE8] text-white border-[#3F4DE8]'
                              : 'border-current/25'
                          }`}
                        >
                          {chessFreeMove ? 'Serbest Tahta Açık' : 'Serbest Tahtaya Geç'}
                        </button>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-bold">{currentChess.title}</h3>
                        <p className="text-base opacity-80 mt-1">{currentChess.subtitle}</p>
                      </div>

                      {chessSolved && (
                        <div className="p-4 rounded-xl bg-[#00875A] text-white font-medium flex items-start gap-2.5">
                          <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                          <span>{currentChess.explanation}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setBoardState({ ...currentChess.board });
                          setSelectedSq(null);
                          setChessSolved(false);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl border border-current/25 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Tahtayı Sıfırla</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Activity 4: Blank Whiteboard */}
                {activityTab === 'blank' && (
                  <div className="relative z-10 h-full min-h-[340px] flex flex-col items-center justify-center text-center pointer-events-none select-none">
                    <p className="font-display text-2xl font-bold opacity-35">
                      Serbest Çizim ve Ders Anlatım Alanı
                    </p>
                    <p className="text-sm opacity-35 mt-1">
                      Yukarıdan kalem rengini seçerek tahtaya serbestçe yazabilirsiniz.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Classroom Score & Mascot Dock (only shown in Games mode) */}
            {activityTab === 'games' && (
              <aside
                className={`lg:col-span-3 rounded-2xl border p-5 flex flex-col justify-between gap-5 ${
                  darkBoard ? 'bg-[#151D19] border-[#2D3832]' : 'bg-white border-[#BECAC2]'
                }`}
              >
                <div className="flex flex-col items-center text-center">
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood={mascotMood}
                    size={130}
                    onTap={triggerCelebration}
                  />
                  <div className="font-display text-lg font-bold mt-2">Oyun Puan Tahtası</div>
                  <p className="text-xs opacity-75 mt-0.5">
                    Oyunlarda doğru yanıt veren gruba puan ekleyin
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Team A */}
                  <div
                    className={`p-4 rounded-xl border transition-colors ${
                      activeTeam === 'A'
                        ? 'border-[#00875A] ring-2 ring-[#00875A]/30'
                        : darkBoard
                        ? 'border-[#2D3832]'
                        : 'border-[#BECAC2]'
                    } ${darkBoard ? 'bg-[#0D1411]' : 'bg-[#EFF6F1]'}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <button
                        type="button"
                        onClick={() => setActiveTeam('A')}
                        className="font-display font-bold text-base text-left cursor-pointer hover:underline"
                      >
                        Grup A {activeTeam === 'A' ? '· Sıra' : ''}
                      </button>
                      <span className="font-mono text-2xl font-bold text-[#00875A] tabular-nums">
                        {teamA} XP
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => awardTeam('A', 10)}
                        className="inline-flex items-center justify-center gap-1 py-2.5 px-3 text-sm font-semibold text-white bg-[#00875A] hover:bg-[#006B47] rounded-lg cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>10 XP</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => awardTeam('A', 25)}
                        className="inline-flex items-center justify-center gap-1 py-2.5 px-3 text-sm font-semibold text-white bg-[#3F4DE8] hover:bg-[#313FD4] rounded-lg cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>25 XP</span>
                      </button>
                    </div>
                  </div>

                  {/* Team B */}
                  <div
                    className={`p-4 rounded-xl border transition-colors ${
                      activeTeam === 'B'
                        ? 'border-[#E64827] ring-2 ring-[#E64827]/30'
                        : darkBoard
                        ? 'border-[#2D3832]'
                        : 'border-[#BECAC2]'
                    } ${darkBoard ? 'bg-[#0D1411]' : 'bg-[#EFF6F1]'}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <button
                        type="button"
                        onClick={() => setActiveTeam('B')}
                        className="font-display font-bold text-base text-left cursor-pointer hover:underline"
                      >
                        Grup B {activeTeam === 'B' ? '· Sıra' : ''}
                      </button>
                      <span className="font-mono text-2xl font-bold text-[#E64827] tabular-nums">
                        {teamB} XP
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => awardTeam('B', 10)}
                        className="inline-flex items-center justify-center gap-1 py-2.5 px-3 text-sm font-semibold text-white bg-[#00875A] hover:bg-[#006B47] rounded-lg cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>10 XP</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => awardTeam('B', 25)}
                        className="inline-flex items-center justify-center gap-1 py-2.5 px-3 text-sm font-semibold text-white bg-[#3F4DE8] hover:bg-[#313FD4] rounded-lg cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>25 XP</span>
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTeamA(0);
                    setTeamB(0);
                  }}
                  className="w-full py-2.5 px-3 text-xs font-semibold rounded-xl border border-current/20 cursor-pointer"
                >
                  Puanları Sıfırla
                </button>
              </aside>
            )}
          </div>
          )}
        </div>
      )}
    </>
  );
}
