import { MASCOT_MOODS, MASCOT_SHAPES, MASCOT_THEMES, MascotMoodId, MascotShapeId, MascotThemeOption } from '../data/m3LingoData';
import { M3LingoMascotSvg } from './M3LingoMascotSvg';

interface MascotCustomizerProps {
  shape: MascotShapeId;
  theme: MascotThemeOption;
  mood: MascotMoodId;
  onChangeShape: (shape: MascotShapeId) => void;
  onChangeTheme: (theme: MascotThemeOption) => void;
  onChangeMood: (mood: MascotMoodId) => void;
}

export function MascotCustomizer({
  shape,
  theme,
  mood,
  onChangeShape,
  onChangeTheme,
  onChangeMood,
}: MascotCustomizerProps) {
  const activeMoodObj = MASCOT_MOODS.find((m) => m.id === mood) ?? MASCOT_MOODS[0];

  return (
    <section id="maskot" className="py-16 sm:py-24 bg-[#F3F9F5] border-b border-[#D2DFD6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#006C47] mb-2">
            Maskot Atölyesi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141E19] text-balance">
            Kendi M3-Lingo arkadaşını tasarla
          </h2>
          <p className="mt-3 text-base text-[#3E4942] leading-relaxed">
            Gövde formunu, renk paletini ve ders moduna göre değişen yüz ifadesini seç; maskotun tüm derslerde sana eşlik etsin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-5 border border-[#C4D3C9] rounded-[34px] p-8 flex flex-col items-center justify-center text-center gap-5"
            style={{
              background: `linear-gradient(155deg, ${theme.bellyColor}, #FFFFFF 65%)`,
            }}
          >
            <M3LingoMascotSvg
              shape={shape}
              theme={theme}
              mood={mood}
              size={220}
            />
            <div>
              <div className="font-display text-2xl font-bold text-[#141E19]">
                {MASCOT_SHAPES.find((s) => s.id === shape)?.label} · {theme.label}
              </div>
              <p className="text-sm text-[#3E4942] mt-1">
                Ruh hali: <strong className="text-[#141E19]">{activeMoodObj.label}</strong> — {activeMoodObj.caption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#C4D3C9] rounded-[34px] p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#141E19] mb-3">
                01. Gövde Formu
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {MASCOT_SHAPES.map((item) => {
                  const active = item.id === shape;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeShape(item.id)}
                      className={`px-3.5 py-2.5 text-sm font-semibold rounded-full border m3-spring active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#006C47] text-white border-[#006C47]'
                          : 'bg-[#F3F9F5] text-[#141E19] border-[#C4D3C9] hover:border-[#006C47]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#141E19] mb-3">
                02. Renk Paleti
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {MASCOT_THEMES.map((item) => {
                  const active = item.id === theme.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeTheme(item)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full border m3-spring active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#141E19] text-white border-[#141E19]'
                          : 'bg-[#F3F9F5] text-[#141E19] border-[#C4D3C9] hover:border-[#141E19]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15"
                        style={{
                          background: `linear-gradient(180deg, ${item.topColor}, ${item.bottomColor})`,
                        }}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#141E19] mb-3">
                03. İfade &amp; Parkur Modu
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {MASCOT_MOODS.map((item) => {
                  const active = item.id === mood;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeMood(item.id)}
                      className={`px-4 py-2.5 text-sm font-semibold rounded-full border m3-spring active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#3F4DE8] text-white border-[#3F4DE8]'
                          : 'bg-[#F3F9F5] text-[#141E19] border-[#C4D3C9] hover:border-[#3F4DE8]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
