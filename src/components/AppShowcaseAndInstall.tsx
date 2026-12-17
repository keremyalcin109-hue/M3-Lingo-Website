import { useState } from 'react';
import { Award, Check, Flame, Heart, ShieldCheck } from 'lucide-react';
import { MascotShapeId, MascotThemeOption } from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';
import { WebAppTab } from './M3LingoWebApp';
import conversationPhoto from '../assets/images/method_conversation_session_1797342806002.jpg';

interface AppShowcaseAndInstallProps {
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
  xp: number;
  streak: number;
  onOpenWebApp: (tab: WebAppTab) => void;
}

type ScreenId = 'home' | 'ai' | 'classroom' | 'onboarding';

const SCREEN_TABS: { id: ScreenId; label: string; caption: string; summary: string }[] = [
  {
    id: 'home',
    label: 'Ana Ekran',
    caption: 'Günlük ders haritası',
    summary: 'Günlük seri, can sayacı, açık ünite düğümleri ve tek dokunuşla maskot özelleştirme.',
  },
  {
    id: 'ai',
    label: 'Kişisel Ders',
    caption: 'İstediğin dilde pratik',
    summary: 'Seçtiğin dil ve seviyeye uygun konuşma kartları, kelime dizme ve telaffuz egzersizleri.',
  },
  {
    id: 'classroom',
    label: 'Sınıf Panosu',
    caption: 'Ortak hedef ve sıralama',
    summary: 'Katılım koduyla sınıfa bağlanma, öğretmen duyuruları ve sınıf içi XP liderlik tablosu.',
  },
  {
    id: 'onboarding',
    label: 'Hızlı Başlangıç',
    caption: 'Standart veya ÇYD seçimi',
    summary: 'Tek dil, çift yabancı dil veya Matematik & Satranç parkurlarını seçip saniyeler içinde başlama.',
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
  const currentTab = SCREEN_TABS.find((t) => t.id === activeScreen) ?? SCREEN_TABS[0];

  return (
    <section id="ekranlar" className="py-16 sm:py-24 bg-white border-b border-[#BECAC2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-14">
        {/* Top half: Real classroom storytelling with editorial photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[34px] overflow-hidden border border-[#C4D3C9] aspect-[4/3] bg-[#EAF4EE]">
              <img
                src={conversationPhoto}
                alt="Masa etrafında sohbet ederek yabancı dil çalışan öğrenciler ve eğitmen"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#00875A]">
              Evde Bireysel · Sınıfta Ortak Deneyim
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141E19] text-balance">
              Ekran başında değil, gerçek öğrenme ritminde tasarlandı.
            </h2>
            <p className="text-base text-[#404B44] leading-relaxed">
              M3-Lingo’nun arayüzü dikkat dağıtan rozet yağmuru yerine odaklanmış kısa adımlar sunar. Öğrenciler evde kendi hızında ünite ilerlerken, öğretmenler sınıfta Akıllı Tahta modunu açarak aynı kelimeleri ve soruları takım yarışmasına dönüştürebilir.
            </p>

            <div className="pt-4 border-t border-[#E8F0EB] grid grid-cols-2 gap-6 text-sm">
              <div>
                <div className="font-display font-bold text-[#141E19]">Sesli Telaffuz</div>
                <p className="text-[#404B44] mt-1 leading-snug">
                  Her dil ünitesinde cümleleri doğru aksanla dinleme ve tekrar etme.
                </p>
              </div>
              <div>
                <div className="font-display font-bold text-[#141E19]">Sınıf Paylaşımı</div>
                <p className="text-[#404B44] mt-1 leading-snug">
                  Tek katılım koduyla arkadaşlarınla aynı XP tablosunda yarışma.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom half: Interactive Mobile Screen Switcher */}
        <div className="pt-12 border-t border-[#BECAC2] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#00875A] mb-2">
                Uygulama İçi Akış
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141E19] text-balance">
                Telefon ve tablet deneyimine yakından bakın
              </h3>
              <p className="mt-2.5 text-base text-[#404B44] leading-relaxed">
                Ana ekrandan sınıf panosuna kadar tüm görünümleri seçip doğrudan web uygulamasında deneyebilirsiniz.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {SCREEN_TABS.map((tab) => {
                const active = tab.id === activeScreen;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveScreen(tab.id)}
                    className={`text-left p-4 rounded-[26px] border m3-spring active:scale-[0.97] cursor-pointer ${
                      active
                        ? 'bg-[#006C47] text-white border-[#006C47]'
                        : 'bg-[#EAF4EE] text-[#141E19] border-[#C4D3C9] hover:border-[#006C47]'
                    }`}
                  >
                    <div className="font-display text-base font-bold">{tab.label}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        active ? 'text-[#9CF5CA]' : 'text-[#3E4942]'
                      }`}
                    >
                      {tab.caption}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#E8F0EB] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[#3E4942] flex-1 leading-relaxed">
                <strong className="text-[#141E19]">{currentTab.label}:</strong> {currentTab.summary}
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenWebApp(
                    activeScreen === 'onboarding' ? 'profile' : activeScreen
                  )
                }
                className="px-6 py-3 rounded-full bg-[#006C47] hover:bg-[#005638] text-white text-sm font-semibold m3-spring active:scale-95 cursor-pointer shrink-0"
              >
                Bu Ekranı Aç
              </button>
            </div>
          </div>

          {/* Right: Clean Mobile Frame Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[356px] bg-[#141E19] rounded-[34px] p-3 border border-[#3D4942]">
              <div className="bg-[#F6FBF8] rounded-[26px] p-5 min-h-[456px] flex flex-col justify-between text-[#141E19]">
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
                      <Award className="w-3.5 h-3.5" />
                      <span>{xp}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#E9355B]">
                      <Heart className="w-3.5 h-3.5 fill-[#E9355B]" />
                      <span>3</span>
                    </span>
                  </div>
                </div>

                <div className="py-4 flex-1 flex flex-col justify-center">
                  {activeScreen === 'home' && (
                    <div className="space-y-4">
                      <div className="bg-[#EFF6F1] rounded-2xl p-4 flex items-center gap-3">
                        <M3LingoMascotSvg
                          shape={mascotShape}
                          theme={mascotTheme}
                          mood="HAPPY"
                          size={64}
                          interactive={false}
                        />
                        <div>
                          <div className="font-display font-bold text-sm">Bugünkü Hedefin</div>
                          <div className="text-xs text-[#404B44] mt-0.5">
                            Ünite 1 · Selamlaşma &amp; İşlem Önceliği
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
                          <span className="font-mono text-xs font-semibold text-[#3F4DE8]">20 Ünite</span>
                        </div>
                        <div className="bg-white border border-[#BECAC2] rounded-xl p-3.5 flex items-center justify-between">
                          <div>
                            <div className="font-display font-bold text-sm">Satranç · 12 Ünite</div>
                            <div className="text-[11px] text-[#404B44]">Koridor Matı &amp; Büyükusta</div>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#0D9488]">12 Ünite</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeScreen === 'ai' && (
                    <div className="space-y-3.5">
                      <div className="bg-[#E0E2FF] text-[#000B62] rounded-xl p-3.5">
                        <div className="text-xs font-semibold">Özel Çalışma Seti</div>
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
                        İstediğiniz dil, seviye ve konuyu yazarak kendi ders kartlarınızı hemen oluşturabilirsiniz.
                      </p>
                    </div>
                  )}

                  {activeScreen === 'classroom' && (
                    <div className="space-y-3">
                      <div className="bg-[#EFF6F1] rounded-xl p-3.5 flex items-center justify-between">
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
                        <strong>Duyuru:</strong> Cuma günü 10 soruluk İşlem Önceliği maratonu başlıyor.
                      </div>
                    </div>
                  )}

                  {activeScreen === 'onboarding' && (
                    <div className="space-y-4 text-center">
                      <M3LingoMascotSvg
                        shape={mascotShape}
                        theme={mascotTheme}
                        mood="CURIOUS"
                        size={104}
                        interactive={false}
                      />
                      <div className="font-display text-lg font-bold">
                        Bugün ne öğrenmek istersin?
                      </div>
                      <div className="space-y-2 text-left text-xs font-semibold">
                        <div className="bg-[#B7F4D8] text-[#002114] rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                          <span>Dünya Dilleri (12 Dil)</span>
                          <Check className="w-4 h-4" />
                        </div>
                        <div className="bg-white border border-[#BECAC2] rounded-xl px-3.5 py-2.5">
                          Matematik &amp; Zihinden İşlem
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

                <div className="pt-3 border-t border-[#BECAC2] text-center text-[11px] font-medium text-[#404B44]">
                  {currentTab.label} · {currentTab.caption}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
