import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  Check,
  ChevronRight,
  Cloud,
  Compass,
  Copy,
  Flame,
  GraduationCap,
  Heart,
  Layers,
  LogOut,
  MonitorPlay,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Send,
  Share2,
  Sparkles,
  Sun,
  Trophy,
  User,
  Users,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';
import {
  MASCOT_MOODS,
  MASCOT_SHAPES,
  MASCOT_THEMES,
  MascotMoodId,
  MascotShapeId,
  MascotThemeOption,
} from '../data/m3LingoData';
import { SMART_BOARD_LANGUAGES } from '../data/smartBoardGrades';
import {
  WebAppLesson,
  buildCydDualLesson,
  buildLessonForUnit,
  getUnitListForTrack,
} from '../data/webAppLessons';
import {
  fetchCloudProfile,
  saveCloudProfile,
  signInWithGooglePopup,
  signOutFirebase,
  subscribeToAuth,
} from '../lib/firebase';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';
import { WebAppLessonPlayer } from './WebAppLessonPlayer';
import { playTapSfx } from '../utils/gameSounds';

export type WebAppTab = 'home' | 'ai' | 'classroom' | 'profile';
export type ProgramMode = 'standard' | 'cyd';
type CydFocusSlot = 'primary' | 'secondary' | 'dual';

interface M3LingoWebAppProps {
  isOpen: boolean;
  initialTab?: WebAppTab;
  initialTrackId?: string;
  onClose: () => void;
  onOpenSmartBoard: () => void;
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
  mascotMood: MascotMoodId;
  xp: number;
  streak: number;
  hearts: number;
  onChangeShape: (s: MascotShapeId) => void;
  onChangeTheme: (t: MascotThemeOption) => void;
  onChangeMood: (m: MascotMoodId) => void;
  onSyncStatsFromCloud?: (stats: { xp: number; hearts: number }) => void;
  onEarnXp: (amount: number) => void;
  onLoseHeart: () => void;
  onRestoreHearts: () => void;
}

interface CourseItem {
  id: string;
  title: string;
  nativeTitle: string;
  code: string;
  category: 'language' | 'stem';
  unitCount: number;
}

const APP_COURSES: CourseItem[] = [
  ...SMART_BOARD_LANGUAGES.map((l) => ({
    id: l.id,
    title: l.name,
    nativeTitle: l.nativeName,
    code: l.code,
    category: 'language' as const,
    unitCount: 12,
  })),
  {
    id: 'mathematics',
    title: 'Matematik',
    nativeTitle: '20 Ünite · Aritmetik, Cebir & Geometri',
    code: 'MAT',
    category: 'stem',
    unitCount: 20,
  },
  {
    id: 'chess',
    title: 'Satranç',
    nativeTitle: '12 Ünite · Taktik & Büyükusta',
    code: 'SAT',
    category: 'stem',
    unitCount: 12,
  },
];

const LANGUAGE_ONLY_COURSES = APP_COURSES.filter((c) => c.category === 'language');

const WEBAPP_STORAGE_KEY = 'm3lingo_webapp_profile_v2';

interface WebAppSavedData {
  onboarded: boolean;
  authMode: 'guest' | 'google';
  studentName: string;
  programMode: ProgramMode;
  dailyGoalLessons: number;
  activeTrackId: string;
  secondaryTrackId: string;
  completedIds: string[];
  aiLessons: WebAppLesson[];
  classCode: string;
  announcements: string[];
}

const DEFAULT_SAVED: WebAppSavedData = {
  onboarded: false,
  authMode: 'guest',
  studentName: 'Misafir Öğrenci',
  programMode: 'standard',
  dailyGoalLessons: 2,
  activeTrackId: 'english',
  secondaryTrackId: 'german',
  completedIds: [],
  aiLessons: [],
  classCode: 'M3-2026-A',
  announcements: [
    'Cuma günü 10 soruluk İşlem Önceliği maratonu başlıyor!',
    'Her tamamlanan ünite +25 XP ile sınıf tablosunu günceller.',
  ],
};

const QUICK_AI_LANGUAGES = ['Japonca', 'Latince', 'Norveççe', 'İtalyanca', 'Korece', 'İspanyolca'];

function GoogleMarkIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function M3LingoWebApp({
  isOpen,
  initialTab = 'home',
  initialTrackId,
  onClose,
  onOpenSmartBoard,
  mascotShape,
  mascotTheme,
  mascotMood,
  xp,
  streak,
  hearts,
  onChangeShape,
  onChangeTheme,
  onChangeMood,
  onSyncStatsFromCloud,
  onEarnXp,
  onLoseHeart,
  onRestoreHearts,
}: M3LingoWebAppProps) {
  const [darkApp, setDarkApp] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState<WebAppTab>(initialTab);
  const [cydSlot, setCydSlot] = useState<CydFocusSlot>('primary');
  const [coursePickerOpen, setCoursePickerOpen] = useState(false);
  const [courseSearch, setCourseSearch] = useState('');
  const [activeLesson, setActiveLesson] = useState<WebAppLesson | null>(null);

  // Firebase Auth State
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudSyncedAt, setCloudSyncedAt] = useState<string | null>(null);
  const cloudLoadedRef = useRef(false);

  const [saved, setSaved] = useState<WebAppSavedData>(() => {
    try {
      const raw = localStorage.getItem(WEBAPP_STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_SAVED, ...(JSON.parse(raw) as Partial<WebAppSavedData>) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SAVED;
  });

  // Subscribe to Firebase Google Auth
  useEffect(() => {
    const unsub = subscribeToAuth(async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);

      if (user && user.emailVerified) {
        try {
          const cloud = await fetchCloudProfile(user.uid);
          cloudLoadedRef.current = true;
          if (cloud) {
            const matchedShape = MASCOT_SHAPES.find((s) => s.id === cloud.mascotShape);
            if (matchedShape) onChangeShape(matchedShape.id);
            const matchedTheme = MASCOT_THEMES.find((t) => t.id === cloud.mascotThemeId);
            if (matchedTheme) onChangeTheme(matchedTheme);
            const matchedMood = MASCOT_MOODS.find((m) => m.id === cloud.mascotMood);
            if (matchedMood) onChangeMood(matchedMood.id);
            if (onSyncStatsFromCloud) {
              onSyncStatsFromCloud({ xp: cloud.xp, hearts: cloud.hearts });
            }
            setSaved((prev) => ({
              ...prev,
              onboarded: true,
              authMode: 'google',
              studentName: cloud.displayName,
              programMode: cloud.programMode,
              activeTrackId: cloud.primaryTrackId,
              secondaryTrackId: cloud.secondaryTrackId || 'german',
              dailyGoalLessons: cloud.dailyGoalLessons,
              completedIds: cloud.completedIds,
              classCode: cloud.classCode || 'M3-2026-A',
            }));
          } else {
            setSaved((prev) => ({
              ...prev,
              authMode: 'google',
              studentName: user.displayName || prev.studentName,
            }));
          }
          setCloudSyncedAt('Bulut senkronize');
        } catch (err) {
          console.error(err);
        }
      } else {
        cloudLoadedRef.current = false;
      }
    });
    return unsub;
  }, []);

  // Debounced save to Cloud Firestore when authenticated via Google
  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified || !saved.onboarded) {
      return;
    }
    const timer = window.setTimeout(() => {
      const safePrimary =
        saved.programMode === 'cyd' &&
        !LANGUAGE_ONLY_COURSES.some((l) => l.id === saved.activeTrackId)
          ? 'english'
          : saved.activeTrackId;
      const safeSecondary =
        saved.secondaryTrackId === safePrimary
          ? LANGUAGE_ONLY_COURSES.find((l) => l.id !== safePrimary)?.id ?? 'german'
          : saved.secondaryTrackId;

      saveCloudProfile(firebaseUser.uid, {
        displayName: saved.studentName || firebaseUser.displayName || 'Öğrenci',
        programMode: saved.programMode,
        primaryTrackId: safePrimary,
        secondaryTrackId: saved.programMode === 'cyd' ? safeSecondary : '',
        dailyGoalLessons: saved.dailyGoalLessons,
        xp,
        streak,
        hearts,
        mascotShape,
        mascotThemeId: mascotTheme.id,
        mascotMood,
        completedIds: saved.completedIds,
        classCode: saved.classCode,
      })
        .then(() => setCloudSyncedAt('Az önce eşitlendi'))
        .catch(() => setCloudSyncedAt('Eşitleme bekliyor'));
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [
    authReady,
    firebaseUser,
    saved.onboarded,
    saved.studentName,
    saved.programMode,
    saved.activeTrackId,
    saved.secondaryTrackId,
    saved.dailyGoalLessons,
    saved.completedIds,
    saved.classCode,
    xp,
    streak,
    hearts,
    mascotShape,
    mascotTheme.id,
    mascotMood,
  ]);

  // Sync external initial tab / course trigger when opening
  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    if (initialTrackId && APP_COURSES.some((c) => c.id === initialTrackId)) {
      setSaved((prev) => ({
        ...prev,
        onboarded: true,
        programMode:
          initialTrackId === 'mathematics' || initialTrackId === 'chess'
            ? 'standard'
            : prev.programMode,
        activeTrackId: initialTrackId,
      }));
      setCydSlot('primary');
    }
  }, [isOpen, initialTab, initialTrackId]);

  useEffect(() => {
    try {
      localStorage.setItem(WEBAPP_STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // ignore storage errors
    }
  }, [saved]);

  // Esc exits app overlay
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeLesson) {
          setActiveLesson(null);
        } else if (coursePickerOpen) {
          setCoursePickerOpen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, activeLesson, coursePickerOpen, onClose]);

  // AI Tutor Form State
  const [aiLang, setAiLang] = useState('Japonca');
  const [aiTopic, setAiTopic] = useState('Seyahat & İstasyon Diyalogları');
  const [aiLevel, setAiLevel] = useState('Başlangıç');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Classroom interactive state
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [announcementInput, setAnnouncementInput] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);

  const primaryCourse =
    APP_COURSES.find((c) => c.id === saved.activeTrackId) ?? APP_COURSES[0];
  const secondaryCourse =
    LANGUAGE_ONLY_COURSES.find(
      (c) => c.id === saved.secondaryTrackId && c.id !== primaryCourse.id
    ) ??
    LANGUAGE_ONLY_COURSES.find((c) => c.id !== primaryCourse.id) ??
    LANGUAGE_ONLY_COURSES[1];

  const isCydDual = saved.programMode === 'cyd' && primaryCourse.category === 'language';
  const displayedCourse =
    isCydDual && cydSlot === 'secondary' ? secondaryCourse : primaryCourse;

  const unitList = useMemo(
    () => getUnitListForTrack(displayedCourse.id),
    [displayedCourse.id]
  );

  const primaryCompletedCount = useMemo(
    () =>
      getUnitListForTrack(primaryCourse.id).filter((_, idx) =>
        saved.completedIds.includes(`${primaryCourse.id}-${idx}`)
      ).length,
    [primaryCourse.id, saved.completedIds]
  );

  const secondaryCompletedCount = useMemo(
    () =>
      getUnitListForTrack(secondaryCourse.id).filter((_, idx) =>
        saved.completedIds.includes(`${secondaryCourse.id}-${idx}`)
      ).length,
    [secondaryCourse.id, saved.completedIds]
  );

  const dailyDoneCount = Math.min(saved.dailyGoalLessons, saved.completedIds.length);
  const dailyPct = Math.min(
    100,
    Math.round((dailyDoneCount / Math.max(1, saved.dailyGoalLessons)) * 100)
  );

  const leaderboard = useMemo(() => {
    const base = [
      { id: 'st-1', name: 'Zeynep A.', xp: 1420, isSelf: false },
      { id: 'st-2', name: 'Emre K.', xp: 245, isSelf: false },
      { id: 'st-3', name: 'Elif T.', xp: 165, isSelf: false },
      {
        id: 'self',
        name: `${saved.studentName || 'Misafir Öğrenci'} (Sen)`,
        xp,
        isSelf: true,
      },
    ];
    return base.sort((a, b) => b.xp - a.xp);
  }, [saved.studentName, xp]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    playTapSfx(soundEnabled);
    try {
      const user = await signInWithGooglePopup();
      setSaved((prev) => ({
        ...prev,
        authMode: 'google',
        studentName: user.displayName || prev.studentName,
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google girişi tamamlanamadı.';
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Google giriş penceresi kapatıldı. Tekrar deneyebilirsiniz.');
      } else {
        setAuthError(msg);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGuestLogin = () => {
    playTapSfx(soundEnabled);
    setAuthError(null);
    setSaved((prev) => ({
      ...prev,
      authMode: 'guest',
      studentName: prev.studentName.trim() || 'Misafir Öğrenci',
      onboarded: true,
    }));
  };

  const handleSignOut = async () => {
    playTapSfx(soundEnabled);
    await signOutFirebase();
    setCloudSyncedAt(null);
    setSaved((prev) => ({
      ...prev,
      authMode: 'guest',
      onboarded: false,
    }));
  };

  const handleSelectProgramMode = (mode: ProgramMode) => {
    playTapSfx(soundEnabled);
    setSaved((prev) => {
      if (mode === 'cyd') {
        const nextPrimary = LANGUAGE_ONLY_COURSES.some((l) => l.id === prev.activeTrackId)
          ? prev.activeTrackId
          : 'english';
        const nextSecondary =
          prev.secondaryTrackId && prev.secondaryTrackId !== nextPrimary
            ? prev.secondaryTrackId
            : LANGUAGE_ONLY_COURSES.find((l) => l.id !== nextPrimary)?.id ?? 'german';
        return {
          ...prev,
          programMode: 'cyd',
          activeTrackId: nextPrimary,
          secondaryTrackId: nextSecondary,
        };
      }
      return { ...prev, programMode: 'standard' };
    });
    setCydSlot('primary');
  };

  const handleSelectCydLanguage = (slot: 1 | 2, langId: string) => {
    playTapSfx(soundEnabled);
    setSaved((prev) => {
      if (slot === 1) {
        const nextSec =
          langId === prev.secondaryTrackId ? prev.activeTrackId : prev.secondaryTrackId;
        return { ...prev, activeTrackId: langId, secondaryTrackId: nextSec };
      } else {
        const nextPrim =
          langId === prev.activeTrackId ? prev.secondaryTrackId : prev.activeTrackId;
        return { ...prev, activeTrackId: nextPrim, secondaryTrackId: langId };
      }
    });
  };

  const handleStartUnitLesson = (unitIndex: number) => {
    playTapSfx(soundEnabled);
    if (isCydDual && cydSlot === 'dual') {
      setActiveLesson(
        buildCydDualLesson(primaryCourse.id, secondaryCourse.id, unitIndex)
      );
      return;
    }
    setActiveLesson(
      buildLessonForUnit(
        displayedCourse.id,
        displayedCourse.title,
        unitIndex,
        unitList[unitIndex]
      )
    );
  };

  const handleCompleteLesson = (lessonId: string, earnedXp: number) => {
    onEarnXp(earnedXp);
    setSaved((prev) => ({
      ...prev,
      completedIds: prev.completedIds.includes(lessonId)
        ? prev.completedIds
        : [...prev.completedIds, lessonId],
    }));
  };

  const handleGenerateAiLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiLang.trim() || aiLoading) return;
    setAiLoading(true);
    setAiError(null);
    playTapSfx(soundEnabled);

    try {
      const resp = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: aiLang.trim(),
          topic: aiTopic.trim() || 'Günlük Konuşma',
          level: aiLevel,
        }),
      });
      const data = (await resp.json()) as {
        error?: string;
        lesson?: {
          title: string;
          hookTitle: string;
          storyIntro: string;
          visualAnchor: string;
          goldenRule: string;
          speakText: string;
          speechLang: string;
          matchPairs: { left: string; right: string }[];
          wordOrderTarget: string;
          wordOrderTokens: string[];
          quizPrompt: string;
          quizOptions: string[];
          quizCorrectIndex: number;
          quizExplanation: string;
        };
      };

      if (!resp.ok || !data.lesson) {
        setAiError(data.error || 'Ders üretilemedi. Lütfen tekrar deneyin.');
        return;
      }

      const raw = data.lesson;
      const generatedLesson: WebAppLesson = {
        id: `ai-${Date.now()}`,
        trackId: 'ai-custom',
        trackTitle: `${aiLang.trim()} (AI)`,
        unitIndex: 0,
        unitTitle: raw.title,
        kind: 'language',
        xpReward: 35,
        hookTitle: raw.hookTitle,
        storyIntro: raw.storyIntro,
        visualAnchor: raw.visualAnchor,
        goldenRule: raw.goldenRule,
        speakText: raw.speakText,
        speechLang: raw.speechLang,
        matchPairs: raw.matchPairs.map((p, i) => ({
          id: `ai-p-${i}`,
          left: p.left,
          right: p.right,
        })),
        wordOrderPrompt: `${aiLang.trim()} cümlesini sırayla oluşturun:`,
        wordOrderTokens: raw.wordOrderTokens,
        wordOrderTarget: raw.wordOrderTarget,
        quizPrompt: raw.quizPrompt,
        quizOptions: raw.quizOptions,
        quizCorrectIndex: raw.quizCorrectIndex,
        quizExplanation: raw.quizExplanation,
        isAiGenerated: true,
      };

      setSaved((prev) => ({
        ...prev,
        aiLessons: [generatedLesson, ...prev.aiLessons].slice(0, 12),
      }));
      setActiveLesson(generatedLesson);
    } catch {
      setAiError('Sunucuya bağlanılamadı. Lütfen bağlantınızı kontrol edin.');
    } finally {
      setAiLoading(false);
    }
  };

  // Material 3 Expressive surface palette
  const m3Container = darkApp
    ? 'bg-[#141D18] border-[#29352E] text-[#E6F1EA]'
    : 'bg-white border-[#D0DDD4] text-[#141E19]';
  const m3Tonal = darkApp
    ? 'bg-[#1A251F] border-[#2C3932]'
    : 'bg-[#EDF6F0] border-[#CFE0D5]';
  const m3ActivePill = darkApp
    ? 'bg-[#005136] text-[#B7F4D8]'
    : 'bg-[#B7F4D8] text-[#002114]';

  if (activeLesson) {
    return (
      <WebAppLessonPlayer
        lesson={activeLesson}
        darkApp={darkApp}
        mascotShape={mascotShape}
        mascotTheme={mascotTheme}
        hearts={hearts}
        streak={streak}
        totalXp={xp}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((s) => !s)}
        onLoseHeart={onLoseHeart}
        onRestoreHearts={onRestoreHearts}
        onCompleteLesson={handleCompleteLesson}
        onExit={() => setActiveLesson(null)}
      />
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="M3-Lingo Web Uygulaması"
      className={`fixed inset-0 z-50 flex flex-col overflow-hidden transition-colors duration-200 ${
        darkApp ? 'bg-[#0B120E] text-[#E6F1EA]' : 'bg-[#F3F9F5] text-[#141E19]'
      }`}
    >
      {/* Onboarding & Sign-In Gate (Google Sign-In + Misafir Girişi + Standart/ÇYD Dual Language) */}
      {!saved.onboarded ? (
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex items-center justify-center">
          <div
            className={`w-full max-w-[920px] rounded-[32px] border p-6 sm:p-9 space-y-7 ${m3Container}`}
          >
            {/* Header + Mascot Expressive Banner */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div
                  className="p-3 rounded-[28px] shrink-0"
                  style={{
                    background: `linear-gradient(145deg, ${mascotTheme.topColor}28, ${mascotTheme.bottomColor}18)`,
                  }}
                >
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood="HAPPY"
                    size={96}
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#00875A]">
                    Material 3 Expressive · M3-Lingo Web Uygulaması
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1 text-balance">
                    Hesabını seç, programını belirle ve öğrenmeye başla
                  </h2>
                  <p className="text-sm opacity-75 mt-1">
                    Google hesabınla ilerlemeni bulutta sakla veya misafir girişiyle anında başla.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Siteye dön"
                className="w-11 h-11 rounded-full border border-current/20 flex items-center justify-center cursor-pointer shrink-0 active:scale-95 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 1: Google Sign-In & Guest Account Card */}
            <div className={`rounded-[26px] border p-5 space-y-4 ${m3Tonal}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-display text-base font-bold">
                  1. Giriş Yöntemi (Google veya Misafir)
                </div>
                {firebaseUser && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00875A]">
                    <Cloud className="w-4 h-4" />
                    <span>Bağlı: {firebaseUser.email}</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleGoogleSignIn}
                  className={`min-h-[54px] px-5 py-3.5 rounded-full border font-display text-sm sm:text-base font-bold flex items-center justify-center gap-3 cursor-pointer transition-all active:scale-[0.98] ${
                    firebaseUser
                      ? 'bg-[#00875A] border-[#00875A] text-white'
                      : darkApp
                      ? 'bg-[#0B120E] border-[#2C3932] text-white hover:border-[#49E8A8]'
                      : 'bg-white border-[#C4D3C9] text-[#141E19] hover:border-[#00875A]'
                  }`}
                >
                  <GoogleMarkIcon />
                  <span>
                    {authBusy
                      ? 'Google Bağlanıyor...'
                      : firebaseUser
                      ? `Google Bağlı (${firebaseUser.displayName?.split(' ')[0] ?? 'Hesap'})`
                      : 'Google ile Giriş Yap'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTapSfx(soundEnabled);
                    setSaved((prev) => ({ ...prev, authMode: 'guest' }));
                  }}
                  className={`min-h-[54px] px-5 py-3.5 rounded-full border font-display text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 cursor-pointer transition-all active:scale-[0.98] ${
                    !firebaseUser && saved.authMode === 'guest'
                      ? 'bg-[#3F4DE8] border-[#3F4DE8] text-white'
                      : darkApp
                      ? 'bg-[#0B120E] border-[#2C3932] text-white'
                      : 'bg-white border-[#C4D3C9] text-[#141E19]'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Misafir Girişi (Hesapsız)</span>
                </button>
              </div>

              {authError && (
                <div className="rounded-2xl bg-[#FFDAD2] text-[#3D0600] px-4 py-3 text-xs font-semibold">
                  {authError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <label className="space-y-1 block">
                  <span className="text-xs font-semibold opacity-75">Görünen Adın</span>
                  <input
                    type="text"
                    value={saved.studentName}
                    onChange={(e) =>
                      setSaved((prev) => ({ ...prev, studentName: e.target.value }))
                    }
                    placeholder="Örn. Kerem"
                    className={`w-full px-4 py-2.5 rounded-2xl border text-sm font-medium focus:outline-none focus:border-[#00875A] ${
                      darkApp
                        ? 'bg-[#0B120E] border-[#2C3932] text-white'
                        : 'bg-white border-[#C4D3C9] text-[#141E19]'
                    }`}
                  />
                </label>

                <div className="space-y-1">
                  <span className="text-xs font-semibold opacity-75 block">
                    Günlük Hedef
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 4].map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        onClick={() =>
                          setSaved((prev) => ({ ...prev, dailyGoalLessons: goal }))
                        }
                        className={`py-2.5 rounded-full border font-mono text-xs sm:text-sm font-bold cursor-pointer transition-all active:scale-95 ${
                          saved.dailyGoalLessons === goal
                            ? 'bg-[#00875A] border-[#00875A] text-white'
                            : darkApp
                            ? 'bg-[#0B120E] border-[#2C3932]'
                            : 'bg-white border-[#C4D3C9]'
                        }`}
                      >
                        {goal} Ders
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Standart vs ÇYD Selection */}
            <div className="space-y-4">
              <div className="font-display text-base font-bold">
                2. Öğrenme Programını Seç (Standart mı, ÇYD mi?)
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => handleSelectProgramMode('standard')}
                  className={`rounded-[24px] border-2 p-5 text-left transition-all cursor-pointer active:scale-[0.98] ${
                    saved.programMode === 'standard'
                      ? 'border-[#00875A] bg-[#00875A]/10'
                      : m3Tonal
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold">Standart Program</span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        saved.programMode === 'standard'
                          ? 'bg-[#00875A] text-white'
                          : 'border border-current/30'
                      }`}
                    >
                      {saved.programMode === 'standard' && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                  <p className="text-xs opacity-80 mt-1.5 leading-relaxed">
                    Tek bir yabancı dil veya Matematik / Satranç parkuruna odaklanın.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectProgramMode('cyd')}
                  className={`rounded-[24px] border-2 p-5 text-left transition-all cursor-pointer active:scale-[0.98] ${
                    saved.programMode === 'cyd'
                      ? 'border-[#3F4DE8] bg-[#3F4DE8]/10'
                      : m3Tonal
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold">
                      ÇYD · Çift Yabancı Dil
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        saved.programMode === 'cyd'
                          ? 'bg-[#3F4DE8] text-white'
                          : 'border border-current/30'
                      }`}
                    >
                      {saved.programMode === 'cyd' && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                  <p className="text-xs opacity-80 mt-1.5 leading-relaxed">
                    İki yabancı dili aynı anda seçin; her iki dilde üniteler ve ÇYD karma dersleri açın.
                  </p>
                </button>
              </div>

              {/* Language / Track Picker based on Standart vs ÇYD */}
              {saved.programMode === 'standard' ? (
                <div className="space-y-2">
                  <div className="text-xs font-semibold opacity-75">
                    Tek Parkur Seç (12 Dil, Matematik veya Satranç)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {APP_COURSES.map((course) => {
                      const selected = saved.activeTrackId === course.id;
                      return (
                        <button
                          key={course.id}
                          type="button"
                          onClick={() => {
                            playTapSfx(soundEnabled);
                            setSaved((prev) => ({ ...prev, activeTrackId: course.id }));
                          }}
                          className={`p-3 rounded-2xl border text-left cursor-pointer transition-all active:scale-95 ${
                            selected
                              ? 'bg-[#00875A] border-[#00875A] text-white'
                              : m3Tonal
                          }`}
                        >
                          <div className="font-display text-sm font-bold truncate">
                            {course.title}
                          </div>
                          <div className="text-[11px] opacity-75 font-mono">
                            {course.unitCount} Ünite
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Language 1 Picker */}
                  <div className={`rounded-[24px] border p-4 space-y-2.5 ${m3Tonal}`}>
                    <div className="flex items-center justify-between text-xs font-bold text-[#00875A]">
                      <span>1. Yabancı Dil</span>
                      <span className="font-mono">{primaryCourse.title}</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {LANGUAGE_ONLY_COURSES.map((lang) => {
                        const isFirst = saved.activeTrackId === lang.id;
                        const isSecond = saved.secondaryTrackId === lang.id;
                        return (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => handleSelectCydLanguage(1, lang.id)}
                            className={`px-3 py-2.5 rounded-2xl border text-xs font-bold cursor-pointer transition-all active:scale-95 ${
                              isFirst
                                ? 'bg-[#00875A] border-[#00875A] text-white'
                                : isSecond
                                ? 'opacity-50 border-dashed border-current/30'
                                : darkApp
                                ? 'bg-[#0B120E] border-[#2C3932]'
                                : 'bg-white border-[#C4D3C9]'
                            }`}
                          >
                            {lang.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Language 2 Picker */}
                  <div className={`rounded-[24px] border p-4 space-y-2.5 ${m3Tonal}`}>
                    <div className="flex items-center justify-between text-xs font-bold text-[#3F4DE8]">
                      <span>2. Yabancı Dil</span>
                      <span className="font-mono">{secondaryCourse.title}</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {LANGUAGE_ONLY_COURSES.map((lang) => {
                        const isSecond = saved.secondaryTrackId === lang.id;
                        const isFirst = saved.activeTrackId === lang.id;
                        return (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => handleSelectCydLanguage(2, lang.id)}
                            className={`px-3 py-2.5 rounded-2xl border text-xs font-bold cursor-pointer transition-all active:scale-95 ${
                              isSecond
                                ? 'bg-[#3F4DE8] border-[#3F4DE8] text-white'
                                : isFirst
                                ? 'opacity-50 border-dashed border-current/30'
                                : darkApp
                                ? 'bg-[#0B120E] border-[#2C3932]'
                                : 'bg-white border-[#C4D3C9]'
                            }`}
                          >
                            {lang.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleGuestLogin}
                className="w-full py-4 px-6 rounded-full bg-[#00875A] hover:bg-[#006B47] text-white font-display text-lg font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
              >
                <span>
                  {firebaseUser
                    ? 'Google Hesabımla Başla'
                    : 'Misafir Olarak Uygulamayı Başlat'}
                </span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Material 3 Expressive Top App Bar */}
          <header
            className={`px-4 sm:px-6 h-16 border-b flex items-center justify-between gap-4 shrink-0 ${m3Container}`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={onClose}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs sm:text-sm font-semibold cursor-pointer shrink-0 active:scale-95 transition-transform ${m3Tonal}`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Siteye Dön</span>
              </button>

              <span className="font-display text-lg sm:text-xl font-bold whitespace-nowrap shrink-0">
                M3-Lingo
              </span>

              <button
                type="button"
                onClick={() => {
                  playTapSfx(soundEnabled);
                  setCoursePickerOpen(true);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-semibold cursor-pointer truncate max-w-[220px] sm:max-w-none active:scale-95 transition-transform ${m3ActivePill} border-transparent`}
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {isCydDual
                    ? `ÇYD: ${primaryCourse.code} + ${secondaryCourse.code}`
                    : primaryCourse.title}
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-70 shrink-0" />
              </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums">
                <span className="inline-flex items-center gap-1 text-[#FF6B2B]">
                  <Flame className="w-4 h-4 fill-[#FF6B2B]" />
                  <span>{streak}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[#00875A]">
                  <Sparkles className="w-4 h-4" />
                  <span>{xp} XP</span>
                </span>
                <button
                  type="button"
                  onClick={() => hearts < 3 && onRestoreHearts()}
                  title={hearts < 3 ? 'Canları yenile' : 'Tam Can'}
                  className="inline-flex items-center gap-1 text-[#E9355B] cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-[#E9355B]" />
                  <span>{hearts}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                aria-label={soundEnabled ? 'Ses efektlerini kapat' : 'Ses efektlerini aç'}
                className={`hidden sm:inline-flex w-10 h-10 rounded-full border items-center justify-center cursor-pointer ${m3Tonal}`}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#00875A]" />
                ) : (
                  <VolumeX className="w-4 h-4 opacity-60" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setDarkApp((d) => !d)}
                aria-label={darkApp ? 'Açık temaya geç' : 'Koyu temaya geç'}
                className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer ${m3Tonal}`}
              >
                {darkApp ? (
                  <Sun className="w-4 h-4 text-[#FFCF56]" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>
          </header>

          {/* Main App Body */}
          <div className="flex-1 min-h-0 flex overflow-hidden">
            {/* Material 3 Expressive Navigation Rail (Desktop) */}
            <nav
              aria-label="Uygulama menüsü"
              className={`hidden md:flex w-64 border-r p-4 flex-col justify-between shrink-0 ${m3Container}`}
            >
              <div className="space-y-2">
                {(
                  [
                    { id: 'home', label: 'Öğrenme Yolu', icon: BookOpen },
                    { id: 'ai', label: 'AI Öğretmen', icon: Wand2 },
                    { id: 'classroom', label: 'Sınıf Modu', icon: Users },
                    { id: 'profile', label: 'Maskot & Hesap', icon: User },
                  ] as { id: WebAppTab; label: string; icon: typeof BookOpen }[]
                ).map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        playTapSfx(soundEnabled);
                        setActiveTab(item.id);
                      }}
                      className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-full font-display text-sm font-bold cursor-pointer transition-all active:scale-[0.98] ${
                        active
                          ? m3ActivePill
                          : darkApp
                          ? 'text-[#BCCAC0] hover:bg-[#1E2923]'
                          : 'text-[#404B44] hover:bg-[#EDF6F0]'
                      }`}
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5 pt-4 border-t border-current/10">
                <div className={`rounded-[22px] border p-3.5 space-y-2 ${m3Tonal}`}>
                  <div className="flex items-center gap-2.5">
                    {firebaseUser?.photoURL ? (
                      <img
                        src={firebaseUser.photoURL}
                        alt={saved.studentName}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#00875A] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                        {(saved.studentName || 'M').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold truncate">
                        {saved.studentName}
                      </div>
                      <div className="text-[11px] opacity-75 truncate">
                        {firebaseUser ? 'Google Hesabı' : 'Misafir Oturumu'}
                      </div>
                    </div>
                  </div>

                  {!firebaseUser ? (
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={handleGoogleSignIn}
                      className="w-full py-2 px-3 rounded-full bg-white text-[#141E19] border border-[#C4D3C9] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:border-[#00875A]"
                    >
                      <GoogleMarkIcon />
                      <span>Google Bağla</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full py-2 px-3 rounded-full border border-current/20 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Çıkış Yap</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSmartBoard();
                  }}
                  className={`w-full flex items-center justify-center gap-2 px-3.5 py-3 rounded-full border text-xs font-bold cursor-pointer ${m3Tonal}`}
                >
                  <MonitorPlay className="w-4 h-4 text-[#3F4DE8] shrink-0" />
                  <span>Akıllı Tahta Modu</span>
                </button>
              </div>
            </nav>

            {/* Scrollable Stage + Companion */}
            <main className="flex-1 overflow-y-auto p-4 sm:p-7 pb-24 md:pb-8">
              <div className="max-w-[1040px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-6">
                  {/* TAB 1: LearnHomeScreen */}
                  {activeTab === 'home' && (
                    <>
                      {/* Material 3 Expressive Dynamic Hero Banner */}
                      <div
                        className="rounded-[32px] p-6 sm:p-7 text-white space-y-5"
                        style={{
                          background: `linear-gradient(135deg, ${mascotTheme.bottomColor}, #141E19 88%)`,
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="space-y-1">
                            <div className="text-xs font-semibold text-white/80">
                              {isCydDual
                                ? 'ÇYD Programı · Çift Yabancı Dil'
                                : `Standart Program · ${primaryCourse.nativeTitle}`}
                            </div>
                            <h1 className="font-display text-2xl sm:text-3xl font-bold">
                              {isCydDual
                                ? `${primaryCourse.title} & ${secondaryCourse.title}`
                                : primaryCourse.title}
                            </h1>
                            <p className="text-sm text-white/85 tabular-nums">
                              {isCydDual
                                ? `${primaryCourse.title}: ${primaryCompletedCount}/12 · ${secondaryCourse.title}: ${secondaryCompletedCount}/12`
                                : `${primaryCompletedCount} / ${unitList.length} ünite tamamlandı`}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleSelectProgramMode(
                                  saved.programMode === 'cyd' ? 'standard' : 'cyd'
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-display text-xs sm:text-sm font-bold cursor-pointer backdrop-blur-xs active:scale-95 transition-transform"
                            >
                              <ArrowLeftRight className="w-4 h-4" />
                              <span>
                                {saved.programMode === 'cyd' ? 'Standart’a Geç' : 'ÇYD’ye Geç'}
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setCoursePickerOpen(true)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#141E19] font-display text-xs sm:text-sm font-bold cursor-pointer hover:bg-[#E3FFF2] active:scale-95 transition-transform"
                            >
                              <Layers className="w-4 h-4" />
                              <span>{isCydDual ? 'Dilleri Seç' : 'Kurs Değiştir'}</span>
                            </button>
                          </div>
                        </div>

                        {/* Material 3 Expressive Dual-Language Switcher in ÇYD Mode */}
                        {isCydDual && (
                          <div
                            role="tablist"
                            aria-label="ÇYD Dil Seçimi"
                            className="p-1.5 rounded-full bg-black/25 grid grid-cols-3 gap-1.5"
                          >
                            <button
                              type="button"
                              role="tab"
                              aria-selected={cydSlot === 'primary'}
                              onClick={() => {
                                playTapSfx(soundEnabled);
                                setCydSlot('primary');
                              }}
                              className={`py-2.5 px-3 rounded-full font-display text-xs sm:text-sm font-bold cursor-pointer transition-all truncate ${
                                cydSlot === 'primary'
                                  ? 'bg-white text-[#141E19]'
                                  : 'text-white/85 hover:text-white'
                              }`}
                            >
                              1. {primaryCourse.title}
                            </button>
                            <button
                              type="button"
                              role="tab"
                              aria-selected={cydSlot === 'secondary'}
                              onClick={() => {
                                playTapSfx(soundEnabled);
                                setCydSlot('secondary');
                              }}
                              className={`py-2.5 px-3 rounded-full font-display text-xs sm:text-sm font-bold cursor-pointer transition-all truncate ${
                                cydSlot === 'secondary'
                                  ? 'bg-white text-[#141E19]'
                                  : 'text-white/85 hover:text-white'
                              }`}
                            >
                              2. {secondaryCourse.title}
                            </button>
                            <button
                              type="button"
                              role="tab"
                              aria-selected={cydSlot === 'dual'}
                              onClick={() => {
                                playTapSfx(soundEnabled);
                                setCydSlot('dual');
                              }}
                              className={`py-2.5 px-3 rounded-full font-display text-xs sm:text-sm font-bold cursor-pointer transition-all truncate ${
                                cydSlot === 'dual'
                                  ? 'bg-[#FFCF56] text-[#141E19]'
                                  : 'text-white/85 hover:text-white'
                              }`}
                            >
                              Çift Dil Karma
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Expressive Stepped Unit Path */}
                      <div className="space-y-3">
                        {unitList.map((unitTitle, idx) => {
                          const lessonKey =
                            isCydDual && cydSlot === 'dual'
                              ? `cyd-${primaryCourse.id}-${secondaryCourse.id}-${idx}`
                              : `${displayedCourse.id}-${idx}`;
                          const isCompleted = saved.completedIds.includes(lessonKey);
                          const prevKey =
                            isCydDual && cydSlot === 'dual'
                              ? `cyd-${primaryCourse.id}-${secondaryCourse.id}-${idx - 1}`
                              : `${displayedCourse.id}-${idx - 1}`;
                          const isNext =
                            !isCompleted &&
                            (idx === 0 || saved.completedIds.includes(prevKey));

                          return (
                            <div
                              key={unitTitle}
                              className={`rounded-[26px] border p-4 sm:p-5 flex items-center justify-between gap-4 transition-all ${
                                isNext ? 'border-[#00875A] ring-2 ring-[#00875A]/20' : ''
                              } ${m3Container}`}
                            >
                              <div className="flex items-center gap-4 min-w-0">
                                <div
                                  className={`w-13 h-13 rounded-[20px] font-mono text-base font-bold flex items-center justify-center shrink-0 tabular-nums ${
                                    isCompleted
                                      ? 'bg-[#00875A] text-white'
                                      : isNext
                                      ? 'bg-[#3F4DE8] text-white'
                                      : m3Tonal
                                  }`}
                                >
                                  {isCompleted ? (
                                    <Check className="w-6 h-6" />
                                  ) : (
                                    String(idx + 1).padStart(2, '0')
                                  )}
                                </div>

                                <div className="min-w-0">
                                  <div className="font-display text-base sm:text-lg font-bold truncate">
                                    {unitTitle}
                                  </div>
                                  <div className="text-xs opacity-70 mt-0.5">
                                    {isCydDual && cydSlot === 'dual'
                                      ? `${primaryCourse.title} + ${secondaryCourse.title} Karma Pratik (+40 XP)`
                                      : 'Hafıza Rehberi · Eşleştirme · Pratik · Kontrol Testi'}
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleStartUnitLesson(idx)}
                                className={`px-5 py-2.5 rounded-full font-display text-sm font-bold cursor-pointer shrink-0 transition-all active:scale-95 ${
                                  isCompleted
                                    ? `${m3Tonal} text-[#00875A]`
                                    : isNext
                                    ? 'bg-[#00875A] hover:bg-[#006B47] text-white'
                                    : 'bg-[#3F4DE8] hover:bg-[#313FD4] text-white'
                                }`}
                              >
                                {isCompleted ? 'Tekrar Çöz' : 'Başla'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* TAB 2: AI Tutor */}
                  {activeTab === 'ai' && (
                    <div className="space-y-6">
                      <div className={`rounded-[32px] border p-6 sm:p-7 space-y-5 ${m3Container}`}>
                        <div className="flex items-start gap-4">
                          <div className="w-13 h-13 rounded-[22px] bg-[#3F4DE8]/15 text-[#3F4DE8] flex items-center justify-center shrink-0">
                            <Wand2 className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#3F4DE8]">
                              AiTutorRepository · İstenen Her Dilde Anlık Ders
                            </div>
                            <h2 className="font-display text-2xl font-bold mt-0.5">
                              Yapay Zeka Öğretmen
                            </h2>
                            <p className="text-sm opacity-75 mt-1">
                              İstediğin dili, konuyu ve seviyeyi yaz; yapay zeka sana özel hafıza kancası, eşleştirme ve cümle kurma dersi oluştursun.
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {QUICK_AI_LANGUAGES.map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() => setAiLang(lang)}
                              className={`px-4 py-1.5 rounded-full border text-xs font-bold cursor-pointer transition-all active:scale-95 ${
                                aiLang === lang
                                  ? 'bg-[#3F4DE8] border-[#3F4DE8] text-white'
                                  : m3Tonal
                              }`}
                            >
                              {lang}
                            </button>
                          ))}
                        </div>

                        <form onSubmit={handleGenerateAiLesson} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label className="space-y-1.5 block">
                              <span className="text-xs font-semibold opacity-80">Hedef Dil</span>
                              <input
                                type="text"
                                required
                                value={aiLang}
                                onChange={(e) => setAiLang(e.target.value)}
                                placeholder="Örn. Latince, Korece, Felemenkçe"
                                className={`w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:border-[#3F4DE8] ${m3Tonal}`}
                              />
                            </label>

                            <label className="space-y-1.5 block">
                              <span className="text-xs font-semibold opacity-80">Seviye</span>
                              <select
                                value={aiLevel}
                                onChange={(e) => setAiLevel(e.target.value)}
                                className={`w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:border-[#3F4DE8] ${m3Tonal}`}
                              >
                                <option value="Başlangıç">Başlangıç (A1)</option>
                                <option value="Orta">Orta (B1)</option>
                                <option value="İleri">İleri (C1)</option>
                              </select>
                            </label>
                          </div>

                          <label className="space-y-1.5 block">
                            <span className="text-xs font-semibold opacity-80">Odak Konusu</span>
                            <input
                              type="text"
                              value={aiTopic}
                              onChange={(e) => setAiTopic(e.target.value)}
                              placeholder="Örn. Kafede sipariş, havaalanı, iş tanışması"
                              className={`w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:border-[#3F4DE8] ${m3Tonal}`}
                            />
                          </label>

                          {aiError && (
                            <div className="rounded-2xl bg-[#FFDAD2] text-[#3D0600] p-4 text-sm font-medium">
                              {aiError}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={aiLoading}
                            className="w-full py-4 px-6 rounded-full bg-[#3F4DE8] hover:bg-[#313FD4] disabled:opacity-60 text-white font-display text-base font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
                          >
                            <Sparkles className="w-5 h-5" />
                            <span>
                              {aiLoading
                                ? 'Ders Hazırlanıyor...'
                                : `${aiLang} İçin Canlı Ders Oluştur`}
                            </span>
                          </button>
                        </form>
                      </div>

                      {saved.aiLessons.length > 0 && (
                        <div className="space-y-3">
                          <h3 className="font-display text-lg font-bold">
                            Ürettiğin AI Dersleri ({saved.aiLessons.length})
                          </h3>
                          {saved.aiLessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className={`rounded-[24px] border p-4 flex items-center justify-between gap-4 ${m3Container}`}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-[#3F4DE8]">
                                  {lesson.trackTitle}
                                </div>
                                <div className="font-display font-bold truncate">
                                  {lesson.unitTitle}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => setActiveLesson(lesson)}
                                className="px-5 py-2.5 rounded-full bg-[#00875A] text-white font-display text-sm font-bold cursor-pointer shrink-0 active:scale-95 transition-transform"
                              >
                                Dersi Aç
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: Classroom Mode */}
                  {activeTab === 'classroom' && (
                    <div className="space-y-6">
                      <div className={`rounded-[32px] border p-6 space-y-5 ${m3Container}`}>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <div className="text-xs font-semibold text-[#00875A]">
                              ClassroomSection · Sınıf İçi Rekabet
                            </div>
                            <h2 className="font-display text-2xl font-bold mt-0.5">
                              Sınıf Kodu: <span className="font-mono">{saved.classCode}</span>
                            </h2>
                          </div>

                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!joinCodeInput.trim()) return;
                              setSaved((prev) => ({
                                ...prev,
                                classCode: joinCodeInput.trim().toUpperCase(),
                              }));
                              setJoinCodeInput('');
                            }}
                            className="flex items-center gap-2"
                          >
                            <input
                              type="text"
                              value={joinCodeInput}
                              onChange={(e) => setJoinCodeInput(e.target.value)}
                              placeholder="Yeni sınıf kodu..."
                              className={`px-4 py-2 rounded-full border text-sm font-mono uppercase w-40 ${m3Tonal}`}
                            />
                            <button
                              type="submit"
                              className="px-5 py-2 rounded-full bg-[#00875A] text-white text-sm font-bold cursor-pointer active:scale-95 transition-transform"
                            >
                              Katıl
                            </button>
                          </form>
                        </div>

                        <div className="space-y-2">
                          <div className="text-xs font-semibold opacity-75 flex items-center gap-1.5">
                            <Trophy className="w-4 h-4 text-[#FFB800]" />
                            <span>Canlı Sınıf XP Sıralaması</span>
                          </div>
                          <div
                            className={`rounded-[24px] border divide-y overflow-hidden ${
                              darkApp
                                ? 'border-[#2C3932] divide-[#2C3932]'
                                : 'border-[#D0DDD4] divide-[#E8F0EB]'
                            }`}
                          >
                            {leaderboard.map((row, idx) => (
                              <div
                                key={row.id}
                                className={`px-4 py-3.5 flex items-center justify-between text-sm ${
                                  row.isSelf
                                    ? darkApp
                                      ? 'bg-[#00875A]/20 font-bold'
                                      : 'bg-[#EDF6F0] font-bold'
                                    : ''
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="font-mono w-6 text-xs opacity-70 tabular-nums">
                                    #{idx + 1}
                                  </span>
                                  <span>{row.name}</span>
                                </div>
                                <span className="font-mono font-bold text-[#00875A] tabular-nums">
                                  {row.xp} XP
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3 pt-2">
                          <div className="text-xs font-semibold opacity-75">
                            Öğretmen Duyuruları
                          </div>
                          {saved.announcements.map((ann) => (
                            <div
                              key={ann}
                              className={`rounded-2xl border p-3.5 text-sm ${m3Tonal}`}
                            >
                              {ann}
                            </div>
                          ))}

                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!announcementInput.trim()) return;
                              setSaved((prev) => ({
                                ...prev,
                                announcements: [
                                  announcementInput.trim(),
                                  ...prev.announcements,
                                ].slice(0, 5),
                              }));
                              setAnnouncementInput('');
                            }}
                            className="flex gap-2"
                          >
                            <input
                              type="text"
                              value={announcementInput}
                              onChange={(e) => setAnnouncementInput(e.target.value)}
                              placeholder="Sınıfa yeni duyuru yaz..."
                              className={`flex-1 px-4 py-2.5 rounded-full border text-sm ${m3Tonal}`}
                            />
                            <button
                              type="submit"
                              aria-label="Duyuru gönder"
                              className="px-5 py-2.5 rounded-full bg-[#3F4DE8] text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
                            >
                              <Send className="w-4 h-4" />
                              <span>Paylaş</span>
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: Profile, Account (Google / Guest) & Mascot */}
                  {activeTab === 'profile' && (
                    <div className="space-y-6">
                      {/* Account Card (Google vs Guest) */}
                      <div className={`rounded-[32px] border p-6 space-y-4 ${m3Container}`}>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            {firebaseUser?.photoURL ? (
                              <img
                                src={firebaseUser.photoURL}
                                alt={saved.studentName}
                                referrerPolicy="no-referrer"
                                className="w-14 h-14 rounded-full object-cover shrink-0"
                              />
                            ) : (
                              <div className="w-14 h-14 rounded-full bg-[#00875A] text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
                                {(saved.studentName || 'M').slice(0, 1).toUpperCase()}
                              </div>
                            )}
                            <div>
                              <h2 className="font-display text-2xl font-bold">
                                {saved.studentName || 'Misafir Öğrenci'}
                              </h2>
                              <p className="text-xs sm:text-sm opacity-75">
                                {firebaseUser
                                  ? `Google Hesabı · ${firebaseUser.email}${cloudSyncedAt ? ` · ${cloudSyncedAt}` : ''}`
                                  : 'Misafir Girişi · Yerel Tarayıcı Kaydı'}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {!firebaseUser ? (
                              <button
                                type="button"
                                disabled={authBusy}
                                onClick={handleGoogleSignIn}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#141E19] border border-[#C4D3C9] hover:border-[#00875A] text-xs font-bold cursor-pointer active:scale-95 transition-transform"
                              >
                                <GoogleMarkIcon />
                                <span>
                                  {authBusy ? 'Bağlanıyor...' : 'Google ile Eşitle'}
                                </span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={handleSignOut}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-current/25 text-xs font-bold cursor-pointer active:scale-95 transition-transform"
                              >
                                <LogOut className="w-3.5 h-3.5" />
                                <span>Google’dan Çık</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                setSaved((prev) => ({ ...prev, onboarded: false }))
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-current/25 text-xs font-bold cursor-pointer active:scale-95 transition-transform"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Program / Kurulum</span>
                            </button>
                          </div>
                        </div>

                        {authError && (
                          <div className="rounded-2xl bg-[#FFDAD2] text-[#3D0600] px-4 py-3 text-xs font-semibold">
                            {authError}
                          </div>
                        )}
                      </div>

                      {/* Mascot Expressive Customizer */}
                      <div className={`rounded-[32px] border p-6 sm:p-7 space-y-6 ${m3Container}`}>
                        <div className="flex items-center gap-4">
                          <M3LingoMascotSvg
                            shape={mascotShape}
                            theme={mascotTheme}
                            mood={mascotMood}
                            size={86}
                          />
                          <div>
                            <div className="font-display text-xl font-bold">
                              Material 3 Expressive Maskot
                            </div>
                            <p className="text-xs opacity-75">
                              Tema rengin tüm uygulama yüzeylerini dinamik olarak renklendirir · {saved.completedIds.length} / 500 ders
                            </p>
                          </div>
                        </div>

                        {/* Shape picker */}
                        <div className="space-y-2">
                          <div className="text-xs font-semibold opacity-75">
                            Maskot Şekli (8 Expressive Form)
                          </div>
                          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                            {MASCOT_SHAPES.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => onChangeShape(item.id)}
                                className={`py-2.5 px-2 rounded-full border text-xs font-bold cursor-pointer transition-all active:scale-95 ${
                                  mascotShape === item.id
                                    ? 'bg-[#00875A] border-[#00875A] text-white'
                                    : m3Tonal
                                }`}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Color Theme picker */}
                        <div className="space-y-2">
                          <div className="text-xs font-semibold opacity-75">
                            Dinamik Renk Teması (7 Tema)
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {MASCOT_THEMES.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => onChangeTheme(item)}
                                className={`p-2.5 rounded-full border text-xs font-bold flex items-center gap-2 cursor-pointer transition-all active:scale-95 ${
                                  mascotTheme.id === item.id
                                    ? 'border-[#00875A] ring-2 ring-[#00875A]/30'
                                    : ''
                                } ${m3Tonal}`}
                              >
                                <span
                                  className="w-4 h-4 rounded-full shrink-0"
                                  style={{ backgroundColor: item.bottomColor }}
                                />
                                <span>{item.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Mood picker */}
                        <div className="space-y-2">
                          <div className="text-xs font-semibold opacity-75">
                            İfade (6 Ruh Hali)
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {MASCOT_MOODS.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => onChangeMood(item.id)}
                                className={`p-2.5 rounded-full border text-center text-xs font-bold cursor-pointer transition-all active:scale-95 ${
                                  mascotMood === item.id
                                    ? 'bg-[#3F4DE8] border-[#3F4DE8] text-white'
                                    : m3Tonal
                                }`}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Share Card */}
                      <div className="rounded-[32px] bg-[#141E19] text-white p-6 flex flex-wrap items-center justify-between gap-4 border border-[#2D3832]">
                        <div>
                          <div className="text-xs font-semibold text-[#49E8A8]">
                            StreakShareScreen · Başarı Kartın
                          </div>
                          <div className="font-display text-xl font-bold mt-0.5 tabular-nums">
                            {streak} Günlük Seri · {xp} Toplam XP
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const txt = `M3-Lingo · ${saved.studentName}: ${streak} Günlük Seri, ${xp} XP, ${saved.completedIds.length} tamamlanan ders!`;
                            if (navigator.clipboard) {
                              navigator.clipboard.writeText(txt).then(() => {
                                setCopiedShare(true);
                                window.setTimeout(() => setCopiedShare(false), 2000);
                              });
                            }
                          }}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#49E8A8] text-[#002114] font-display text-sm font-bold cursor-pointer active:scale-95 transition-transform"
                        >
                          {copiedShare ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Share2 className="w-4 h-4" />
                          )}
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copiedShare ? 'Kopyalandı' : 'Kartı Kopyala'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Companion Panel (Desktop) */}
                <aside className="lg:col-span-4 space-y-4">
                  <div className={`rounded-[32px] border p-5 text-center space-y-3 ${m3Container}`}>
                    <div className="flex justify-center">
                      <M3LingoMascotSvg
                        shape={mascotShape}
                        theme={mascotTheme}
                        mood={mascotMood}
                        size={132}
                      />
                    </div>
                    <div>
                      <div className="font-display text-lg font-bold">
                        {saved.studentName || 'Misafir Öğrenci'}
                      </div>
                      <p className="text-xs opacity-70 mt-0.5">
                        {saved.programMode === 'cyd'
                          ? `ÇYD (${primaryCourse.title} + ${secondaryCourse.title})`
                          : `Standart · ${primaryCourse.title}`}{' '}
                        · {mascotTheme.label}
                      </p>
                    </div>

                    <div className={`rounded-[22px] border p-4 space-y-2 text-left ${m3Tonal}`}>
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="inline-flex items-center gap-1.5">
                          <GraduationCap className="w-4 h-4 text-[#00875A]" />
                          <span>Günlük Hedef</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#00875A]">
                          {dailyDoneCount} / {saved.dailyGoalLessons} Ders
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-black/10 overflow-hidden">
                        <div
                          className="h-full bg-[#00875A] rounded-full transition-all duration-300"
                          style={{ width: `${dailyPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={`rounded-[32px] border p-5 space-y-3 ${m3Container}`}>
                    <div className="flex items-center justify-between text-sm font-bold">
                      <span>500 Ders İlerlemesi</span>
                      <span className="font-mono text-[#3F4DE8] tabular-nums">
                        {saved.completedIds.length} / 500
                      </span>
                    </div>
                    <p className="text-xs opacity-75 leading-relaxed">
                      {firebaseUser
                        ? 'Google hesabın bağlı; tüm dersler, ÇYD dil seçimlerin ve XP Cloud Firestore’a kaydedilir.'
                        : 'Misafir oturumu aktif; ilerlemen yerel olarak saklanır. Dilediğinde Google ile eşitleyebilirsin.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('ai')}
                      className="w-full py-3 px-4 rounded-full bg-[#3F4DE8]/10 text-[#3F4DE8] font-display text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#3F4DE8]/15 active:scale-95 transition-transform"
                    >
                      <Plus className="w-4 h-4" />
                      <span>AI Öğretmen ile Özel Ders Aç</span>
                    </button>
                  </div>
                </aside>
              </div>
            </main>
          </div>

          {/* Mobile Thumb-Zone Bottom Navigation Bar with M3 Expressive Active Indicator */}
          <nav
            aria-label="Mobil uygulama gezinmesi"
            className={`md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 border-t grid grid-cols-4 items-center px-2 ${m3Container}`}
          >
            {(
              [
                { id: 'home', label: 'Öğren', icon: BookOpen },
                { id: 'ai', label: 'AI Öğretmen', icon: Wand2 },
                { id: 'classroom', label: 'Sınıf', icon: Users },
                { id: 'profile', label: 'Profil', icon: User },
              ] as { id: WebAppTab; label: string; icon: typeof BookOpen }[]
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTapSfx(soundEnabled);
                    setActiveTab(tab.id);
                  }}
                  className="h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                >
                  <span
                    className={`px-4 py-1 rounded-full transition-colors ${
                      active ? m3ActivePill : 'opacity-70'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className={`text-[11px] leading-none ${active ? 'font-bold' : 'opacity-70'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* CoursePickerSheet Modal (Supports Standart & ÇYD 2-Language Picker) */}
          {coursePickerOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Kurs ve Program Seçici"
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6"
              onClick={() => setCoursePickerOpen(false)}
            >
              <div
                className={`w-full max-w-[700px] max-h-[88vh] rounded-t-[32px] sm:rounded-[32px] border p-5 sm:p-6 flex flex-col gap-4 ${m3Container}`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#00875A]">
                      CoursePickerSheet · Program & Kurs Seçimi
                    </div>
                    <h3 className="font-display text-xl font-bold">
                      Standart veya ÇYD (2 Dil) Seçin
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCoursePickerOpen(false)}
                    aria-label="Kurs seçiciyi kapat"
                    className="w-10 h-10 rounded-full border border-current/20 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Program Mode Toggle */}
                <div className={`p-1 rounded-full border grid grid-cols-2 gap-1 ${m3Tonal}`}>
                  <button
                    type="button"
                    onClick={() => handleSelectProgramMode('standard')}
                    className={`py-2 rounded-full font-display text-xs sm:text-sm font-bold cursor-pointer ${
                      saved.programMode === 'standard'
                        ? 'bg-[#00875A] text-white'
                        : 'opacity-75'
                    }`}
                  >
                    Standart (Tek Parkur)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectProgramMode('cyd')}
                    className={`py-2 rounded-full font-display text-xs sm:text-sm font-bold cursor-pointer ${
                      saved.programMode === 'cyd'
                        ? 'bg-[#3F4DE8] text-white'
                        : 'opacity-75'
                    }`}
                  >
                    ÇYD (2 Yabancı Dil)
                  </button>
                </div>

                {saved.programMode === 'standard' ? (
                  <>
                    <div className="relative">
                      <Search className="w-4 h-4 opacity-50 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={courseSearch}
                        onChange={(e) => setCourseSearch(e.target.value)}
                        placeholder="Dil veya parkur ara (ör. Japonca, Matematik)..."
                        className={`w-full pl-10 pr-4 py-2.5 rounded-full border text-sm ${m3Tonal}`}
                      />
                    </div>

                    <div className="overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5 pr-1">
                      {APP_COURSES.filter((c) => {
                        const q = courseSearch.trim().toLowerCase();
                        if (!q) return true;
                        return (
                          c.title.toLowerCase().includes(q) ||
                          c.nativeTitle.toLowerCase().includes(q)
                        );
                      }).map((c) => {
                        const active = c.id === primaryCourse.id;
                        const done = saved.completedIds.filter((id) =>
                          id.startsWith(`${c.id}-`)
                        ).length;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              playTapSfx(soundEnabled);
                              setSaved((prev) => ({ ...prev, activeTrackId: c.id }));
                              setCoursePickerOpen(false);
                              setActiveTab('home');
                            }}
                            className={`p-3.5 rounded-[22px] border text-left flex items-center justify-between gap-2 cursor-pointer transition-all active:scale-95 ${
                              active ? 'bg-[#00875A] border-[#00875A] text-white' : m3Tonal
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="font-display text-base font-bold truncate">
                                {c.title}
                              </div>
                              <div className="text-xs opacity-75 truncate">{c.nativeTitle}</div>
                            </div>
                            <span className="font-mono text-xs font-bold tabular-nums shrink-0">
                              {done}/{c.unitCount}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4 pr-1">
                    <div className={`rounded-[24px] border p-4 space-y-2.5 ${m3Tonal}`}>
                      <div className="flex items-center justify-between text-xs font-bold text-[#00875A]">
                        <span>1. Dil Seçimi</span>
                        <span className="font-mono">{primaryCourse.title}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {LANGUAGE_ONLY_COURSES.map((lang) => (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => handleSelectCydLanguage(1, lang.id)}
                            className={`px-3 py-2 rounded-2xl border text-xs font-bold cursor-pointer ${
                              saved.activeTrackId === lang.id
                                ? 'bg-[#00875A] border-[#00875A] text-white'
                                : darkApp
                                ? 'bg-[#0B120E] border-[#2C3932]'
                                : 'bg-white border-[#C4D3C9]'
                            }`}
                          >
                            {lang.title}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={`rounded-[24px] border p-4 space-y-2.5 ${m3Tonal}`}>
                      <div className="flex items-center justify-between text-xs font-bold text-[#3F4DE8]">
                        <span>2. Dil Seçimi</span>
                        <span className="font-mono">{secondaryCourse.title}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {LANGUAGE_ONLY_COURSES.map((lang) => (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => handleSelectCydLanguage(2, lang.id)}
                            className={`px-3 py-2 rounded-2xl border text-xs font-bold cursor-pointer ${
                              saved.secondaryTrackId === lang.id
                                ? 'bg-[#3F4DE8] border-[#3F4DE8] text-white'
                                : darkApp
                                ? 'bg-[#0B120E] border-[#2C3932]'
                                : 'bg-white border-[#C4D3C9]'
                            }`}
                          >
                            {lang.title}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCoursePickerOpen(false);
                        setActiveTab('home');
                      }}
                      className="sm:col-span-2 py-3.5 rounded-full bg-[#3F4DE8] text-white font-display text-sm font-bold cursor-pointer"
                    >
                      ÇYD ({primaryCourse.title} + {secondaryCourse.title}) ile Devam Et
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
