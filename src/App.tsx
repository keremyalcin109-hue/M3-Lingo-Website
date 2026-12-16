/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppErrorBoundary } from './components/AppErrorBoundary';
import { AppPlayground } from './components/AppPlayground';
import { AppShowcaseAndInstall } from './components/AppShowcaseAndInstall';
import { CurriculumCatalog } from './components/CurriculumCatalog';
import { FeaturesAndFooter } from './components/FeaturesAndFooter';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { M3LingoWebApp, WebAppTab } from './components/M3LingoWebApp';
import { MascotCustomizer } from './components/MascotCustomizer';
import { SmartBoardMode } from './components/SmartBoardMode';
import {
  MASCOT_THEMES,
  MascotMoodId,
  MascotShapeId,
  MascotThemeOption,
} from './data/m3LingoData';

const STATE_KEY = 'm3lingo_web_state_v1';

interface SavedWebState {
  shape: MascotShapeId;
  themeId: string;
  mood: MascotMoodId;
  xp: number;
  streak: number;
  hearts: number;
}

export default function App() {
  const [shape, setShape] = useState<MascotShapeId>('COOKIE');
  const [theme, setTheme] = useState<MascotThemeOption>(MASCOT_THEMES[0]);
  const [mood, setMood] = useState<MascotMoodId>('HAPPY');
  const [xp, setXp] = useState(120);
  const [streak] = useState(7);
  const [hearts, setHearts] = useState(3);
  const [smartBoardOpen, setSmartBoardOpen] = useState(false);
  const [webAppOpen, setWebAppOpen] = useState(false);
  const [webAppTab, setWebAppTab] = useState<WebAppTab>('home');
  const [webAppTrackId, setWebAppTrackId] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<SavedWebState>;
      if (parsed.shape) setShape(parsed.shape);
      if (parsed.themeId) {
        const found = MASCOT_THEMES.find((t) => t.id === parsed.themeId);
        if (found) setTheme(found);
      }
      if (parsed.mood) setMood(parsed.mood);
      if (typeof parsed.xp === 'number') setXp(parsed.xp);
      if (typeof parsed.hearts === 'number') setHearts(parsed.hearts);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      const payload: SavedWebState = {
        shape,
        themeId: theme.id,
        mood,
        xp,
        streak,
        hearts,
      };
      localStorage.setItem(STATE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [shape, theme.id, mood, xp, streak, hearts]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openWebApp = (tab: WebAppTab = 'home', trackId?: string) => {
    if (trackId === 'custom') {
      setWebAppTab('ai');
      setWebAppTrackId(undefined);
    } else {
      setWebAppTab(tab);
      setWebAppTrackId(trackId);
    }
    setWebAppOpen(true);
  };

  return (
    <AppErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F6FBF8] text-[#141E19]">
      <Header onTryPlayground={() => openWebApp('home')} />
      <main className="flex-1">
        <Hero
          mascotShape={shape}
          mascotTheme={theme}
          mascotMood={mood}
          xp={xp}
          streak={streak}
          hearts={hearts}
          onTryPlayground={() => openWebApp('home')}
          onJumpToMascot={() => scrollToSection('maskot')}
          onOpenSmartBoard={() => setSmartBoardOpen(true)}
        />
        <AppPlayground
          mascotShape={shape}
          mascotTheme={theme}
          xp={xp}
          streak={streak}
          hearts={hearts}
          onEarnXp={(amount) => setXp((prev) => prev + amount)}
          onLoseHeart={() => setHearts((prev) => Math.max(1, prev - 1))}
          onRestoreHearts={() => setHearts(3)}
        />
        <SmartBoardMode
          isOpen={smartBoardOpen}
          onOpen={() => setSmartBoardOpen(true)}
          onClose={() => setSmartBoardOpen(false)}
          mascotShape={shape}
          mascotTheme={theme}
        />
        <M3LingoWebApp
          isOpen={webAppOpen}
          initialTab={webAppTab}
          initialTrackId={webAppTrackId}
          onClose={() => setWebAppOpen(false)}
          onOpenSmartBoard={() => setSmartBoardOpen(true)}
          mascotShape={shape}
          mascotTheme={theme}
          mascotMood={mood}
          xp={xp}
          streak={streak}
          hearts={hearts}
          onChangeShape={setShape}
          onChangeTheme={setTheme}
          onChangeMood={setMood}
          onSyncStatsFromCloud={({ xp: cloudXp, hearts: cloudHearts }) => {
            setXp(cloudXp);
            setHearts(cloudHearts);
          }}
          onEarnXp={(amount) => setXp((prev) => prev + amount)}
          onLoseHeart={() => setHearts((prev) => Math.max(1, prev - 1))}
          onRestoreHearts={() => setHearts(3)}
        />
        <CurriculumCatalog
          onJumpToPlayground={(trackId) => openWebApp('home', trackId)}
        />
        <MascotCustomizer
          shape={shape}
          theme={theme}
          mood={mood}
          onChangeShape={setShape}
          onChangeTheme={setTheme}
          onChangeMood={setMood}
        />
        <AppShowcaseAndInstall
          mascotShape={shape}
          mascotTheme={theme}
          xp={xp}
          streak={streak}
          onOpenWebApp={(tab) => openWebApp(tab)}
        />
        <FeaturesAndFooter
          mascotShape={shape}
          mascotTheme={theme}
          mascotMood={mood}
          xp={xp}
          streak={streak}
        />
      </main>
    </div>
    </AppErrorBoundary>
  );
}
