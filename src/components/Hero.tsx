import { ArrowUpRight, Flame, Heart, MonitorPlay, Sparkles } from 'lucide-react';
import { MascotMoodId, MascotShapeId, MascotThemeOption } from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';

interface HeroProps {
  mascotShape: MascotShapeId;
  mascotTheme: MascotThemeOption;
  mascotMood: MascotMoodId;
  xp: number;
  streak: number;
  hearts: number;
  onTryPlayground: () => void;
  onJumpToMascot: () => void;
  onOpenSmartBoard: () => void;
}

const KPI_STRIP = [
  { value: '12+ Dil', label: 'Her dilde 12 üniteye genişletilmiş müfredat + özel AI kursu' },
  { value: '20 Ünite', label: 'İşlem önceliğinden Pisagor ve Olimpiyat mantığına Matematik' },
  { value: '12 Ünite', label: 'Koridor matı, at çatalı ve oyunsonu Satranç parkuru' },
  { value: '500 Ders', label: 'Artırılmış tamamlanan ders takibi ve sınıf XP sıralaması' },
];

export function Hero({
  mascotShape,
  mascotTheme,
  mascotMood,
  xp,
  streak,
  hearts,
  onTryPlayground,
  onJumpToMascot,
  onOpenSmartBoard,
}: HeroProps) {
  return (
    <section id="ust" className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#BECAC2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#404B44] mb-4">
              Android · Kotlin & Jetpack Compose · Material 3 Expressive
            </p>

            <h1 className="font-display font-bold tracking-tight text-[#141E19] text-balance text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] mb-5">
              Dil, matematik ve satrancı tek çatı altında birleştiren öğrenme deneyimi.
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.65] text-[#404B44] max-w-[56ch] mb-8">
              M3-Lingo; hikaye tabanlı hafıza kancaları, telaffuz egzersizleri, zihinden matematik soruları ve etkileşimli satranç bulmacalarını özelleştirilebilir maskotu ve akıllı yapay zeka öğretmeniyle bir araya getiren açık kaynaklı bir Android uygulamasıdır.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onTryPlayground}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#00875A] hover:bg-[#006B47] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00875A]"
              >
                Uygulamayı Web’de Başlat
              </button>

              <button
                type="button"
                onClick={onOpenSmartBoard}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#141E19] bg-white hover:bg-[#EFF6F1] border border-[#BECAC2] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00875A]"
              >
                <MonitorPlay className="w-4 h-4 text-[#00875A]" />
                <span>Akıllı Tahta Modu</span>
              </button>

              <a
                href="https://github.com/keremyalcin109-hue/M3-Lingo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-3 text-sm font-semibold text-[#404B44] hover:text-[#00875A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00875A] rounded-sm"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full bg-white border border-[#BECAC2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8F0EB]">
                <div className="flex items-center gap-4 text-sm font-semibold tabular-nums">
                  <span className="inline-flex items-center gap-1.5 text-[#FF6B2B]">
                    <Flame className="w-4 h-4 fill-[#FF6B2B]" />
                    <span>{streak} Gün</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#00875A]">
                    <Sparkles className="w-4 h-4" />
                    <span>{xp} XP</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#E9355B]">
                    <Heart className="w-4 h-4 fill-[#E9355B]" />
                    <span>{hearts}/3</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onJumpToMascot}
                  className="text-xs font-semibold text-[#3F4DE8] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  Maskotu Özelleştir
                </button>
              </div>

              <div className="flex flex-col items-center justify-center py-2 text-center">
                <M3LingoMascotSvg
                  shape={mascotShape}
                  theme={mascotTheme}
                  mood={mascotMood}
                  size={172}
                  onTap={onJumpToMascot}
                />
                <p className="mt-3 font-display text-lg font-semibold text-[#141E19]">
                  M3-Lingo Arkadaşın Hazır
                </p>
                <p className="text-xs text-[#404B44] mt-1">
                  Tema: {mascotTheme.label} · Üzerine tıkla veya aşağıdan görünümünü değiştir
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-[#E8F0EB] text-center">
                <div className="bg-[#EFF6F1] rounded-xl px-2.5 py-2.5">
                  <div className="text-xs font-semibold text-[#00875A]">Diller</div>
                  <div className="text-[11px] text-[#404B44] mt-0.5">Hafıza & TTS</div>
                </div>
                <div className="bg-[#EEF0FF] rounded-xl px-2.5 py-2.5">
                  <div className="text-xs font-semibold text-[#3F4DE8]">Matematik</div>
                  <div className="text-[11px] text-[#404B44] mt-0.5">Hızlı İşlem</div>
                </div>
                <div className="bg-[#E6F7F5] rounded-xl px-2.5 py-2.5">
                  <div className="text-xs font-semibold text-[#0D9488]">Satranç</div>
                  <div className="text-[11px] text-[#404B44] mt-0.5">Mat Bulmacası</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#BECAC2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {KPI_STRIP.map((item) => (
            <div key={item.value} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141E19] tabular-nums">
                {item.value}
              </div>
              <p className="text-sm text-[#404B44] leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
