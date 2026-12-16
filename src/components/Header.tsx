import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onTryPlayground: () => void;
}

export function Header({ onTryPlayground }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#atolye', label: 'Atölye' },
    { href: '#parkurlar', label: 'Parkurlar' },
    { href: '#maskot', label: 'Maskot' },
    { href: '#akilli-tahta', label: 'Akıllı Tahta' },
  ];

  const handleMobileAction = () => {
    setMobileOpen(false);
    onTryPlayground();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6FBF8]/95 backdrop-blur-sm border-b border-[#BECAC2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#ust"
          className="font-display text-xl font-bold tracking-tight text-[#141E19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00875A] rounded-sm"
        >
          M3-Lingo
        </a>

        <nav aria-label="Ana gezinme" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#404B44] hover:text-[#00875A] hover:underline underline-offset-4 decoration-[#00875A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00875A] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onTryPlayground}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#00875A] hover:bg-[#006B47] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00875A]"
            >
              Uygulamayı Başlat
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#BECAC2] bg-white text-[#141E19] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00875A]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#BECAC2] bg-white px-5 py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-base font-medium text-[#141E19] hover:text-[#00875A]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#00875A] hover:bg-[#006B47] rounded-xl cursor-pointer"
            >
              Uygulamayı Başlat
            </button>
          </div>
        )}
    </header>
  );
}
