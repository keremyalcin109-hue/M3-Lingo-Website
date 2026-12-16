import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Flame,
  Heart,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  CHESS_PUZZLES,
  ChessPieceData,
  LANGUAGE_SAMPLES,
  MATH_SAMPLES,
  MascotMoodId,
  MascotShapeId,
  MascotThemeOption,
} from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';

type TrackTab = 'languages' | 'math' | 'chess';

interface AppPlaygroundProps {
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
  xp: number;
  streak: number;
  hearts: number;
  onEarnXp: (amount: number) => void;
  onLoseHeart: () => void;
  onRestoreHearts: () => void;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export function AppPlayground({
  mascotShape,
  mascotTheme,
  xp,
  streak,
  hearts,
  onEarnXp,
  onLoseHeart,
  onRestoreHearts,
}: AppPlaygroundProps) {
  const [activeTab, setActiveTab] = useState<TrackTab>('languages');

  // Languages state
  const [langIndex, setLangIndex] = useState(0);
  const [langSelectedOpt, setLangSelectedOpt] = useState<number | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  // Math state
  const [mathIndex, setMathIndex] = useState(0);
  const [mathSelected, setMathSelected] = useState<string | null>(null);
  const [mathShowHint, setMathShowHint] = useState(false);

  // Chess state
  const [chessIndex, setChessIndex] = useState(0);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [chessStatus, setChessStatus] = useState<'idle' | 'solved' | 'wrong'>('idle');
  const [chessShowHint, setChessShowHint] = useState(false);

  const currentLang = LANGUAGE_SAMPLES[langIndex];
  const currentMath = MATH_SAMPLES[mathIndex];
  const currentChess = CHESS_PUZZLES[chessIndex];

  useEffect(() => {
    setLangSelectedOpt(null);
    setSpeechNotice(null);
  }, [langIndex]);

  useEffect(() => {
    setMathSelected(null);
    setMathShowHint(false);
  }, [mathIndex]);

  useEffect(() => {
    setSelectedSquare(null);
    setChessStatus('idle');
    setChessShowHint(false);
  }, [chessIndex]);

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice('Tarayıcınız sesli okumayı desteklemiyor.');
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(currentLang.speakText);
    utter.lang = currentLang.speechLang;
    utter.rate = 0.95;
    utter.onerror = () => setSpeechNotice('Bu cihazda ses sentezi başlatılamadı.');
    synth.speak(utter);
  };

  const handleLangAnswer = (idx: number) => {
    if (langSelectedOpt === currentLang.correctIndex) return;
    setLangSelectedOpt(idx);
    if (idx === currentLang.correctIndex) {
      onEarnXp(25);
    } else {
      onLoseHeart();
    }
  };

  const handleMathAnswer = (choice: string) => {
    if (mathSelected === currentMath.correctAnswer) return;
    setMathSelected(choice);
    if (choice === currentMath.correctAnswer) {
      onEarnXp(25);
    } else {
      onLoseHeart();
    }
  };

  const handleSquareClick = (sq: string) => {
    if (chessStatus === 'solved') return;

    const piece = currentChess.board[sq];
    if (!selectedSquare) {
      if (piece && piece.color === 'W') {
        setSelectedSquare(sq);
        setChessStatus('idle');
      }
      return;
    }

    if (selectedSquare === sq) {
      setSelectedSquare(null);
      return;
    }

    if (
      selectedSquare === currentChess.expectedFrom &&
      sq === currentChess.expectedTo
    ) {
      setChessStatus('solved');
      setSelectedSquare(null);
      onEarnXp(35);
    } else {
      setChessStatus('wrong');
      setSelectedSquare(null);
      onLoseHeart();
    }
  };

  const stageMood: MascotMoodId =
    activeTab === 'languages'
      ? langSelectedOpt === currentLang.correctIndex
        ? 'CELEBRATING'
        : 'CURIOUS'
      : activeTab === 'math'
      ? mathSelected === currentMath.correctAnswer
        ? 'CELEBRATING'
        : 'MATH_WIZARD'
      : chessStatus === 'solved'
      ? 'CELEBRATING'
      : 'CHESS_MASTER';

  return (
    <section id="atolye" className="py-16 sm:py-24 bg-white border-b border-[#BECAC2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00875A] mb-2">
              LessonScreen & Curriculum · Etkileşimli Önizleme
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141E19] text-balance">
              Üç öğrenme parkurunu tarayıcıda deneyimleyin
            </h2>
            <p className="mt-3 text-base text-[#404B44] leading-relaxed">
              Gerçek M3-Lingo müfredatından alınan hafıza rehberi, matematik işlem önceliği ve 8×8 satranç tahtası bulmacalarını çözerek XP kazanın.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Öğrenme parkuru"
            className="inline-flex items-center gap-1 p-1 bg-[#EFF6F1] rounded-xl border border-[#BECAC2] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'languages'}
              onClick={() => setActiveTab('languages')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'languages'
                  ? 'bg-[#00875A] text-white'
                  : 'text-[#404B44] hover:text-[#141E19]'
              }`}
            >
              Dünya Dilleri
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'math'}
              onClick={() => setActiveTab('math')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'math'
                  ? 'bg-[#3F4DE8] text-white'
                  : 'text-[#404B44] hover:text-[#141E19]'
              }`}
            >
              Matematik
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'chess'}
              onClick={() => setActiveTab('chess')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'chess'
                  ? 'bg-[#0D9488] text-white'
                  : 'text-[#404B44] hover:text-[#141E19]'
              }`}
            >
              Satranç
            </button>
          </div>
        </div>

        {/* Gamification Top Strip */}
        <div className="mb-6 bg-[#F6FBF8] border border-[#BECAC2] rounded-xl px-5 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-5 text-sm font-semibold tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#FF6B2B]">
              <Flame className="w-4 h-4 fill-[#FF6B2B]" />
              <span>{streak} Günlük Seri</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#00875A]">
              <Sparkles className="w-4 h-4" />
              <span>{xp} XP</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#E9355B]">
              <Heart className="w-4 h-4 fill-[#E9355B]" />
              <span>Can: {hearts}/3</span>
            </span>
          </div>

          {hearts < 3 && (
            <button
              type="button"
              onClick={onRestoreHearts}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00875A] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Canları Yenile</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Main Stage */}
          <div className="lg:col-span-8 bg-[#F6FBF8] border border-[#BECAC2] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            {activeTab === 'languages' && (
              <>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-[#BECAC2]">
                      {LANGUAGE_SAMPLES.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setLangIndex(idx)}
                          className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                            langIndex === idx
                              ? 'bg-[#00875A] text-white'
                              : 'text-[#404B44] hover:text-[#141E19]'
                          }`}
                        >
                          {item.languageName}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#404B44]">
                      {currentLang.nativeTitle}
                    </span>
                  </div>

                  {/* LessonMemoryGuide Card */}
                  <div className="bg-white border border-[#BECAC2] rounded-xl p-5 mb-6">
                    <div className="text-xs font-semibold text-[#00875A] mb-1">
                      Hafıza Rehberi · {currentLang.hookTitle}
                    </div>
                    <p className="text-sm text-[#141E19] leading-relaxed mb-3">
                      {currentLang.storyIntro}
                    </p>
                    <div className="text-xs text-[#404B44] pt-3 border-t border-[#E8F0EB]">
                      <strong className="text-[#141E19]">Altın Kural:</strong> {currentLang.goldenRule}
                    </div>
                  </div>

                  {/* Audio & Exercise */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="font-display text-lg font-semibold text-[#141E19]">
                        {currentLang.prompt}
                      </p>
                      <p className="text-xs text-[#404B44] mt-0.5">{currentLang.visualAnchor}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSpeak}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#00875A] hover:bg-[#006B47] rounded-xl cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Telaffuzu Dinle</span>
                    </button>
                  </div>

                  {speechNotice && (
                    <p className="text-xs text-[#B45309] mb-3">{speechNotice}</p>
                  )}

                  <div className="space-y-2.5">
                    {currentLang.options.map((option, idx) => {
                      const selected = langSelectedOpt === idx;
                      const isCorrect = idx === currentLang.correctIndex;
                      const answered = langSelectedOpt !== null;

                      let style = 'bg-white border-[#BECAC2] text-[#141E19] hover:border-[#00875A]';
                      if (answered && selected && isCorrect) {
                        style = 'bg-[#B7F4D8] border-[#00875A] text-[#002114]';
                      } else if (answered && selected && !isCorrect) {
                        style = 'bg-[#FFDAD2] border-[#E64827] text-[#3D0600]';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleLangAnswer(idx)}
                          className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 transition-colors cursor-pointer ${style}`}
                        >
                          <span>{option}</span>
                          {answered && selected && isCorrect && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00875A]">
                              <CheckCircle2 className="w-4 h-4" />
                              <span>+25 XP</span>
                            </span>
                          )}
                          {answered && selected && !isCorrect && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E64827]">
                              <AlertCircle className="w-4 h-4" />
                              <span>Tekrar dene</span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {langSelectedOpt === currentLang.correctIndex && (
                  <div className="bg-[#B7F4D8]/60 border border-[#00875A] rounded-xl p-4 text-sm text-[#002114]">
                    <strong>Harika!</strong> {currentLang.explanation}
                  </div>
                )}
              </>
            )}

            {activeTab === 'math' && (
              <>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-[#BECAC2]">
                      {MATH_SAMPLES.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setMathIndex(idx)}
                          className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                            mathIndex === idx
                              ? 'bg-[#3F4DE8] text-white'
                              : 'text-[#404B44] hover:text-[#141E19]'
                          }`}
                        >
                          Soru {idx + 1}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#404B44]">
                      {currentMath.unitTitle}
                    </span>
                  </div>

                  <div className="bg-white border border-[#BECAC2] rounded-xl p-5 mb-6">
                    <div className="text-xs font-semibold text-[#3F4DE8] mb-1">
                      Hafıza Kancası · {currentMath.hookTitle}
                    </div>
                    <p className="text-sm text-[#141E19] leading-relaxed mb-2">
                      {currentMath.storyIntro}
                    </p>
                    <p className="text-xs text-[#404B44] pt-2 border-t border-[#E8F0EB]">
                      <strong>Altın Kural:</strong> {currentMath.goldenRule}
                    </p>
                  </div>

                  <div className="bg-[#141E19] text-white rounded-xl p-6 text-center mb-5">
                    <div className="text-xs text-[#BECAC2] mb-2">İfadenin sonucunu bul</div>
                    <div className="font-mono text-2xl sm:text-3xl font-bold tracking-wider tabular-nums">
                      {currentMath.equationDisplay}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    {currentMath.quickChoices.map((choice) => {
                      const selected = mathSelected === choice;
                      const isCorrect = choice === currentMath.correctAnswer;
                      let style = 'bg-white border-[#BECAC2] text-[#141E19] hover:border-[#3F4DE8]';
                      if (selected && isCorrect) {
                        style = 'bg-[#B7F4D8] border-[#00875A] text-[#002114]';
                      } else if (selected && !isCorrect) {
                        style = 'bg-[#FFDAD2] border-[#E64827] text-[#3D0600]';
                      }

                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => handleMathAnswer(choice)}
                          className={`py-3.5 px-4 rounded-xl border font-mono text-lg font-bold tabular-nums transition-colors cursor-pointer ${style}`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setMathShowHint((p) => !p)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F4DE8] hover:underline cursor-pointer"
                  >
                    <Lightbulb className="w-4 h-4" />
                    <span>{mathShowHint ? 'İpucunu Gizle' : 'İpucu Göster'}</span>
                  </button>

                  {mathShowHint && (
                    <p className="mt-2 text-sm text-[#404B44] bg-white border border-[#BECAC2] rounded-lg p-3">
                      {currentMath.hint}
                    </p>
                  )}
                </div>

                {mathSelected === currentMath.correctAnswer && (
                  <div className="bg-[#B7F4D8]/60 border border-[#00875A] rounded-xl p-4 text-sm text-[#002114]">
                    <strong>Doğru! (+25 XP)</strong> {currentMath.explanation}
                  </div>
                )}
              </>
            )}

            {activeTab === 'chess' && (
              <>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-[#BECAC2]">
                      {CHESS_PUZZLES.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setChessIndex(idx)}
                          className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                            chessIndex === idx
                              ? 'bg-[#0D9488] text-white'
                              : 'text-[#404B44] hover:text-[#141E19]'
                          }`}
                        >
                          Bulmaca {idx + 1}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#404B44]">
                      ChessBoardComposable · 8×8
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#141E19]">
                    {currentChess.title}
                  </h3>
                  <p className="text-sm text-[#404B44] mt-1 mb-5">{currentChess.subtitle}</p>

                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    {/* 8x8 Chess Board */}
                    <div
                      role="grid"
                      aria-label="8x8 Satranç Tahtası"
                      className="grid grid-cols-8 border-2 border-[#141E19] rounded-lg overflow-hidden w-full max-w-[336px] aspect-square shrink-0 select-none"
                    >
                      {RANKS.map((rank, rIdx) =>
                        FILES.map((file, fIdx) => {
                          const sq = `${file}${rank}`;
                          const isLight = (rIdx + fIdx) % 2 === 0;
                          const isSelected = selectedSquare === sq;
                          const isSolvedDest =
                            chessStatus === 'solved' && sq === currentChess.expectedTo;

                          let piece: ChessPieceData | undefined = currentChess.board[sq];
                          if (chessStatus === 'solved') {
                            if (sq === currentChess.expectedFrom) piece = undefined;
                            if (sq === currentChess.expectedTo) {
                              piece = currentChess.board[currentChess.expectedFrom];
                            }
                          }

                          let bg = isLight ? '#F0E6D2' : '#5D8A72';
                          if (isSelected) bg = '#FFCF56';
                          if (isSolvedDest) bg = '#8BE2B7';

                          return (
                            <button
                              key={sq}
                              type="button"
                              onClick={() => handleSquareClick(sq)}
                              aria-label={`${sq}${piece ? ` ${piece.label}` : ''}`}
                              className="relative flex items-center justify-center text-2xl sm:text-[26px] leading-none cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#141E19]"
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
                      <div className="bg-white border border-[#BECAC2] rounded-xl p-4 text-sm text-[#404B44]">
                        <div className="font-semibold text-[#141E19] mb-1">Nasıl oynanır?</div>
                        Önce hareket ettirmek istediğiniz <strong>beyaz taşa</strong> tıklayın, ardından gitmek istediğiniz hedef kareyi seçin.
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setChessShowHint((p) => !p)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                        >
                          <Lightbulb className="w-4 h-4" />
                          <span>{chessShowHint ? 'İpucunu Gizle' : 'İpucu Göster'}</span>
                        </button>

                        {chessStatus !== 'idle' && (
                          <button
                            type="button"
                            onClick={() => {
                              setChessStatus('idle');
                              setSelectedSquare(null);
                            }}
                            className="text-xs font-semibold text-[#404B44] hover:text-[#141E19] cursor-pointer"
                          >
                            Tahtayı Sıfırla
                          </button>
                        )}
                      </div>

                      {chessShowHint && (
                        <p className="text-sm text-[#404B44] bg-white border border-[#BECAC2] rounded-xl p-3.5">
                          {currentChess.hint}
                        </p>
                      )}

                      {chessStatus === 'wrong' && (
                        <div className="bg-[#FFDAD2] border border-[#E64827] rounded-xl p-3.5 text-sm text-[#3D0600]">
                          Bu hamle mat getirmiyor. İpucunu kontrol edip tekrar deneyin.
                        </div>
                      )}

                      {chessStatus === 'solved' && (
                        <div className="bg-[#B7F4D8] border border-[#00875A] rounded-xl p-4 text-sm text-[#002114]">
                          <strong>Mat! (+35 XP)</strong> {currentChess.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Companion Panel: Live Mascot Reaction */}
          <div className="lg:col-span-4 bg-[#EFF6F1] border border-[#BECAC2] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col items-center text-center">
              <M3LingoMascotSvg
                shape={mascotShape}
                theme={mascotTheme}
                mood={stageMood}
                size={165}
              />
              <h3 className="font-display text-xl font-bold text-[#141E19] mt-3">
                {stageMood === 'CELEBRATING'
                  ? 'Tebrikler, XP Kazandın!'
                  : activeTab === 'languages'
                  ? 'Hafıza Rehberi Aktif'
                  : activeTab === 'math'
                  ? 'Matematik Büyücüsü Modu'
                  : 'Satranç Ustası Modu'}
              </h3>
              <p className="text-sm text-[#404B44] mt-2 leading-relaxed">
                {activeTab === 'languages'
                  ? 'M3-Lingo maskotu her yeni dil kartında hikaye ve görsel çapa ile öğrenmeyi hızlandırır.'
                  : activeTab === 'math'
                  ? 'Matematik parkuruna geçildiğinde maskot otomatik olarak büyücü gözlüklerini takar.'
                  : 'Satranç tahtasında maskot odaklanmış kaşlarıyla hamlelerini izler.'}
              </p>
            </div>

            <div className="bg-white border border-[#BECAC2] rounded-xl p-4 space-y-2 text-xs text-[#404B44]">
              <div className="font-semibold text-[#141E19]">Uygulama Mekanikleri</div>
              <p>· Doğru yanıtlar anında XP kazandırır ve maskotu kutlama moduna geçirir.</p>
              <p>· Yanlış denemelerde kalp eksilir; ders sonu seri paylaşım kartı güncellenir.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
