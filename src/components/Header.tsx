import { useState } from 'react';
import { scrollToId } from '@/lib/modal-context';
import { useLeadModal } from '@/lib/lead-modal-context';
import { Menu, Phone, X } from 'lucide-react';

const NAV = [
  { id: 'projects', label: 'Проекты' },
  { id: 'mortgage', label: 'ДВ ипотека' },
  { id: 'tech', label: 'Технологии' },
  { id: 'gallery', label: 'Примеры работ' },
  { id: 'contacts', label: 'Контакты' },
];

function WhatsappIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.2-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function TelegramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.264-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open } = useLeadModal();

  return (
    <header className="sticky top-0 z-40 border-b border-graphite-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <a
            href="#"
            className="flex flex-col leading-tight"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="text-base font-extrabold tracking-tight text-graphite-900 sm:text-lg">
              МАСТЕРСТРОЙ-38
            </span>
            <span className="text-xs text-graphite-500">Улан-Удэ</span>
          </a>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToId(item.id)}
              className="text-sm font-medium text-graphite-600 transition hover:text-wood-600"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden flex-col items-end sm:flex">
            <a
              href="tel:+79244560975"
              className="text-sm font-bold text-graphite-900 transition hover:text-wood-600"
            >
              +7 (924) 456-09-75
            </a>
            <a
              href="tel:+79243530350"
              className="text-xs text-graphite-500 transition hover:text-wood-600"
            >
              +7 (924) 353-03-50
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <a
              href="https://wa.me/79244560975"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="rounded-full bg-pine-50 p-2 text-pine-600 transition hover:bg-pine-100"
            >
              <WhatsappIcon />
            </a>
            <a
              href="https://t.me/+79244560975"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="rounded-full bg-pine-50 p-2 text-pine-600 transition hover:bg-pine-100"
            >
              <TelegramIcon />
            </a>
          </div>
          <button
            onClick={() =>
              open('quiz', undefined, 'Рассчитать по ДВ ипотеке', 'Рассчитать по ДВ ипотеке')
            }
            className="hidden rounded-lg bg-wood-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-wood-700 md:block"
          >
            Рассчитать по ДВ ипотеке
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-2 text-graphite-700 transition hover:bg-graphite-100 lg:hidden"
            aria-label="Меню"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-graphite-100 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="mb-4 grid gap-1">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMobileOpen(false);
                  scrollToId(item.id);
                }}
                className="rounded-lg px-3 py-2.5 text-left font-medium text-graphite-800 transition hover:bg-graphite-50"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mb-3 grid gap-1 border-t border-graphite-100 pt-3">
            <a href="tel:+79244560975" className="flex items-center gap-2 font-bold text-graphite-900">
              <Phone className="h-4 w-4 text-wood-600" /> +7 (924) 456-09-75
            </a>
            <a href="tel:+79243530350" className="flex items-center gap-2 text-sm text-graphite-600">
              <Phone className="h-4 w-4 text-graphite-300" /> +7 (924) 353-03-50
            </a>
          </div>
          <button
            onClick={() => {
              setMobileOpen(false);
              open('quiz', undefined, 'Рассчитать по ДВ ипотеке', 'Рассчитать по ДВ ипотеке');
            }}
            className="w-full rounded-lg bg-wood-600 px-4 py-3 font-semibold text-white transition hover:bg-wood-700"
          >
            Рассчитать по ДВ ипотеке
          </button>
        </div>
      )}
    </header>
  );
}
