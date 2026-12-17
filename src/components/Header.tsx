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
    <header className="sticky top-0 z-40 bg-[#F3F9F5]/95 backdrop-blur-md border-b border-[#D2DFD6]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#ust"
          className="font-display text-xl font-bold tracking-tight text-[#141E19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006C47] rounded-full"
        >
          M3-Lingo
        </a>

        <nav aria-label="Ana gezinme" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#3E4942] hover:text-[#006C47] hover:underline underline-offset-4 decoration-[#006C47] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006C47] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onTryPlayground}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#006C47] hover:bg-[#005638] rounded-full m3-spring active:scale-[0.96] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006C47]"
          >
            Öğrenmeye Başla
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#C4D3C9] bg-white text-[#141E19] m3-spring active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006C47]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#D2DFD6] bg-white px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-2xl text-base font-medium text-[#141E19] hover:bg-[#EAF4EE] hover:text-[#006C47]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleMobileAction}
            className="w-full mt-2 px-5 py-3 text-sm font-semibold text-white bg-[#006C47] hover:bg-[#005638] rounded-full m3-spring active:scale-[0.97] cursor-pointer"
          >
            Öğrenmeye Başla
          </button>
        </div>
      )}
    </header>
  );
}
