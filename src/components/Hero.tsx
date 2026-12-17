import { ArrowUpRight, MonitorPlay } from 'lucide-react';
import { MascotMoodId, MascotShapeId, MascotThemeOption } from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';
import heroStudioPhoto from '../assets/images/hero_m3_studio_1797342804918.jpg';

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
  {
    value: '12 Dil',
    label: 'Günlük yaşamdan kültüre 12 ünitelik yapılandırılmış dil dersleri',
    tone: 'bg-[#EAF4EE] text-[#002114]',
  },
  {
    value: '20 Ünite',
    label: 'İşlem önceliğinden Pisagor ve mantık sorularına Matematik',
    tone: 'bg-[#DDE1FF]/60 text-[#000D5C]',
  },
  {
    value: '12 Ünite',
    label: 'Koridor matından at çatalı ve oyunsonuna Satranç bulmacaları',
    tone: 'bg-[#C4F2EE]/70 text-[#00201F]',
  },
  {
    value: '25 Oyun',
    label: 'Sınıf tahtasında takımlarla oynanan etkileşimli yarışma modları',
    tone: 'bg-[#FFDDD2]/70 text-[#3D0600]',
  },
];

export function Hero({
  mascotShape,
  mascotTheme,
  mascotMood,
  onTryPlayground,
  onJumpToMascot,
  onOpenSmartBoard,
}: HeroProps) {
  return (
    <section id="ust" className="pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-[#D2DFD6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm font-semibold text-[#006C47] mb-4">
              Çok Dilli Öğrenme Stüdyosu · Material 3 Expressive
            </p>

            <h1 className="font-display font-bold tracking-tight text-[#141E19] text-balance text-[clamp(2.25rem,4vw,3.55rem)] leading-[1.06] mb-5">
              Dil, matematik ve satrancı aynı masada sevdiren öğrenme deneyimi.
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.65] text-[#3E4942] max-w-[54ch] mb-8">
              M3-Lingo; hikaye temelli hafıza kancalarını, sesli telaffuz alıştırmalarını, zihinden matematik sorularını ve 8×8 satranç bulmacalarını tek bir öğrenme akışında buluşturur. İster tek başınıza çalışın, ister sınıf tahtasında takım yarışması başlatın.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onTryPlayground}
                className="inline-flex items-center justify-center px-7 py-4 text-sm sm:text-base font-semibold text-white bg-[#006C47] hover:bg-[#005638] rounded-full m3-spring active:scale-[0.96] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006C47]"
              >
                Öğrenmeye Başla
              </button>

              <button
                type="button"
                onClick={onOpenSmartBoard}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm sm:text-base font-semibold text-[#000D5C] bg-[#DDE1FF] hover:bg-[#CED4FF] rounded-full m3-spring active:scale-[0.96] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F4DE8]"
              >
                <MonitorPlay className="w-4 h-4 text-[#3F4DE8]" />
                <span>Akıllı Tahta Modu</span>
              </button>

              <a
                href="#parkurlar"
                className="inline-flex items-center gap-1 px-3 py-3 text-sm font-semibold text-[#3E4942] hover:text-[#006C47] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006C47] rounded-full"
              >
                <span>Müfredatı İncele</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[340px] sm:min-h-[420px] rounded-[34px] overflow-hidden border border-[#C4D3C9] bg-[#EAF4EE]">
              <img
                src={heroStudioPhoto}
                alt="Boğaz manzaralı çalışma masasında defter ve kulaklıklarla çalışan öğrenciler"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1611]/88 via-[#0D1611]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div className="text-white space-y-1 max-w-[34ch]">
                  <div className="text-xs font-semibold text-[#9CF5CA]">
                    Standart &amp; Çift Yabancı Dil (ÇYD)
                  </div>
                  <p className="font-display text-lg sm:text-xl font-bold leading-snug">
                    Kendi hızında ilerle, maskotunu seç ve günlük serini canlı tut.
                  </p>
                  <button
                    type="button"
                    onClick={onJumpToMascot}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-white/90 hover:text-[#9CF5CA] underline underline-offset-4 cursor-pointer pt-1"
                  >
                    Maskotu özelleştir ({mascotTheme.label})
                  </button>
                </div>

                <div className="shrink-0 bg-[#F3F9F5]/95 backdrop-blur-md rounded-[28px] p-2.5 border border-white/70 m3-spring hover:scale-[1.04]">
                  <M3LingoMascotSvg
                    shape={mascotShape}
                    theme={mascotTheme}
                    mood={mascotMood}
                    size={84}
                    onTap={onJumpToMascot}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_STRIP.map((item) => (
            <div
              key={item.value}
              className={`rounded-[26px] p-5 sm:p-6 space-y-1.5 ${item.tone}`}
            >
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
                {item.value}
              </div>
              <p className="text-sm opacity-85 leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
