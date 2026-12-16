import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import {
  CHESS_UNIT_LIST,
  LANGUAGE_UNIT_LIST,
  MATH_UNIT_LIST,
} from '../data/m3LingoData';

export interface CatalogTrack {
  id: string;
  title: string;
  nativeTitle: string;
  category: 'language' | 'stem';
  unitCount: number;
  lessonEstimate: string;
  summary: string;
  sampleHook: string;
  units: string[];
}

export const ALL_M3_TRACKS: CatalogTrack[] = [
  {
    id: 'english',
    title: 'İngilizce',
    nativeTitle: 'English',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Günlük selamlama, seyahat, bilim, alışveriş ve ÇYD ileri pratik',
    sampleHook: "Baristaya gülümseyip 'Hello' dediğin an buzlar erir; 'Thank you' günü güzelleştirir.",
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'spanish',
    title: 'İspanyolca',
    nativeTitle: 'Español',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Sessiz H kuralı, kafe diyalogları, fiiller ve kültürel sohbet',
    sampleHook: "'Hola' yazılır ama baştaki H sessizdir — doğrudan sıcak bir 'O-la!' diye okunur.",
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'german',
    title: 'Almanca',
    nativeTitle: 'Deutsch',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Temel ifadeler, cümle sırası, seyahat ve günlük yaşam',
    sampleHook: 'Günlük diyaloglarda net vurgu ve cümle sonu fiil yerleşimini hikaye kancalarıyla çöz.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'french',
    title: 'Fransızca',
    nativeTitle: 'Français',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Bon + Jour kelime kökenleri, yiyecek/kafe ve kültür üniteleri',
    sampleHook: "'Bonjour' = Bon (iyi) + Jour (gün); 'Merci' zaten Türkçedeki en tanıdık dostumuz.",
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'japanese',
    title: 'Japonca',
    nativeTitle: '日本語 (Nihongo)',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Kana okunuşları, günlük nezaket ifadeleri, seyahat ve teknoloji',
    sampleHook: 'Konnichiwa ve Arigatou kalıplarını görsel ritimle akılda kalıcı hikayelere bağla.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'korean',
    title: 'Korece',
    nativeTitle: '한국어 (Hangugeo)',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Hangul hece blokları, müzik/spor ve günlük konuşma ifadeleri',
    sampleHook: 'Annyeonghaseyo selamlamasını hece ritmi ve sesli telaffuzla pekiştir.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'arabic',
    title: 'Arapça',
    nativeTitle: 'العربية (Al-Arabiyya)',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Temel selamlaşma kalıpları, misafirperverlik ve ses uyumu',
    sampleHook: 'Marhaba ve Shukran gibi ortak kökleri görsel hafıza kartlarıyla hızlıca kavra.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'italian',
    title: 'İtalyanca',
    nativeTitle: 'Italiano',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Melodik ünlü uyumu, mutfak, sanat ve günlük yaşam cümleleri',
    sampleHook: 'Ciao ve Grazie kalıplarını açık sesli telaffuzuyla ilk dersten konuş.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'chinese',
    title: 'Çince (Mandarin)',
    nativeTitle: '中文 (Zhōngwén)',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Pinyin tonlaması, sayılar, alışveriş ve temel iletişim',
    sampleHook: 'Nǐ hǎo ve Xièxie ifadelerinde ton iniş-çıkışlarını adım adım çalış.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'portuguese',
    title: 'Portekizce',
    nativeTitle: 'Português',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Geniz ünlüleri ve akıcı günlük sohbet kalıpları',
    sampleHook: 'Olá ve Obrigado ifadelerini İspanyolca farklarıyla karşılaştırmalı öğren.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'russian',
    title: 'Rusça',
    nativeTitle: 'Русский (Russkiy)',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Kiril okuma girişi, vurgu, şehir/yönler ve günlük ifadeler',
    sampleHook: 'Privet ve Spasibo kalıplarını sesli dinleme ve eşleştirme kartlarıyla çöz.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'turkish',
    title: 'Türkçe (Yabancılar İçin)',
    nativeTitle: 'Türkçe',
    category: 'language',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: 'Temel Türkçe selamlama, ek mantığı ve ileri cümle kurma',
    sampleHook: 'Merhaba ve Teşekkürler kalıplarını eklemeli cümle yapısıyla adım adım kur.',
    units: LANGUAGE_UNIT_LIST,
  },
  {
    id: 'custom',
    title: 'Özel Dil Kursu (AI)',
    nativeTitle: 'İstediğin Herhangi Bir Dil',
    category: 'language',
    unitCount: 12,
    lessonEstimate: 'Sınırsız AI',
    summary: 'Yapay zeka ile kullanıcının yazdığı her dil için özel müfredat',
    sampleHook: 'Latince, Felemenkçe veya Norveççe gibi istediğin dili yaz; yapay zeka anında ünite üretsin.',
    units: ['Kullanıcı tarafından belirlenen hedef dile göre anlık yapay zeka üniteleri'],
  },
  {
    id: 'mathematics',
    title: 'Matematik',
    nativeTitle: '∑ Aritmetik, Cebir & Geometri',
    category: 'stem',
    unitCount: 20,
    lessonEstimate: '80+ Ders',
    summary: 'İşlem önceliğinden Pisagor, hacim, olasılık ve Olimpiyat mantığına 20 ünite',
    sampleHook: 'Parantez VIP kapısıdır, Çarpma/Bölme hızlı tren, Toplama/Çıkarma ise son yürüyüştür.',
    units: MATH_UNIT_LIST,
  },
  {
    id: 'chess',
    title: 'Satranç',
    nativeTitle: 'Taktik & Büyükusta Maratonu',
    category: 'stem',
    unitCount: 12,
    lessonEstimate: '48+ Ders',
    summary: '1 hamlede mattan at çatalı, açmaz, şiş ve kale oyunsonlarına 12 ünite',
    sampleHook: 'Kaleyi arka sıraya indir veya fil desteğiyle veziri korunan kareye yerleştir.',
    units: CHESS_UNIT_LIST,
  },
];

interface CurriculumCatalogProps {
  onJumpToPlayground: (trackId?: string) => void;
}

export function CurriculumCatalog({ onJumpToPlayground }: CurriculumCatalogProps) {
  const [filter, setFilter] = useState<'all' | 'language' | 'stem'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<CatalogTrack>(ALL_M3_TRACKS[13]);

  const filtered = ALL_M3_TRACKS.filter((item) => {
    const matchesCat = filter === 'all' || item.category === filter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.nativeTitle.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section id="parkurlar" className="py-16 sm:py-24 bg-[#EFF6F1] border-b border-[#BECAC2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#00875A] mb-2">
              CoursePickerSheet · Genişletilmiş Müfredat (500+ Ders Kapasitesi)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141E19] text-balance">
              12 ünitelik diller, 20 ünitelik Matematik ve 12 ünitelik Satranç
            </h2>
            <p className="mt-3 text-base text-[#404B44] leading-relaxed">
              Yeni güncelleme ile tüm parkurlar genişletildi. İstediğiniz kursu arayın ve sağ panelden tüm ünite listesini inceleyin.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Parkur filtresi"
            className="inline-flex items-center gap-1 p-1 bg-white rounded-xl border border-[#BECAC2] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg cursor-pointer whitespace-nowrap shrink-0 ${
                filter === 'all' ? 'bg-[#141E19] text-white' : 'text-[#404B44] hover:text-[#141E19]'
              }`}
            >
              Tümü (15)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'language'}
              onClick={() => setFilter('language')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg cursor-pointer whitespace-nowrap shrink-0 ${
                filter === 'language' ? 'bg-[#00875A] text-white' : 'text-[#404B44] hover:text-[#141E19]'
              }`}
            >
              Dünya Dilleri (13)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'stem'}
              onClick={() => setFilter('stem')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg cursor-pointer whitespace-nowrap shrink-0 ${
                filter === 'stem' ? 'bg-[#3F4DE8] text-white' : 'text-[#404B44] hover:text-[#141E19]'
              }`}
            >
              Matematik & Satranç
            </button>
          </div>
        </div>

        {/* Search bar matching CoursePickerSheet */}
        <div className="mb-6 max-w-md relative">
          <Search className="w-4 h-4 text-[#404B44] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Kurs veya konu ara (ör. Matematik, Japonca, Satranç)..."
            aria-label="Kurs ara"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#BECAC2] rounded-xl text-[#141E19] placeholder:text-[#6F7C74] focus:outline-none focus:border-[#00875A]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filtered.length === 0 ? (
              <div className="sm:col-span-2 bg-white border border-[#BECAC2] rounded-xl p-6 text-sm text-[#404B44]">
                Aramanızla eşleşen bir kurs bulunamadı.
              </div>
            ) : (
              filtered.map((track) => {
                const active = selectedTrack.id === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrack(track)}
                    className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2.5 ${
                      active
                        ? 'bg-[#141E19] text-white border-[#141E19]'
                        : 'bg-white text-[#141E19] border-[#BECAC2] hover:border-[#00875A]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div
                          className={`text-xs font-medium ${
                            active ? 'text-[#49E8A8]' : 'text-[#404B44]'
                          }`}
                        >
                          {track.nativeTitle}
                        </div>
                        <div className="font-display text-lg font-bold mt-0.5">
                          {track.title}
                        </div>
                      </div>
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                          active ? 'text-[#FFCF56]' : 'text-[#00875A]'
                        }`}
                      >
                        {track.unitCount} Ünite · {track.lessonEstimate}
                      </span>
                    </div>
                    <div
                      className={`text-xs leading-snug ${
                        active ? 'text-[#BCCAC0]' : 'text-[#404B44]'
                      }`}
                    >
                      {track.summary}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <aside className="lg:col-span-5 bg-white border border-[#BECAC2] rounded-2xl p-6 sm:p-7 space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#00875A] mb-1">
                <span>{selectedTrack.nativeTitle}</span>
                <span className="tabular-nums">
                  {selectedTrack.unitCount} Ünite · {selectedTrack.lessonEstimate}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#141E19]">
                {selectedTrack.title} Müfredatı
              </h3>
              <p className="text-sm text-[#404B44] mt-1.5 leading-relaxed">
                {selectedTrack.summary}
              </p>
            </div>

            <div className="bg-[#F6FBF8] border border-[#BECAC2] rounded-xl p-4">
              <div className="text-xs font-semibold text-[#141E19] mb-1">
                Örnek Hafıza Kancası
              </div>
              <p className="text-sm text-[#404B44] leading-relaxed">
                “{selectedTrack.sampleHook}”
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#141E19] mb-2">
                Ünite Haritası ({selectedTrack.units.length})
              </div>
              <ul className="max-h-56 overflow-y-auto pr-1 divide-y divide-[#E8F0EB] border border-[#E8F0EB] rounded-xl bg-[#F6FBF8]">
                {selectedTrack.units.map((u) => (
                  <li key={u} className="px-3.5 py-2 text-xs font-medium text-[#141E19]">
                    {u}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onJumpToPlayground(selectedTrack.id)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 text-sm font-semibold text-white bg-[#00875A] hover:bg-[#006B47] rounded-xl transition-colors cursor-pointer"
            >
              <span>{selectedTrack.title} Kursunu Uygulamada Aç</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
