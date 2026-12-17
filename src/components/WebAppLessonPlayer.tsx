import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Flame,
  Heart,
  Lightbulb,
  RotateCcw,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ChessPieceData,
  MascotMoodId,
  MascotShapeId,
  MascotThemeOption,
} from '../data/m3LingoData';
import { WebAppLesson } from '../data/webAppLessons';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';
import {
  playCorrectSfx,
  playFanfareSfx,
  playTapSfx,
  playWrongSfx,
} from '../utils/gameSounds';
import { shuffleArray } from './smartBoardGamesData';

interface WebAppLessonPlayerProps {
  lesson: WebAppLesson;
  darkApp: boolean;
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
  hearts: number;
  streak: number;
  totalXp: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onLoseHeart: () => void;
  onRestoreHearts: () => void;
  onCompleteLesson: (lessonId: string, earnedXp: number) => void;
  onExit: () => void;
}

type LessonStep = 'hook' | 'match' | 'practice' | 'quiz' | 'complete';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export function WebAppLessonPlayer({
  lesson,
  darkApp,
  mascotShape,
  mascotTheme,
  hearts,
  streak,
  totalXp,
  soundEnabled,
  onToggleSound,
  onLoseHeart,
  onRestoreHearts,
  onCompleteLesson,
  onExit,
}: WebAppLessonPlayerProps) {
  const [step, setStep] = useState<LessonStep>('hook');
  const [combo, setCombo] = useState(0);
  const [bonusXp, setBonusXp] = useState(0);

  // Match step state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongRightId, setWrongRightId] = useState<string | null>(null);

  const shuffledRights = useMemo(
    () => shuffleArray(lesson.matchPairs.map((p) => ({ id: p.id, text: p.right }))),
    [lesson.id, lesson.matchPairs]
  );

  // Word order state (language)
  const wordTokensWithIdx = useMemo(
    () =>
      shuffleArray(
        (lesson.wordOrderTokens ?? []).map((word, i) => ({
          uid: `${i}-${word}`,
          word,
        }))
      ),
    [lesson.id, lesson.wordOrderTokens]
  );
  const [pickedWordUids, setPickedWordUids] = useState<string[]>([]);
  const [wordStatus, setWordStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Math state
  const [mathChoice, setMathChoice] = useState<string | null>(null);
  const [mathShowSteps, setMathShowSteps] = useState(false);

  // Chess state
  const [selectedSq, setSelectedSq] = useState<string | null>(null);
  const [chessSolved, setChessSolved] = useState(false);
  const [chessWrong, setChessWrong] = useState(false);

  // Quiz state
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [awardCommitted, setAwardCommitted] = useState(false);

  useEffect(() => {
    setStep('hook');
    setCombo(0);
    setBonusXp(0);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongRightId(null);
    setPickedWordUids([]);
    setWordStatus('idle');
    setMathChoice(null);
    setMathShowSteps(false);
    setSelectedSq(null);
    setChessSolved(false);
    setChessWrong(false);
    setQuizChoice(null);
    setAwardCommitted(false);
  }, [lesson.id]);

  const progressPct =
    step === 'hook'
      ? 15
      : step === 'match'
      ? 40
      : step === 'practice'
      ? 68
      : step === 'quiz'
      ? 90
      : 100;

  const speakPhrase = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lesson.speechLang || 'en-GB';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  };

  const registerCorrect = (pts = 5) => {
    const next = combo + 1;
    setCombo(next);
    setBonusXp((prev) => prev + pts);
    playCorrectSfx(next, soundEnabled);
  };

  const registerWrong = () => {
    setCombo(0);
    playWrongSfx(soundEnabled);
    onLoseHeart();
  };

  const handleRightTap = (rightId: string) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      setSelectedLeft(null);
      setWrongRightId(null);
      registerCorrect(5);
    } else {
      setWrongRightId(rightId);
      registerWrong();
      window.setTimeout(() => setWrongRightId(null), 500);
    }
  };

  const handleCheckWords = () => {
    const assembled = pickedWordUids
      .map((uid) => wordTokensWithIdx.find((t) => t.uid === uid)?.word ?? '')
      .join(' ');
    const target = (lesson.wordOrderTarget ?? '').trim();
    if (assembled.trim().toLowerCase() === target.toLowerCase()) {
      setWordStatus('correct');
      registerCorrect(10);
    } else {
      setWordStatus('wrong');
      registerWrong();
    }
  };

  const handleMathPick = (c: string) => {
    if (mathChoice === lesson.mathCorrectAnswer) return;
    setMathChoice(c);
    if (c === lesson.mathCorrectAnswer) {
      registerCorrect(10);
    } else {
      registerWrong();
    }
  };

  const handleChessSquareClick = (sq: string) => {
    if (chessSolved || !lesson.chessBoard) return;
    const piece = lesson.chessBoard[sq];
    if (!selectedSq) {
      if (piece && piece.color === 'W') {
        playTapSfx(soundEnabled);
        setSelectedSq(sq);
        setChessWrong(false);
      }
      return;
    }
    if (selectedSq === sq) {
      setSelectedSq(null);
      return;
    }
    if (
      selectedSq === lesson.chessExpectedFrom &&
      sq === lesson.chessExpectedTo
    ) {
      setChessSolved(true);
      setChessWrong(false);
      setSelectedSq(null);
      registerCorrect(15);
    } else {
      setSelectedSq(null);
      setChessWrong(true);
      registerWrong();
    }
  };

  const handleQuizPick = (idx: number) => {
    if (quizChoice === lesson.quizCorrectIndex) return;
    setQuizChoice(idx);
    if (idx === lesson.quizCorrectIndex) {
      registerCorrect(10);
    } else {
      registerWrong();
    }
  };

  const finishLesson = () => {
    const earned = lesson.xpReward + bonusXp;
    if (!awardCommitted) {
      setAwardCommitted(true);
      onCompleteLesson(lesson.id, earned);
    }
    playFanfareSfx(soundEnabled);
    setStep('complete');
  };

  const handleCopyShareCard = () => {
    const earned = lesson.xpReward + bonusXp;
    const summary = `M3-Lingo · ${lesson.trackTitle} (${lesson.unitTitle}) tamamlandı! +${earned} XP kazandım · Günlük Seri: ${streak} gün · Toplam: ${totalXp} XP`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).then(() => {
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2000);
      });
    }
  };

  const practicePassed =
    lesson.kind === 'language'
      ? wordStatus === 'correct' || (lesson.wordOrderTokens?.length ?? 0) === 0
      : lesson.kind === 'math'
      ? mathChoice === lesson.mathCorrectAnswer
      : chessSolved;

  const mascotMood: MascotMoodId =
    step === 'complete'
      ? 'CELEBRATING'
      : lesson.kind === 'math'
      ? 'MATH_WIZARD'
      : lesson.kind === 'chess'
      ? 'CHESS_MASTER'
      : 'CURIOUS';

  const cardBg = darkApp
    ? 'bg-[#151D19] border-[#2D3832] text-[#E6F1EA]'
    : 'bg-white border-[#BECAC2] text-[#141E19]';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col overflow-hidden ${
        darkApp ? 'bg-[#0D1411] text-[#E6F1EA]' : 'bg-[#F6FBF8] text-[#141E19]'
      }`}
    >
      {/* Top Progress Bar Header */}
      <header
        className={`px-4 sm:px-6 py-3.5 border-b flex items-center gap-4 shrink-0 ${
          darkApp ? 'bg-[#151D19] border-[#2D3832]' : 'bg-white border-[#BECAC2]'
        }`}
      >
        <button
          type="button"
          onClick={onExit}
          aria-label="Dersten çık"
          className={`w-10 h-10 rounded-full border flex items-center justify-center m3-spring active:scale-95 cursor-pointer shrink-0 ${
            darkApp ? 'border-[#2D3832] hover:bg-[#1E2923]' : 'border-[#C4D3C9] hover:bg-[#EAF4EE]'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="truncate">
              {lesson.trackTitle} · {lesson.unitTitle}
            </span>
            <span className="font-mono tabular-nums text-[#006C47] shrink-0">
              %{progressPct}
            </span>
          </div>
          <div
            className={`w-full h-3 rounded-full overflow-hidden ${
              darkApp ? 'bg-[#0D1411]' : 'bg-[#DFEDE4]'
            }`}
          >
            <div
              className="h-full bg-[#006C47] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {combo >= 2 && (
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-xs font-bold text-[#E64827] tabular-nums">
              <Flame className="w-4 h-4 fill-[#E64827]" />
              <span>{combo}×</span>
            </span>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Sesi kapat' : 'Sesi aç'}
            className={`w-10 h-10 rounded-full border flex items-center justify-center m3-spring active:scale-95 cursor-pointer ${
              darkApp ? 'border-[#2D3832]' : 'border-[#C4D3C9]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#006C47]" />
            ) : (
              <VolumeX className="w-4 h-4 opacity-60" />
            )}
          </button>

          <button
            type="button"
            onClick={() => hearts < 3 && onRestoreHearts()}
            title={hearts < 3 ? 'Canları yenilemek için dokun' : 'Tam Can'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-sm font-bold tabular-nums m3-spring active:scale-95 cursor-pointer ${
              darkApp ? 'border-[#2D3832] bg-[#0D1411]' : 'border-[#C4D3C9] bg-[#FFF5F7]'
            } text-[#E9355B]`}
          >
            <Heart className="w-4 h-4 fill-[#E9355B]" />
            <span>{hearts}</span>
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <div className="flex-1 overflow-y-auto p-5 sm:p-8 flex items-center justify-center">
        <div className="w-full max-w-[780px] space-y-6">
          {/* STEP 1: Memory Guide */}
          {step === 'hook' && (
            <div className={`rounded-[32px] border p-6 sm:p-8 space-y-6 ${cardBg}`}>
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <M3LingoMascotSvg
                  shape={mascotShape}
                  theme={mascotTheme}
                  mood={mascotMood}
                  size={112}
                />
                <div className="space-y-1.5 flex-1">
                  <div className="text-xs font-semibold text-[#00875A]">
                    1. Aşama · Hafıza Rehberi
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">
                    {lesson.hookTitle}
                  </h2>
                  <p className="text-xs opacity-75">{lesson.visualAnchor}</p>
                </div>
              </div>

              <p className="text-base sm:text-lg leading-relaxed">{lesson.storyIntro}</p>

              <div
                className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${
                  darkApp
                    ? 'bg-[#0D1411] border-[#2D3832]'
                    : 'bg-[#EFF6F1] border-[#BECAC2]'
                }`}
              >
                <div className="text-xs font-bold text-[#00875A]">Altın Kural</div>
                <p className="text-sm sm:text-base font-medium leading-relaxed">
                  {lesson.goldenRule}
                </p>
              </div>

              {lesson.speakText && (
                <div
                  className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-4 ${
                    darkApp
                      ? 'bg-[#0D1411] border-[#2D3832]'
                      : 'bg-[#F6FBF8] border-[#BECAC2]'
                  }`}
                >
                  <div>
                    <div className="text-xs opacity-70 mb-0.5">Örnek İfade</div>
                    <div className="font-display text-xl font-bold">
                      “{lesson.speakText}”
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakPhrase(lesson.speakText!)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3F4DE8] hover:bg-[#313FD4] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Telaffuzu Dinle</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  playTapSfx(soundEnabled);
                  setStep('match');
                }}
                className="w-full py-4 px-6 rounded-full bg-[#00875A] hover:bg-[#006B47] active:scale-[0.98] text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Anladım, Egzersize Başla</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* STEP 2: Match Pairs */}
          {step === 'match' && (
            <div className={`rounded-[32px] border p-6 sm:p-8 space-y-6 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#00875A]">
                    2. Aşama · Kavram Eşleştirme
                  </div>
                  <h2 className="font-display text-2xl font-bold mt-0.5">
                    Soldaki ifadeyi sağdaki karşılığıyla eşle
                  </h2>
                </div>
                <span className="font-mono text-sm font-bold tabular-nums text-[#00875A]">
                  {matchedIds.length} / {lesson.matchPairs.length}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  {lesson.matchPairs.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isSelected = selectedLeft === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => {
                          playTapSfx(soundEnabled);
                          setSelectedLeft(pair.id);
                          if (lesson.kind === 'language') {
                            speakPhrase(pair.left);
                          }
                        }}
                        className={`w-full min-h-[56px] px-4 py-3 rounded-2xl border-2 text-left font-display text-base font-bold transition-all cursor-pointer ${
                          isMatched
                            ? 'bg-[#00875A]/15 border-[#00875A] text-[#00875A] opacity-60'
                            : isSelected
                            ? 'bg-[#3F4DE8] border-[#3F4DE8] text-white scale-[1.02]'
                            : darkApp
                            ? 'bg-[#0D1411] border-[#2D3832] hover:border-[#49E8A8]'
                            : 'bg-[#F6FBF8] border-[#BECAC2] hover:border-[#00875A]'
                        }`}
                      >
                        {pair.left}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  {shuffledRights.map((item) => {
                    const isMatched = matchedIds.includes(item.id);
                    const isWrong = wrongRightId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handleRightTap(item.id)}
                        className={`w-full min-h-[56px] px-4 py-3 rounded-2xl border-2 text-left text-sm sm:text-base font-semibold transition-all cursor-pointer ${
                          isMatched
                            ? 'bg-[#00875A]/15 border-[#00875A] text-[#00875A] opacity-60'
                            : isWrong
                            ? 'bg-[#E64827] border-[#E64827] text-white'
                            : darkApp
                            ? 'bg-[#0D1411] border-[#2D3832] hover:border-[#49E8A8]'
                            : 'bg-[#F6FBF8] border-[#BECAC2] hover:border-[#00875A]'
                        }`}
                      >
                        {item.text}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={matchedIds.length < lesson.matchPairs.length}
                onClick={() => {
                  playTapSfx(soundEnabled);
                  setStep('practice');
                }}
                className="w-full py-4 px-6 rounded-full bg-[#00875A] hover:bg-[#006B47] active:scale-[0.98] disabled:opacity-40 text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Sonraki Aşamaya Geç</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* STEP 3: Track-Specific Practice */}
          {step === 'practice' && (
            <div className={`rounded-[32px] border p-6 sm:p-8 space-y-6 ${cardBg}`}>
              {lesson.kind === 'language' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[#3F4DE8]">
                        3. Aşama · Cümle Kurma Pratiği
                      </div>
                      <h2 className="font-display text-2xl font-bold mt-0.5">
                        {lesson.wordOrderPrompt || 'Kelimeleri doğru sırayla dizin'}
                      </h2>
                    </div>
                    {lesson.wordOrderTarget && (
                      <button
                        type="button"
                        onClick={() => speakPhrase(lesson.wordOrderTarget!)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3F4DE8] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Cümleyi Dinle</span>
                      </button>
                    )}
                  </div>

                  {/* Drop / Sentence Zone */}
                  <div
                    className={`min-h-[84px] rounded-2xl border-2 border-dashed p-4 flex flex-wrap items-center gap-2 ${
                      wordStatus === 'correct'
                        ? 'border-[#00875A] bg-[#00875A]/10'
                        : wordStatus === 'wrong'
                        ? 'border-[#E64827] bg-[#E64827]/10'
                        : darkApp
                        ? 'border-[#2D3832] bg-[#0D1411]'
                        : 'border-[#BECAC2] bg-[#F6FBF8]'
                    }`}
                  >
                    {pickedWordUids.length === 0 ? (
                      <span className="text-sm opacity-55">
                        Aşağıdaki kelimelere dokunarak cümleyi oluştur...
                      </span>
                    ) : (
                      pickedWordUids.map((uid) => {
                        const tok = wordTokensWithIdx.find((t) => t.uid === uid);
                        return (
                          <button
                            key={uid}
                            type="button"
                            disabled={wordStatus === 'correct'}
                            onClick={() => {
                              playTapSfx(soundEnabled);
                              setWordStatus('idle');
                              setPickedWordUids((prev) => prev.filter((id) => id !== uid));
                            }}
                            className="px-4 py-2 rounded-xl bg-[#3F4DE8] text-white font-display font-bold text-base cursor-pointer"
                          >
                            {tok?.word}
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Available Word Bank */}
                  <div className="flex flex-wrap gap-2.5">
                    {wordTokensWithIdx.map((tok) => {
                      const used = pickedWordUids.includes(tok.uid);
                      return (
                        <button
                          key={tok.uid}
                          type="button"
                          disabled={used || wordStatus === 'correct'}
                          onClick={() => {
                            playTapSfx(soundEnabled);
                            setWordStatus('idle');
                            setPickedWordUids((prev) => [...prev, tok.uid]);
                          }}
                          className={`px-4 py-2.5 rounded-xl border font-display font-bold text-base cursor-pointer transition-all ${
                            used
                              ? 'opacity-25 border-dashed'
                              : darkApp
                              ? 'bg-[#0D1411] border-[#2D3832] hover:border-[#49E8A8]'
                              : 'bg-white border-[#BECAC2] hover:border-[#00875A]'
                          }`}
                        >
                          {tok.word}
                        </button>
                      );
                    })}
                  </div>

                  {wordStatus === 'wrong' && (
                    <div className="flex items-center justify-between gap-3 rounded-xl bg-[#FFDAD2] text-[#3D0600] px-4 py-3 text-sm font-medium">
                      <span>Sıralama farklı görünüyor. Tekrar düzenleyip kontrol et!</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPickedWordUids([]);
                          setWordStatus('idle');
                        }}
                        className="inline-flex items-center gap-1 font-bold underline cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Sıfırla</span>
                      </button>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {wordStatus !== 'correct' ? (
                      <button
                        type="button"
                        disabled={pickedWordUids.length === 0}
                        onClick={handleCheckWords}
                        className="w-full py-4 px-6 rounded-full bg-[#3F4DE8] hover:bg-[#313FD4] active:scale-[0.98] disabled:opacity-40 text-white font-display text-lg font-bold cursor-pointer transition-all"
                      >
                        Cümleyi Kontrol Et
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          playTapSfx(soundEnabled);
                          setStep('quiz');
                        }}
                        className="w-full py-4 px-6 rounded-full bg-[#00875A] hover:bg-[#006B47] active:scale-[0.98] text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <span>Harika! Son Soruya Geç</span>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </>
              )}

              {lesson.kind === 'math' && (
                <>
                  <div>
                    <div className="text-xs font-semibold text-[#3F4DE8]">
                      3. Aşama · Matematik İşlem Meydan Okuması
                    </div>
                    <h2 className="font-display text-2xl font-bold mt-0.5">
                      Doğru sonucu seçin
                    </h2>
                  </div>

                  <div className="bg-[#141E19] text-white rounded-2xl p-7 text-center border border-[#2D3832]">
                    <div className="font-mono text-3xl sm:text-4xl font-bold tracking-wider tabular-nums">
                      {lesson.mathEquation}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(lesson.mathChoices ?? []).map((choice) => {
                      const picked = mathChoice === choice;
                      const correct = choice === lesson.mathCorrectAnswer;
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => handleMathPick(choice)}
                          className={`py-4 px-4 rounded-2xl border-2 font-mono text-xl font-bold tabular-nums cursor-pointer transition-all ${
                            picked && correct
                              ? 'bg-[#00875A] border-[#00875A] text-white'
                              : picked
                              ? 'bg-[#E64827] border-[#E64827] text-white'
                              : darkApp
                              ? 'bg-[#0D1411] border-[#2D3832] hover:border-[#3F4DE8]'
                              : 'bg-[#F6FBF8] border-[#BECAC2] hover:border-[#3F4DE8]'
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setMathShowSteps((s) => !s)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F4DE8] hover:underline cursor-pointer"
                  >
                    <Lightbulb className="w-4 h-4" />
                    <span>{mathShowSteps ? 'Adımları Gizle' : 'Adım Adım Çözümü Göster'}</span>
                  </button>

                  {mathShowSteps && lesson.mathSteps && (
                    <div className="space-y-1.5">
                      {lesson.mathSteps.map((s) => (
                        <div
                          key={s}
                          className={`px-4 py-2.5 rounded-xl border font-mono text-sm ${
                            darkApp ? 'bg-[#0D1411] border-[#2D3832]' : 'bg-[#EFF6F1] border-[#BECAC2]'
                          }`}
                        >
                          {s}
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!practicePassed}
                    onClick={() => {
                      playTapSfx(soundEnabled);
                      setStep('quiz');
                    }}
                    className="w-full py-4 px-6 rounded-full bg-[#00875A] hover:bg-[#006B47] active:scale-[0.98] disabled:opacity-40 text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <span>Son Kontrol Sorusuna Geç</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {lesson.kind === 'chess' && lesson.chessBoard && (
                <>
                  <div>
                    <div className="text-xs font-semibold text-[#0D9488]">
                      3. Aşama · 8×8 Etkileşimli Satranç Tahtası
                    </div>
                    <h2 className="font-display text-2xl font-bold mt-0.5">
                      {lesson.chessPrompt}
                    </h2>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div
                      role="grid"
                      aria-label="Ders Satranç Tahtası"
                      className="grid grid-cols-8 border-2 border-[#141E19] rounded-xl overflow-hidden w-full max-w-[330px] aspect-square shrink-0 select-none"
                    >
                      {RANKS.map((rank, rIdx) =>
                        FILES.map((file, fIdx) => {
                          const sq = `${file}${rank}`;
                          const isLight = (rIdx + fIdx) % 2 === 0;
                          const isSelected = selectedSq === sq;
                          const isSolvedDest =
                            chessSolved && sq === lesson.chessExpectedTo;

                          let piece: ChessPieceData | undefined = lesson.chessBoard?.[sq];
                          if (chessSolved) {
                            if (sq === lesson.chessExpectedFrom) piece = undefined;
                            if (sq === lesson.chessExpectedTo && lesson.chessExpectedFrom) {
                              const moved = lesson.chessBoard?.[lesson.chessExpectedFrom];
                              piece =
                                moved?.type === 'P' && lesson.chessExpectedTo.endsWith('8')
                                  ? { type: 'Q', color: 'W', symbol: '♕', label: 'Vezir (Terfi)' }
                                  : moved;
                            }
                          }

                          let bg = isLight ? '#F0E6D2' : '#5D8A72';
                          if (isSelected) bg = '#FFCF56';
                          if (isSolvedDest) bg = '#8BE2B7';

                          return (
                            <button
                              key={sq}
                              type="button"
                              onClick={() => handleChessSquareClick(sq)}
                              className="relative flex items-center justify-center text-2xl sm:text-[26px] leading-none cursor-pointer"
                              style={{ backgroundColor: bg }}
                            >
                              {piece && (
                                <span
                                  className={
                                    piece.color === 'W'
                                      ? 'text-[#FFFFFF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                                      : 'text-[#141E19]'
                                  }
                                >
                                  {piece.symbol}
                                </span>
                              )}
                              {fIdx === 0 && (
                                <span className="absolute top-0.5 left-0.5 text-[9px] font-mono opacity-65 text-[#141E19]">
                                  {rank}
                                </span>
                              )}
                              {rIdx === 7 && (
                                <span className="absolute bottom-0.5 right-0.5 text-[9px] font-mono opacity-65 text-[#141E19]">
                                  {file}
                                </span>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>

                    <div className="flex-1 space-y-4">
                      <p className="text-sm opacity-80 leading-relaxed">
                        Önce beyaz taşı seçin, ardından mat veya çatal getiren hedef kareye dokunun.
                      </p>

                      {chessWrong && (
                        <div className="rounded-xl bg-[#FFDAD2] text-[#3D0600] p-3.5 text-sm font-medium">
                          Bu hamle hedefe ulaşmıyor. Yukarıdaki yönergedeki kareleri kontrol edip tekrar deneyin.
                        </div>
                      )}

                      {chessSolved && (
                        <div className="rounded-xl bg-[#00875A] text-white p-4 text-sm font-semibold flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 shrink-0" />
                          <span>Kusursuz Hamle! Taktik başarıyla uygulandı.</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!chessSolved}
                    onClick={() => {
                      playTapSfx(soundEnabled);
                      setStep('quiz');
                    }}
                    className="w-full py-4 px-6 rounded-full bg-[#00875A] hover:bg-[#006B47] active:scale-[0.98] disabled:opacity-40 text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <span>Son Soruya Geç</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          )}

          {/* STEP 4: Final Quiz */}
          {step === 'quiz' && (
            <div className={`rounded-[32px] border p-6 sm:p-8 space-y-6 ${cardBg}`}>
              <div>
                <div className="text-xs font-semibold text-[#00875A]">
                  4. Aşama · Ünite Kontrol Sorusu
                </div>
                <h2 className="font-display text-2xl font-bold mt-1">
                  {lesson.quizPrompt}
                </h2>
              </div>

              <div className="space-y-3">
                {lesson.quizOptions.map((opt, idx) => {
                  const picked = quizChoice === idx;
                  const isCorrect = idx === lesson.quizCorrectIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleQuizPick(idx)}
                      className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-semibold text-base flex items-center justify-between gap-3 cursor-pointer transition-all ${
                        picked && isCorrect
                          ? 'bg-[#00875A] border-[#00875A] text-white'
                          : picked
                          ? 'bg-[#E64827] border-[#E64827] text-white'
                          : darkApp
                          ? 'bg-[#0D1411] border-[#2D3832] hover:border-[#49E8A8]'
                          : 'bg-[#F6FBF8] border-[#BECAC2] hover:border-[#00875A]'
                      }`}
                    >
                      <span>{opt}</span>
                      {picked && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      {picked && !isCorrect && <AlertCircle className="w-5 h-5 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {quizChoice === lesson.quizCorrectIndex && (
                <div
                  className={`rounded-2xl p-4 text-sm font-medium ${
                    darkApp
                      ? 'bg-[#00875A]/20 border border-[#00875A] text-[#B7F4D8]'
                      : 'bg-[#B7F4D8]/60 border border-[#00875A] text-[#002114]'
                  }`}
                >
                  <strong>Harika!</strong> {lesson.quizExplanation}
                </div>
              )}

              <button
                type="button"
                disabled={quizChoice !== lesson.quizCorrectIndex}
                onClick={finishLesson}
                className="w-full py-4 px-6 rounded-full bg-[#00875A] hover:bg-[#006B47] active:scale-[0.98] disabled:opacity-40 text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Dersi Tamamla & XP Topla</span>
                <Sparkles className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* STEP 5: StreakShareScreen Celebration */}
          {step === 'complete' && (
            <div className="rounded-[32px] bg-[#141E19] text-white border border-[#2D3832] p-6 sm:p-10 text-center space-y-6">
              <div className="flex flex-col items-center">
                <M3LingoMascotSvg
                  shape={mascotShape}
                  theme={mascotTheme}
                  mood="CELEBRATING"
                  size={150}
                />
                <div className="text-xs font-semibold text-[#49E8A8] mt-3">
                  Ders Tamamlandı
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold mt-1">
                  Tebrikler! +{lesson.xpReward + bonusXp} XP Kazandın
                </h2>
                <p className="text-sm text-[#BCCAC0] mt-1.5">
                  {lesson.trackTitle} · {lesson.unitTitle} başarıyla tamamlandı.
                </p>
              </div>

              <div
                className="max-w-[380px] mx-auto rounded-2xl p-5 border border-white/15 grid grid-cols-3 gap-3 tabular-nums"
                style={{
                  background: `linear-gradient(155deg, ${mascotTheme.bottomColor}33, #19221D 70%)`,
                }}
              >
                <div>
                  <div className="font-mono text-2xl font-bold text-[#49E8A8]">
                    +{lesson.xpReward + bonusXp}
                  </div>
                  <div className="text-[11px] text-[#BCCAC0]">Kazanılan XP</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-[#FF6B2B]">
                    {streak} Gün
                  </div>
                  <div className="text-[11px] text-[#BCCAC0]">Seri</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-white">
                    {totalXp}
                  </div>
                  <div className="text-[11px] text-[#BCCAC0]">Toplam XP</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyShareCard}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-white/25 hover:border-[#49E8A8] text-sm font-semibold cursor-pointer"
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-4 h-4 text-[#49E8A8]" />
                      <span>Başarı Kartı Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <Copy className="w-3.5 h-3.5" />
                      <span>Seri Kartını Paylaş</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onExit}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#49E8A8] hover:bg-[#34E89E] active:scale-[0.98] text-[#002114] font-display text-base font-bold cursor-pointer transition-all"
                >
                  <span>Öğrenme Yoluna Dön</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
