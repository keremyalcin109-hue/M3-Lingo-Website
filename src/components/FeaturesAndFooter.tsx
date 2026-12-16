import { ArrowUpRight, Flame, Share2, Sparkles } from 'lucide-react';
import {
  MascotMoodId,
  MascotShapeId,
  MascotThemeOption,
  REPO_ARCHITECTURE_CARDS,
} from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';

interface FeaturesAndFooterProps {
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
  mascotMood: MascotMoodId;
  xp: number;
  streak: number;
}

const TECH_STACK = [
  { label: 'Platform & Arayüz', value: 'Android · Kotlin · Jetpack Compose · Material 3 Expressive' },
  { label: 'Tipografi', value: 'Fredoka · Plus Jakarta Sans · JetBrains Mono' },
  { label: 'Yapay Zeka', value: 'Akıllı Ders Üreticisi (AiTutorRepository — tüm dillerde ders üretimi)' },
  { label: 'Bulut & Yerel Veri', value: 'Firebase Auth · Cloud Firestore · AppCheck · GuestSessionStore' },
  { label: 'Test & Kalite', value: 'JUnit4 · Robolectric · Compose UI Test · Firestore Rules Test' },
];

export function FeaturesAndFooter({
  mascotShape,
  mascotTheme,
  mascotMood,
  xp,
  streak,
}: FeaturesAndFooterProps) {
  return (
    <>
      {/* Architecture & Features Bento Grid */}
      <section id="ozellikler" className="py-16 sm:py-24 border-b border-[#BECAC2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#00875A] mb-2">
              Temel Modüller & Yetenekler
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141E19] text-balance">
              Gerçek uygulama mimarisinin öne çıkan parçaları
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
            {REPO_ARCHITECTURE_CARDS.map((card, index) => {
              const wide = index === 0 || index === 3;
              return (
                <article
                  key={card.index}
                  className={`${
                    wide ? 'lg:col-span-7' : 'lg:col-span-5'
                  } bg-white border border-[#BECAC2] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5`}
                >
                  <div>
                    <div className="text-xs font-mono text-[#00875A] mb-2">
                      {card.subtitle}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141E19] mb-2.5">
                      {card.index}. {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#404B44] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8F0EB] font-mono text-xs text-[#404B44]">
                    {card.codeRef}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Streak Share Screen Showcase */}
          <div className="bg-[#141E19] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-[#49E8A8]">
                StreakShareScreen · Uygulama İçi Paylaşım
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                Günlük serini ve özelleştirdiğin maskotunu tek dokunuşla paylaş
              </h3>
              <p className="text-sm sm:text-base text-[#BCCAC0] leading-relaxed max-w-xl">
                M3-Lingo’da kazanılan her seri ve XP, seçtiğiniz maskot şekli ve renk temasıyla birlikte paylaşılabilir bir başarı kartına dönüşür. Sağdaki kart, yukarıda özelleştirdiğiniz maskot ve kazandığınız XP ile canlı güncellenir.
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div
                className="w-full max-w-[340px] rounded-2xl p-6 text-center border border-white/15"
                style={{
                  background: `linear-gradient(155deg, ${mascotTheme.bottomColor}33, #19221D 65%)`,
                }}
              >
                <div className="flex items-center justify-between text-xs text-[#BCCAC0] mb-3">
                  <span className="font-display font-bold text-white">M3-Lingo</span>
                  <span className="inline-flex items-center gap-1">
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Seri Kartı</span>
                  </span>
                </div>

                <M3LingoMascotSvg
                  shape={mascotShape}
                  theme={mascotTheme}
                  mood="CELEBRATING"
                  size={130}
                  interactive={false}
                />

                <div className="mt-3 flex items-center justify-center gap-5 tabular-nums">
                  <div>
                    <div className="inline-flex items-center gap-1 font-display text-2xl font-bold text-[#FF6B2B]">
                      <Flame className="w-5 h-5 fill-[#FF6B2B]" />
                      <span>{streak}</span>
                    </div>
                    <div className="text-xs text-[#BCCAC0]">Günlük Seri</div>
                  </div>
                  <div className="h-8 w-px bg-white/15" />
                  <div>
                    <div className="inline-flex items-center gap-1 font-display text-2xl font-bold text-[#49E8A8]">
                      <Sparkles className="w-4 h-4" />
                      <span>{xp}</span>
                    </div>
                    <div className="text-xs text-[#BCCAC0]">Toplam XP</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Summary */}
      <section id="mimari" className="py-16 sm:py-20 bg-white border-b border-[#BECAC2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#00875A] mb-1.5">Teknik Yapı</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141E19]">
                Depo ve teknoloji özeti
              </h2>
            </div>

            <a
              href="https://github.com/keremyalcin109-hue/M3-Lingo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#141E19] hover:bg-[#00875A] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>github.com/keremyalcin109-hue/M3-Lingo</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="bg-[#F6FBF8] border border-[#BECAC2] rounded-2xl divide-y divide-[#BECAC2]">
            {TECH_STACK.map((row) => (
              <div
                key={row.label}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <span className="font-semibold text-[#141E19]">{row.label}</span>
                <span className="font-mono text-xs sm:text-sm text-[#404B44]">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F6FBF8] py-10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#404B44]">
          <div>
            <span className="font-display font-bold text-[#141E19]">M3-Lingo</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Material 3 Expressive Dil, Matematik & Satranç Uygulaması</span>
          </div>
          <a
            href="https://github.com/keremyalcin109-hue/M3-Lingo"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#00875A] hover:underline"
          >
            GitHub Kaynak Kodu
          </a>
        </div>
      </footer>
    </>
  );
}
