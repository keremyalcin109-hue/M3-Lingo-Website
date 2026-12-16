import { useState } from 'react';
import { Check, Copy, Flame, Heart, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { MascotShapeId, MascotThemeOption } from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';

import { WebAppTab } from './M3LingoWebApp';

interface AppShowcaseAndInstallProps {
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
  xp: number;
  streak: number;
  onOpenWebApp: (tab: WebAppTab) => void;
}

type ScreenId = 'home' | 'ai' | 'classroom' | 'onboarding';

const SCREEN_TABS: { id: ScreenId; label: string; file: string; summary: string }[] = [
  {
    id: 'home',
    label: 'Ana Akış',
    file: 'LearnHomeScreen.kt',
    summary: 'Günlük seri, can sayacı, aktif ünite düğümleri ve tek dokunuşla maskot özelleştirme.',
  },
  {
    id: 'ai',
    label: 'AI Öğretmen',
    file: 'AiTutorRepository.kt',
    summary: 'Yapay zeka desteğiyle kullanıcının seviye ve sınıfına özel çalışma kartları ve pratik cümleler.',
  },
  {
    id: 'classroom',
    label: 'Sınıf Modu',
    file: 'ClassroomSection.kt',
    summary: 'Katılım koduyla sınıfa bağlanma, öğretmen duyuruları ve sınıf içi XP liderlik tablosu.',
  },
  {
    id: 'onboarding',
    label: 'Kişiselleştirme',
    file: 'OnboardingScreen.kt',
    summary: 'Hedef parkur seçimi, sınıf/seviye belirleme ve misafir ya da Google ile hızlı başlangıç.',
  },
];

export function AppShowcaseAndInstall({
  mascotShape,
  mascotTheme,
  xp,
  streak,
  onOpenWebApp,
}: AppShowcaseAndInstallProps) {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const cloneCommand =
    'git clone https://github.com/keremyalcin109-hue/M3-Lingo.git && cd M3-Lingo && ./gradlew assembleDebug';

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cloneCommand).then(() => {
        setCopiedCmd(true);
        window.setTimeout(() => setCopiedCmd(false), 2000);
      });
    }
  };

  const currentTab = SCREEN_TABS.find((t) => t.id === activeScreen) ?? SCREEN_TABS[0];

  return (
    <section id="ekranlar" className="py-16 sm:py-24 bg-white border-b border-[#BECAC2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive Screen Switcher + Quickstart */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#00875A] mb-2">
                Android Uygulama Ekranları & Kurulum
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141E19] text-balance">
                Uygulama akışını inceleyin ve Android Studio’da çalıştırın
              </h2>
              <p className="mt-3 text-base text-[#404B44] leading-relaxed">
                M3-Lingo; öğrenci başlangıcından AI pratik kartlarına, sınıf içi rekabetten çevrimdışı misafir moduna kadar tüm ekranlarıyla açık kaynaklıdır.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {SCREEN_TABS.map((tab) => {
                const active = tab.id === activeScreen;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveScreen(tab.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#141E19] text-white border-[#141E19]'
                        : 'bg-[#F6FBF8] text-[#141E19] border-[#BECAC2] hover:border-[#00875A]'
                    }`}
                  >
                    <div className="font-display text-sm font-bold">{tab.label}</div>
                    <div
                      className={`font-mono text-[11px] mt-0.5 ${
                        active ? 'text-[#49E8A8]' : 'text-[#404B44]'
                      }`}
                    >
                      {tab.file}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#EFF6F1] border border-[#BECAC2] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#404B44] flex-1">
                <strong className="text-[#141E19]">{currentTab.label}:</strong> {currentTab.summary}
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenWebApp(
                    activeScreen === 'onboarding' ? 'profile' : activeScreen
                  )
                }
                className="px-4 py-2 rounded-xl bg-[#00875A] hover:bg-[#006B47] text-white text-xs font-semibold cursor-pointer shrink-0"
              >
                Bu Ekranı Web’de Aç
              </button>
            </div>

            {/* Build / Clone Block */}
            <div className="bg-[#141E19] text-white rounded-xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-[#BCCAC0]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-[#49E8A8]" />
                  <span>Android Debug APK Derleme</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#49E8A8] hover:underline cursor-pointer"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono text-xs text-[#DFEAE3] overflow-x-auto leading-relaxed">
                <code>{cloneCommand}</code>
              </pre>
            </div>
          </div>

          {/* Right: Android Screen Frame Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[360px] bg-[#141E19] rounded-[34px] p-3 border border-[#3D4942]">
              <div className="bg-[#F6FBF8] rounded-[26px] p-5 min-h-[470px] flex flex-col justify-between text-[#141E19]">
                {/* App Top Status */}
                <div className="flex items-center justify-between pb-3 border-b border-[#BECAC2]">
                  <span className="font-display font-bold text-base text-[#141E19]">
                    M3-Lingo
                  </span>
                  <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
                    <span className="inline-flex items-center gap-1 text-[#FF6B2B]">
                      <Flame className="w-3.5 h-3.5 fill-[#FF6B2B]" />
                      <span>{streak}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#00875A]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{xp}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#E9355B]">
                      <Heart className="w-3.5 h-3.5 fill-[#E9355B]" />
                      <span>3</span>
                    </span>
                  </div>
                </div>

                {/* Dynamic Screen Body */}
                <div className="py-4 flex-1 flex flex-col justify-center">
                  {activeScreen === 'home' && (
                    <div className="space-y-4">
                      <div className="bg-[#EFF6F1] border border-[#BECAC2] rounded-2xl p-4 flex items-center gap-3">
                        <M3LingoMascotSvg
                          shape={mascotShape}
                          theme={mascotTheme}
                          mood="HAPPY"
                          size={68}
                          interactive={false}
                        />
                        <div>
                          <div className="font-display font-bold text-sm">Bugünkü Hedefin</div>
                          <div className="text-xs text-[#404B44] mt-0.5">
                            Ünite 1 · Temel Selamlaşma & İşlem Önceliği
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="bg-[#00875A] text-white rounded-xl p-3.5 flex items-center justify-between">
                          <div>
                            <div className="font-display font-bold text-sm">Ders 1: Merhaba De</div>
                            <div className="text-[11px] text-[#B7F4D8]">Hafıza Rehberi + 4 Alıştırma</div>
                          </div>
                          <span className="font-mono text-xs font-bold">+25 XP</span>
                        </div>
                        <div className="bg-white border border-[#BECAC2] rounded-xl p-3.5 flex items-center justify-between">
                          <div>
                            <div className="font-display font-bold text-sm">Matematik · 20 Ünite</div>
                            <div className="text-[11px] text-[#404B44]">İşlem Önceliğinden Pisagor’a</div>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#3F4DE8]">80+ Ders</span>
                        </div>
                        <div className="bg-white border border-[#BECAC2] rounded-xl p-3.5 flex items-center justify-between">
                          <div>
                            <div className="font-display font-bold text-sm">Satranç · 12 Ünite</div>
                            <div className="text-[11px] text-[#404B44]">Koridor Matı & Büyükusta Finali</div>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#0D9488]">48+ Ders</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeScreen === 'ai' && (
                    <div className="space-y-3.5">
                      <div className="bg-[#E0E2FF] text-[#000B62] rounded-xl p-3.5">
                        <div className="text-xs font-semibold">Canlı Pratik Üretici · Yapay Zeka</div>
                        <div className="font-display font-bold text-base mt-0.5">
                          Japonca Seyahat Kartları
                        </div>
                      </div>
                      <div className="bg-white border border-[#BECAC2] rounded-xl p-3.5 space-y-2 text-xs">
                        <div className="flex justify-between font-medium">
                          <span className="font-mono text-[#00875A]">Sumimasen</span>
                          <span className="text-[#404B44]">Affedersiniz</span>
                        </div>
                        <div className="flex justify-between font-medium pt-2 border-t border-[#E8F0EB]">
                          <span className="font-mono text-[#00875A]">Arigatou gozaimasu</span>
                          <span className="text-[#404B44]">Çok teşekkürler</span>
                        </div>
                        <div className="flex justify-between font-medium pt-2 border-t border-[#E8F0EB]">
                          <span className="font-mono text-[#00875A]">Eki wa doko desu ka?</span>
                          <span className="text-[#404B44]">İstasyon nerede?</span>
                        </div>
                      </div>
                      <p className="text-xs text-[#404B44] leading-relaxed">
                        İstediğiniz dil, sınıf seviyesi ve odak konusunu yazarak anlık çalışma kartı üretebilirsiniz.
                      </p>
                    </div>
                  )}

                  {activeScreen === 'classroom' && (
                    <div className="space-y-3">
                      <div className="bg-[#EFF6F1] border border-[#BECAC2] rounded-xl p-3.5 flex items-center justify-between">
                        <div>
                          <div className="text-xs text-[#404B44]">Sınıf Kodu</div>
                          <div className="font-mono font-bold text-sm">M3-2026-A</div>
                        </div>
                        <span className="text-xs font-semibold text-[#00875A]">24 Öğrenci</span>
                      </div>
                      <div className="bg-white border border-[#BECAC2] rounded-xl divide-y divide-[#E8F0EB] text-xs">
                        <div className="p-3 flex justify-between font-semibold">
                          <span>1. Zeynep A.</span>
                          <span className="font-mono text-[#00875A] tabular-nums">1.420 XP</span>
                        </div>
                        <div className="p-3 flex justify-between font-semibold">
                          <span>2. Kerem Y.</span>
                          <span className="font-mono text-[#00875A] tabular-nums">{xp} XP</span>
                        </div>
                        <div className="p-3 flex justify-between text-[#404B44]">
                          <span>3. Emre K.</span>
                          <span className="font-mono tabular-nums">95 XP</span>
                        </div>
                      </div>
                      <div className="bg-[#FFF0E5] text-[#3D0600] rounded-xl p-3 text-xs">
                        <strong>Duyuru:</strong> Cuma günü 10 soruluk İşlem Önceliği maratonu başlıyor!
                      </div>
                    </div>
                  )}

                  {activeScreen === 'onboarding' && (
                    <div className="space-y-4 text-center">
                      <M3LingoMascotSvg
                        shape={mascotShape}
                        theme={mascotTheme}
                        mood="CURIOUS"
                        size={108}
                        interactive={false}
                      />
                      <div className="font-display text-lg font-bold">
                        Bugün ne öğrenmek istersin?
                      </div>
                      <div className="space-y-2 text-left text-xs font-semibold">
                        <div className="bg-[#B7F4D8] text-[#002114] rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                          <span>Dünya Dilleri (12+ Dil)</span>
                          <Check className="w-4 h-4" />
                        </div>
                        <div className="bg-white border border-[#BECAC2] rounded-xl px-3.5 py-2.5">
                          Matematik & Zihinden İşlem
                        </div>
                        <div className="bg-white border border-[#BECAC2] rounded-xl px-3.5 py-2.5">
                          Satranç Taktikleri
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] text-[#404B44]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00875A]" />
                        <span>Google ile Giriş veya Misafir Modu</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#BECAC2] text-center font-mono text-[11px] text-[#404B44]">
                  {currentTab.file}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
