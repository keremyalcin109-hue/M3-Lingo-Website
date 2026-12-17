import { ArrowUpRight, Award, Flame, Share2 } from 'lucide-react';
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

export function FeaturesAndFooter({
  mascotShape,
  mascotTheme,
  xp,
  streak,
}: FeaturesAndFooterProps) {
  return (
    <>
      <section id="ozellikler" className="py-16 sm:py-24 border-b border-[#BECAC2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#00875A] mb-2">
              Öğrenme Yaklaşımı
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141E19] text-balance">
              Neden tek düze ezber yerine M3-Lingo?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
            {REPO_ARCHITECTURE_CARDS.map((card, index) => {
              const wide = index === 0 || index === 3;
              const tones = [
                'bg-white border-[#C4D3C9]',
                'bg-[#DDE1FF]/45 border-[#C7CDF5]',
                'bg-[#C4F2EE]/45 border-[#A9DFDA]',
                'bg-[#EAF4EE] border-[#C4D3C9]',
              ];
              return (
                <article
                  key={card.index}
                  className={`${wide ? 'lg:col-span-7' : 'lg:col-span-5'} ${
                    tones[index % tones.length]
                  } border rounded-[32px] p-6 sm:p-8 flex flex-col justify-between gap-5`}
                >
                  <div>
                    <div className="text-xs font-semibold text-[#006C47] mb-2">
                      {card.subtitle}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141E19] mb-2.5">
                      {card.index}. {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#3E4942] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/10 text-xs font-medium text-[#3E4942]">
                    {card.codeRef}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Live Streak Card */}
          <div className="bg-[#141E19] text-white rounded-[34px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-[#49E8A8]">
                Günlük Seri &amp; Başarı Kartı
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                İlerlemeni ve seçtiğin maskotunu arkadaşlarınla paylaş
              </h3>
              <p className="text-sm sm:text-base text-[#BCCAC0] leading-relaxed max-w-xl">
                Tamamladığın her ders günlük serini büyütür. Sağdaki kart, yukarıda özelleştirdiğin maskot rengi ve topladığın puanla anlık olarak şekillenir.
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
                      <Award className="w-4 h-4" />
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

      <footer className="bg-[#F6FBF8] py-10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#404B44]">
          <div>
            <span className="font-display font-bold text-[#141E19]">M3-Lingo</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Dil, Matematik ve Satranç Öğrenme Platformu</span>
          </div>
          <a
            href="https://github.com/keremyalcin109-hue/M3-Lingo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#00875A] hover:underline"
          >
            <span>Açık Kaynak Deposu</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </>
  );
}
